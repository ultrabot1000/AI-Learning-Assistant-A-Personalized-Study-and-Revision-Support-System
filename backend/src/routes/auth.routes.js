const router = require("express").Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const db = require("../config/db");
const asyncHandler = require("../middleware/asyncHandler");
const authenticate = require("../middleware/auth");

const registerSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(72)
});
const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(72)
});

router.post("/register", asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid registration data.", details: parsed.error.flatten() });

  const { fullName, email, password } = parsed.data;
  const passwordHash = await bcrypt.hash(password, 12);
  try {
    const result = await db.query(
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1, LOWER($2), $3) RETURNING id, full_name, email, role, created_at",
      [fullName, email, passwordHash]
    );
    return res.status(201).json({ user: result.rows[0] });
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ error: "An account with this email already exists." });
    throw error;
  }
}));

router.post("/login", asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid login data.", details: parsed.error.flatten() });

  const { email, password } = parsed.data;
  const result = await db.query(
    "SELECT id, full_name, email, password_hash, role, token_version FROM users WHERE email = LOWER($1)",
    [email]
  );
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: "Email or password is incorrect." });
  }

  const token = jwt.sign(
    { ver: user.token_version },
    process.env.JWT_SECRET,
    { subject: user.id, expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
  return res.json({
    token,
    tokenType: "Bearer",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role }
  });
}));

router.post("/logout", authenticate, asyncHandler(async (req, res) => {
  await db.query("UPDATE users SET token_version = token_version + 1 WHERE id = $1", [req.user.id]);
  res.json({ message: "Logged out. The current token has been invalidated." });
}));

module.exports = router;
