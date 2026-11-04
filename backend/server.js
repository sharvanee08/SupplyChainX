
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: Number(process.env.MYSQL_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10
});

// JWT secret shared with FastAPI
const JWT_SECRET = process.env.SECRET_KEY;

// Check required configuration
if (!JWT_SECRET) {
  console.error("SECRET_KEY is missing from backend/.env");
  process.exit(1);
}

// Test route
app.get("/", (req, res) => {
  res.json({ message: "SupplyChainX Backend is running" });
});

// Login route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required"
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
        error: "Invalid email or password"
      });
    }

    const user = rows[0];
    const passwordMatch = await bcrypt.compare(
      password,
      user.Password_hash
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        userId: user.User_id,
        email: user.Email,
        role: user.Role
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
        status: user.Status
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// JWT authentication
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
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

// Role authorization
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

// GET all shipments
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

// ADD a shipment
app.post(
  "/shipments",
  authenticateToken,
  requireRole("Admin"),
  async (req, res) => {
    try {
      const {
        Shipment_id,
        Shipment_no,
        Shipment_date,
        Ship_name,
        Voyage_no,
        Status,
        Origin_port_id,
        Destination_port_id
      } = req.body;

      if (
        !Number.isInteger(Number(Shipment_id)) ||
        !Shipment_no ||
        !Number.isInteger(Number(Origin_port_id)) ||
        !Number.isInteger(Number(Destination_port_id))
      ) {
        return res.status(400).json({
          error: "Shipment ID, shipment number, origin port ID and destination port ID are required"
        });
      }

      const [result] = await db.query(
        `INSERT INTO SHIPMENT
         (Shipment_id, Shipment_no, Shipment_date, Ship_name,
          Voyage_no, Status, Origin_port_id, Destination_port_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          Number(Shipment_id),
          Shipment_no,
          Shipment_date || null,
          Ship_name || null,
          Voyage_no || null,
          Status || "At Port",
          Number(Origin_port_id),
          Number(Destination_port_id)
        ]
      );

      res.status(201).json({
        message: "Shipment added successfully",
        shipment_id: result.insertId,
        shipment_no: Shipment_no
      });
    } catch (error) {
      console.error("Add shipment error:", error);

      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          error: "Shipment ID or shipment number already exists"
        });
      }

      if (error.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
          error: "Origin or destination port does not exist"
        });
      }

      res.status(500).json({
        error: "Failed to add shipment"
      });
    }
  }
);

// UPDATE shipment status
app.put(
  "/shipments/:id/status",
  authenticateToken,
  requireRole("Admin"),
  async (req, res) => {
    try {
      const shipmentId = Number(req.params.id);
      const { Status } = req.body;

      if (!Number.isInteger(shipmentId) || !Status || !Status.trim()) {
        return res.status(400).json({
          error: "Valid shipment ID and status are required"
        });
      }

      const [result] = await db.query(
        "UPDATE SHIPMENT SET Status = ? WHERE Shipment_id = ?",
        [Status.trim(), shipmentId]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          error: "Shipment not found or status unchanged"
        });
      }

      res.json({
        message: "Shipment status updated successfully"
      });
    } catch (error) {
      console.error("Update shipment error:", error);
      res.status(500).json({
        error: "Failed to update shipment"
      });
    }
  }
);

// GET all batches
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

// GET all ports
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

// GET all containers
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

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SupplyChainX backend running on port ${PORT}`);
});
