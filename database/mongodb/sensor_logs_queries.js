// =========================================================
// SUPPLYCHAINX - MONGODB SENSOR LOG QUERIES
// Member 1 - Traceability & Operations
// =========================================================

// Use database:
// use supplychainx


// =========================================================
// 1. VIEW ALL SENSOR LOGS
// =========================================================

db.sensor_logs.find().sort({ timestamp: 1 });


// =========================================================
// 2. CREATE INDEXES
// =========================================================

db.sensor_logs.createIndex({ container_id: 1 });
db.sensor_logs.createIndex({ timestamp: 1 });


// =========================================================
// 3. GET READINGS FOR CONTAINER 701
// =========================================================

db.sensor_logs.find({
  container_id: 701
}).sort({ timestamp: 1 });


// =========================================================
// 4. GET READINGS FOR CONTAINER 702
// =========================================================

db.sensor_logs.find({
  container_id: 702
}).sort({ timestamp: 1 });


// =========================================================
// 5. GET READINGS FOR CONTAINER 703
// =========================================================

db.sensor_logs.find({
  container_id: 703
}).sort({ timestamp: 1 });


// =========================================================
// 6. FIND HIGH TEMPERATURE READINGS
// Temperature greater than 8°C
// =========================================================

db.sensor_logs.find({
  temperature: { $gt: 8 }
});


// =========================================================
// 7. FIND HIGH HUMIDITY READINGS
// Humidity greater than 75%
// =========================================================

db.sensor_logs.find({
  humidity: { $gt: 75 }
});


// =========================================================
// 8. FIND TEMPERATURE + HUMIDITY VIOLATIONS
// =========================================================

db.sensor_logs.find({
  temperature: { $gt: 8 },
  humidity: { $gt: 75 }
});


// =========================================================
// 9. GET LATEST READING FOR CONTAINER 701
// =========================================================

db.sensor_logs.find({
  container_id: 701
}).sort({ timestamp: -1 }).limit(1);


// =========================================================
// 10. GET ONLY IMPORTANT FIELDS FROM LATEST READING
// =========================================================

db.sensor_logs.find(
  { container_id: 701 },
  {
    _id: 0,
    timestamp: 1,
    temperature: 1,
    humidity: 1
  }
).sort({ timestamp: -1 }).limit(1);


// =========================================================
// 11. GET READINGS FOR A SPECIFIC DATE
// September 26, 2026
// =========================================================

db.sensor_logs.find({
  timestamp: {
    $gte: ISODate("2026-09-26T00:00:00.000Z"),
    $lt: ISODate("2026-09-27T00:00:00.000Z")
  }
}).sort({ timestamp: 1 });