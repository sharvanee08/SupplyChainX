const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

// =========================================================
// MIDDLEWARE
// =========================================================

app.use(cors());
app.use(express.json());

// =========================================================
// MYSQL CONNECTION POOL
// =========================================================

const db = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: Number(process.env.MYSQL_PORT || 3306)
});


// =========================================================
// JWT SECRET
// =========================================================

const JWT_SECRET = process.env.SECRET_KEY;

// =========================================================
// TEST API
// =========================================================

app.get("/", (req, res) => {
  res.json({
    message: "SupplyChainX Backend is running"
  });
});

// =========================================================
// LOGIN API
// =========================================================

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check whether email and password were provided
    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required"
      });
    }

    // Find active user
    const [rows] = await db.query(
      `SELECT User_id, Name, Email, Password_hash, Role, Status
       FROM USER_ACCOUNT
       WHERE Email = ? AND Status = 'Active'`,
      [email]
    );

    // User not found
    if (rows.length === 0) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    const user = rows[0];

    // Compare entered password with bcrypt hash
    const passwordMatch = await bcrypt.compare(
      password,
      user.Password_hash
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    // Create JWT token
    const token = jwt.sign(
      {
        userId: user.User_id,
        email: user.Email,
        role: user.Role
      },
      JWT_SECRET,
      {
        expiresIn: "2h"
      }
    );

    // Send login response
    res.json({
      message: "Login successful",
      token: token,
      user: {
        id: user.User_id,
        name: user.Name,
        email: user.Email,
        role: user.Role,
        status: user.Status
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      error: "Login failed"
    });
  }
});

// =========================================================
// JWT AUTHENTICATION MIDDLEWARE
// =========================================================

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Access token required"
    });
  }

  jwt.verify(token, JWT_SECRET, (error, user) => {
    if (error) {
      return res.status(403).json({
        error: "Invalid or expired token"
      });
    }

    req.user = user;

    next();
  });
}

// =========================================================
// ROLE AUTHORIZATION MIDDLEWARE
// =========================================================

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: "Access denied"
      });
    }

    next();
  };
}

// =========================================================
// GET ALL SHIPMENTS
// Admin + Port Staff
// =========================================================

app.get(
  "/shipments",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      const [rows] = await db.query(
        "SELECT * FROM SHIPMENT ORDER BY Shipment_id"
      );

      res.json(rows);
    } catch (error) {
      console.error("Shipment query error:", error);

      res.status(500).json({
        error: "Failed to fetch shipments"
      });
    }
  }
);

// =========================================================
// GET ALL BATCHES
// Admin + Port Staff
// =========================================================

app.get(
  "/batches",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      const [rows] = await db.query(
        "SELECT * FROM BATCH ORDER BY Batch_id"
      );

      res.json(rows);
    } catch (error) {
      console.error("Batch query error:", error);

      res.status(500).json({
        error: "Failed to fetch batches"
      });
    }
  }
);

// =========================================================
// GET ALL PORTS
// Admin + Port Staff
// =========================================================

app.get(
  "/ports",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      const [rows] = await db.query(
        "SELECT * FROM PORT ORDER BY Port_id"
      );

      res.json(rows);
    } catch (error) {
      console.error("Port query error:", error);

      res.status(500).json({
        error: "Failed to fetch ports"
      });
    }
  }
);

// =========================================================
// GET ALL CONTAINERS
// Admin + Port Staff
// =========================================================

app.get(
  "/containers",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      const [rows] = await db.query(
        "SELECT * FROM CONTAINER ORDER BY Container_id"
      );

      res.json(rows);
    } catch (error) {
      console.error("Container query error:", error);

      res.status(500).json({
        error: "Failed to fetch containers"
      });
    }
  }
);

// =========================================================
// START SERVER
// =========================================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SupplyChainX backend running on port ${PORT}`);
});

