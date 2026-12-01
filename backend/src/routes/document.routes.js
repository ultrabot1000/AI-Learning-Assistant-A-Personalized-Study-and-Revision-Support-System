const router = require("express").Router();
const multer = require("multer");
const pdfParse = require("pdf-parse");
const { z } = require("zod");
const db = require("../config/db");
const asyncHandler = require("../middleware/asyncHandler");
const authenticate = require("../middleware/auth");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") return cb(new Error("Only PDF files are accepted."));
    cb(null, true);
  }
});
const textSchema = z.object({
  title: z.string().trim().min(1).max(255),
  courseId: z.string().uuid().optional().nullable(),
  text: z.string().trim().min(20).max(500000)
});
const splitIntoChunks = (text, size = 1200, overlap = 150) => {
  const chunks = [];
  for (let start = 0; start < text.length; start += size - overlap) {
    const part = text.slice(start, start + size).trim();
    if (part) chunks.push(part);
    if (start + size >= text.length) break;
  }
  return chunks;
};
async function saveDocument({ userId, courseId, title, sourceType, extractedText, storageKey = null }) {
  const client = await db.getClient();
  try {
    await client.query("BEGIN");
    if (courseId) {
      const course = await client.query("SELECT id FROM courses WHERE id = $1 AND user_id = $2", [courseId, userId]);
      if (!course.rowCount) {
        const error = new Error("Course not found.");
        error.status = 404;
        throw error;
      }
    }
    const inserted = await client.query(
      "INSERT INTO documents (user_id, course_id, title, source_type, storage_key, extracted_text, processing_status) VALUES ($1,$2,$3,$4,$5,$6,'processing') RETURNING id, user_id, course_id, title, source_type, processing_status, created_at",
      [userId, courseId || null, title, sourceType, storageKey, extractedText]
    );
    const chunks = splitIntoChunks(extractedText);
    for (let i = 0; i < chunks.length; i++) {
      await client.query(
        "INSERT INTO document_chunks (document_id, chunk_index, content) VALUES ($1,$2,$3)",
        [inserted.rows[0].id, i, chunks[i]]
      );
    }
    const updated = await client.query(
      "UPDATE documents SET processing_status = 'ready', updated_at = NOW() WHERE id = $1 RETURNING id, user_id, course_id, title, source_type, processing_status, created_at",
      [inserted.rows[0].id]
    );
    await client.query("COMMIT");
    return { document: updated.rows[0], chunkCount: chunks.length };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

router.use(authenticate);

router.get("/", asyncHandler(async (req, res) => {
  const result = await db.query(
    "SELECT id, course_id, title, source_type, processing_status, created_at FROM documents WHERE user_id = $1 ORDER BY created_at DESC",
    [req.user.id]
  );
  res.json({ documents: result.rows });
}));

router.post("/text", asyncHandler(async (req, res) => {
  const parsed = textSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid document data.", details: parsed.error.flatten() });
  const saved = await saveDocument({
    userId: req.user.id, courseId: parsed.data.courseId, title: parsed.data.title,
    sourceType: "text", extractedText: parsed.data.text
  });
  res.status(201).json(saved);
}));

router.post("/upload", (req, res, next) => upload.single("file")(req, res, (error) => {
  if (error) return res.status(400).json({ error: error.message });
  next();
}), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "A PDF file is required in the 'file' field." });
  if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
    return res.status(400).json({ error: "The uploaded file is not a valid PDF." });
  }
  const courseId = req.body.courseId || null;
  if (courseId && !z.string().uuid().safeParse(courseId).success) {
    return res.status(400).json({ error: "courseId must be a valid UUID." });
  }
  const parsed = await pdfParse(req.file.buffer);
  const extractedText = (parsed.text || "").trim();
  if (extractedText.length < 20) return res.status(400).json({ error: "The PDF contains too little extractable text." });
  const saved = await saveDocument({
    userId: req.user.id, courseId, title: (req.body.title || req.file.originalname).slice(0, 255),
    sourceType: "pdf", extractedText
  });
  res.status(201).json({ ...saved, pages: parsed.numpages });
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const result = await db.query(
    "SELECT id, course_id, title, source_type, processing_status, extracted_text, created_at FROM documents WHERE id = $1 AND user_id = $2",
    [req.params.id, req.user.id]
  );
  if (!result.rowCount) return res.status(404).json({ error: "Document not found." });
  res.json({ document: result.rows[0] });
}));

router.delete("/:id", asyncHandler(async (req, res) => {
  const result = await db.query("DELETE FROM documents WHERE id = $1 AND user_id = $2 RETURNING id", [req.params.id, req.user.id]);
  if (!result.rowCount) return res.status(404).json({ error: "Document not found." });
  res.json({ message: "Document deleted." });
}));

module.exports = router;
