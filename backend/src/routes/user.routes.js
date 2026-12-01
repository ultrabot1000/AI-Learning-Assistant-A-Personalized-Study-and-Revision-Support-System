const router = require("express").Router();
const { z } = require("zod");
const db = require("../config/db");
const asyncHandler = require("../middleware/asyncHandler");
const authenticate = require("../middleware/auth");

router.use(authenticate);

router.get("/profile", (req, res) => res.json({ user: req.user }));

router.put("/profile", asyncHandler(async (req, res) => {
  const parsed = z.object({ fullName: z.string().trim().min(2).max(100) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid profile data.", details: parsed.error.flatten() });
  const result = await db.query(
    "UPDATE users SET full_name = $1, updated_at = NOW() WHERE id = $2 RETURNING id, full_name, email, role, created_at",
    [parsed.data.fullName, req.user.id]
  );
  res.json({ user: result.rows[0] });
}));

module.exports = router;
