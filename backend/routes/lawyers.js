const express = require("express");
const router = express.Router();
const pool = require("../config/database");

// Get all lawyers with filters
router.get("/", async (req, res) => {
  try {
    const { specialization, minRate, maxRate, minRating } = req.query;

    let query = "SELECT * FROM lawyers WHERE 1=1";
    const params = [];

    if (specialization) {
      query += " AND specialization ILIKE $" + (params.length + 1);
      params.push(`%${specialization}%`);
    }

    if (minRate) {
      query += " AND hourly_rate >= $" + (params.length + 1);
      params.push(parseFloat(minRate));
    }

    if (maxRate) {
      query += " AND hourly_rate <= $" + (params.length + 1);
      params.push(parseFloat(maxRate));
    }

    if (minRating) {
      query += " AND rating >= $" + (params.length + 1);
      params.push(parseFloat(minRating));
    }

    query += " ORDER BY rating DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error("Get lawyers error:", error);
    res.status(500).json({ error: "Failed to fetch lawyers" });
  }
});

// Get single lawyer
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM lawyers WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Lawyer not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Get lawyer error:", error);
    res.status(500).json({ error: "Failed to fetch lawyer" });
  }
});

// Create lawyer profile (admin only)
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      name,
      specialization,
      experience,
      hourlyRate,
      bio,
      rating,
    } = req.body;

    const result = await pool.query(
      "INSERT INTO lawyers (user_id, name, specialization, experience, hourly_rate, bio, rating, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, NOW()) RETURNING *",
      [userId, name, specialization, experience, hourlyRate, bio, rating || 0]
    );

    res.json({
      message: "Lawyer profile created",
      lawyer: result.rows[0],
    });
  } catch (error) {
    console.error("Create lawyer error:", error);
    res.status(500).json({ error: "Failed to create lawyer profile" });
  }
});

module.exports = router;
