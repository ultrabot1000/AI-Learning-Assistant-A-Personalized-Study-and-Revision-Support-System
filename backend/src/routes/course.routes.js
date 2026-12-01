const router = require("express").Router();
const { z } = require("zod");
const db = require("../config/db");
const asyncHandler = require("../middleware/asyncHandler");
const authenticate = require("../middleware/auth");

router.use(authenticate);

router.get("/", asyncHandler(async (req, res) => {
  const result = await db.query(
    "SELECT id, title, description, created_at, updated_at FROM courses WHERE user_id = $1 ORDER BY created_at DESC",
    [req.user.id]
  );
  res.json({ courses: result.rows });
}));

router.post("/", asyncHandler(async (req, res) => {
  const parsed = z.object({
    title: z.string().trim().min(1).max(150),
    description: z.string().trim().max(2000).optional()
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid course data.", details: parsed.error.flatten() });
  const result = await db.query(
    "INSERT INTO courses (user_id, title, description) VALUES ($1, $2, $3) RETURNING id, title, description, created_at",
    [req.user.id, parsed.data.title, parsed.data.description || null]
  );
  res.status(201).json({ course: result.rows[0] });
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const result = await db.query(
    "SELECT id, title, description, created_at, updated_at FROM courses WHERE id = $1 AND user_id = $2",
    [req.params.id, req.user.id]
  );
  if (!result.rowCount) return res.status(404).json({ error: "Course not found." });
  res.json({ course: result.rows[0] });
}));

router.delete("/:id", asyncHandler(async (req, res) => {
  const result = await db.query("DELETE FROM courses WHERE id = $1 AND user_id = $2 RETURNING id", [req.params.id, req.user.id]);
  if (!result.rowCount) return res.status(404).json({ error: "Course not found." });
  res.json({ message: "Course deleted." });
}));

module.exports = router;
