const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// =========================================================
// MYSQL CONNECTION POOL
// =========================================================

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

// =========================================================
// TEST API
// =========================================================

app.get("/", (req, res) => {
  res.json({
    message: "SupplyChainX Backend is running"
  });
});

// =========================================================
// GET ALL SHIPMENTS
// =========================================================

app.get("/shipments", async (req, res) => {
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
});

// =========================================================
// GET ALL BATCHES
// =========================================================

app.get("/batches", async (req, res) => {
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
});

// =========================================================
// GET ALL PORTS
// =========================================================

app.get("/ports", async (req, res) => {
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
});

// =========================================================
// GET ALL CONTAINERS
// =========================================================

app.get("/containers", async (req, res) => {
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
});

// =========================================================
// START SERVER
// =========================================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SupplyChainX backend running on port ${PORT}`);
});