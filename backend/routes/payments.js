const express = require("express");
const router = express.Router();
const pool = require("../config/database");

// Get user's payments
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(
      "SELECT * FROM payments WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Get payments error:", error);
    res.status(500).json({ error: "Failed to fetch payments" });
  }
});

// Create payment
router.post("/", async (req, res) => {
  try {
    const { userId, bookingId, amount, paymentMethod, transactionId } = req.body;

    const result = await pool.query(
      "INSERT INTO payments (user_id, booking_id, amount, payment_method, transaction_id, status, created_at) VALUES ($1, $2, $3, $4, $5, 'completed', NOW()) RETURNING *",
      [userId, bookingId, amount, paymentMethod, transactionId]
    );

    res.json({
      message: "Payment recorded",
      payment: result.rows[0],
    });
  } catch (error) {
    console.error("Create payment error:", error);
    res.status(500).json({ error: "Failed to record payment" });
  }
});

module.exports = router;
