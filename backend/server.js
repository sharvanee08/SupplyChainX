
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { MongoClient } = require("mongodb");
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
  port: Number(process.env.MYSQL_PORT || 3306),
});

// =========================================================
// MONGODB SENSOR DATA CONNECTION
// =========================================================

const mongoClient = new MongoClient(
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017"
);

const mongoReady = mongoClient.connect();

const sensorCollection = mongoClient
  .db("supplychainx")
  .collection("sensor_logs");

// =========================================================
// JWT SECRET
// =========================================================

const JWT_SECRET = process.env.SECRET_KEY;

// =========================================================
// TEST API
// =========================================================

app.get("/", (req, res) => {
  res.json({
    message: "SupplyChainX Backend is running",
  });
});

// =========================================================
// LOGIN API
// =========================================================

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    const [rows] = await db.query(
      `SELECT User_id, Name, Email, Password_hash, Role, Status
       FROM USER_ACCOUNT
       WHERE Email = ? AND Status = 'Active'`,
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    const user = rows[0];

    const passwordMatch = await bcrypt.compare(
      password,
      user.Password_hash
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        userId: user.User_id,
        email: user.Email,
        role: user.Role,
      },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.User_id,
        name: user.Name,
        email: user.Email,
        role: user.Role,
        status: user.Status,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      error: "Login failed",
    });
  }
});

// =========================================================
// JWT AUTHENTICATION MIDDLEWARE
// =========================================================

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Access token required",
    });
  }

  jwt.verify(token, JWT_SECRET, (error, user) => {
    if (error) {
      return res.status(403).json({
        error: "Invalid or expired token",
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
        error: "Access denied",
      });
    }

    next();
  };
}

// =========================================================
// GET ALL SHIPMENTS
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
        error: "Failed to fetch shipments",
      });
    }
  }
);

// =========================================================
// GET ALL BATCHES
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
        error: "Failed to fetch batches",
      });
    }
  }
);

// =========================================================
// GET ALL PORTS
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
        error: "Failed to fetch ports",
      });
    }
  }
);

// =========================================================
// GET ALL CONTAINERS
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
        error: "Failed to fetch containers",
      });
    }
  }
);

// =========================================================
// GET ALL RECALLS
// =========================================================

app.get(
  "/recalls/",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      const [rows] = await db.query(`
        SELECT
          r.Recall_id,
          r.Batch_id,
          b.Batch_no,
          r.Recall_date,
          r.Reason,
          r.Severity,
          r.Status,
          r.Initiated_by
        FROM RECALL_EVENT r
        JOIN BATCH b ON r.Batch_id = b.Batch_id
        ORDER BY r.Recall_date DESC, r.Recall_id DESC
      `);

      res.json(rows);
    } catch (error) {
      console.error("Recall query error:", error);
      res.status(500).json({
        error: "Failed to fetch recalls",
      });
    }
  }
);

// =========================================================
// GET RECALL IMPACT
// =========================================================

app.get(
  "/recall-impact/",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      const [rows] = await db.query(`
        SELECT
          Recall_id,
          Recall_date,
          Severity,
          Recall_Status,
          Batch_no,
          Product_Name,
          Shipment_id,
          Shipment_no,
          Retailer_id,
          Retailer_name
        FROM vw_recall_impact
        ORDER BY Recall_id, Shipment_id, Retailer_id
      `);

      res.json(rows);
    } catch (error) {
      console.error("Recall impact query error:", error);
      res.status(500).json({
        error: "Failed to fetch recall impact",
      });
    }
  }
);

// =========================================================
// TEMPERATURE ANALYTICS — GROUPED BY CONTAINER
// =========================================================

app.get(
  "/analytics/temperature",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      await mongoReady;

      const result = await sensorCollection
        .aggregate([
          {
            $group: {
              _id: "$container_id",
              avg_temperature: { $avg: "$temperature" },
              max_temperature: { $max: "$temperature" },
              min_temperature: { $min: "$temperature" },
            },
          },
          { $sort: { _id: 1 } },
        ])
        .toArray();

      res.json(result);
    } catch (error) {
      console.error("Temperature analytics error:", error);
      res.status(500).json({
        error: "Failed to fetch temperature analytics",
      });
    }
  }
);

// =========================================================
// HUMIDITY ANALYTICS — GROUPED BY CONTAINER
// =========================================================

app.get(
  "/analytics/humidity",
  authenticateToken,
  requireRole("Admin", "Port Staff"),
  async (req, res) => {
    try {
      await mongoReady;

      const result = await sensorCollection
        .aggregate([
          {
            $group: {
              _id: "$container_id",
              avg_humidity: { $avg: "$humidity" },
              max_humidity: { $max: "$humidity" },
              min_humidity: { $min: "$humidity" },
            },
          },
          { $sort: { _id: 1 } },
        ])
        .toArray();

      res.json(result);
    } catch (error) {
      console.error("Humidity analytics error:", error);
      res.status(500).json({
        error: "Failed to fetch humidity analytics",
      });
    }
  }
);

// =========================================================
// START SERVER
// =========================================================

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`SupplyChainX backend running on port ${PORT}`);
});

// =========================================================
// GRACEFUL SHUTDOWN
// =========================================================

process.on("SIGINT", async () => {
  try {
    await mongoClient.close();
    await db.end();
  } catch (error) {
    console.error("Shutdown error:", error);
  } finally {
    process.exit(0);
  }
});
