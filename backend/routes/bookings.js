const express = require("express");
const router = express.Router();
const pool = require("../config/database");

// Get user's bookings
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(
      "SELECT b.*, l.name as lawyer_name FROM bookings b JOIN lawyers l ON b.lawyer_id = l.id WHERE b.user_id = $1 ORDER BY b.booking_date DESC",
      [userId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Get bookings error:", error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// Create booking
router.post("/", async (req, res) => {
  try {
    const { userId, lawyerId, bookingDate, duration, totalCost, status } = req.body;

    if (!userId || !lawyerId || !bookingDate) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await pool.query(
      "INSERT INTO bookings (user_id, lawyer_id, booking_date, duration, total_cost, status, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *",
      [userId, lawyerId, bookingDate, duration || 1, totalCost, status || "pending"]
    );

    res.json({
      message: "Booking created successfully",
      booking: result.rows[0],
    });
  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// Update booking status
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      "UPDATE bookings SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Booking not found" });
    }

    res.json({
      message: "Booking updated",
      booking: result.rows[0],
    });
  } catch (error) {
    console.error("Update booking error:", error);
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// Cancel booking
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM bookings WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Booking not found" });
    }

    res.json({ message: "Booking cancelled" });
  } catch (error) {
    console.error("Delete booking error:", error);
    res.status(500).json({ error: "Failed to cancel booking" });
  }
});

module.exports = router;
