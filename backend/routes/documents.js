const express = require("express");
const router = express.Router();
const pool = require("../config/database");

// Get user's documents
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(
      "SELECT * FROM documents WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Get documents error:", error);
    res.status(500).json({ error: "Failed to fetch documents" });
  }
});

// Create document
router.post("/", async (req, res) => {
  try {
    const { userId, documentType, content, title } = req.body;

    const result = await pool.query(
      "INSERT INTO documents (user_id, document_type, title, content, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *",
      [userId, documentType, title, content]
    );

    res.json({
      message: "Document created",
      document: result.rows[0],
    });
  } catch (error) {
    console.error("Create document error:", error);
    res.status(500).json({ error: "Failed to create document" });
  }
});

module.exports = router;
