const jwt = require("jsonwebtoken");

// Middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userEmail = decoded.email;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

// Middleware to check user type
const requireRole = (roles) => {
  return async (req, res, next) => {
    try {
      const pool = require("../config/database");
      const result = await pool.query(
        "SELECT user_type FROM users WHERE id = $1",
        [req.userId]
      );

      if (!result.rows.length) {
        return res.status(401).json({ error: "User not found" });
      }

      if (!roles.includes(result.rows[0].user_type)) {
        return res.status(403).json({ error: "Insufficient permissions" });
      }

      next();
    } catch (error) {
      res.status(500).json({ error: "Authorization check failed" });
    }
  };
};

module.exports = { authMiddleware, requireRole };
