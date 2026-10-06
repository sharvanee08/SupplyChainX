// Run in mongosh using the supplychainx database

db.createCollection("sensor_logs")

db.sensor_logs.insertMany([
  {
    container_id: 701,
    timestamp: ISODate("2026-09-25T10:00:00Z"),
    temperature: 4.5,
    humidity: 68,
    latitude: 13.0827,
    longitude: 80.2707
  },
  {
    container_id: 701,
    timestamp: ISODate("2026-09-25T11:00:00Z"),
    temperature: 5.2,
    humidity: 70,
    latitude: 13.0827,
    longitude: 80.2707
  },
  {
    container_id: 701,
    timestamp: ISODate("2026-09-25T12:00:00Z"),
    temperature: 6.1,
    humidity: 72,
    latitude: 13.0828,
    longitude: 80.2710
  },
  {
    container_id: 701,
    timestamp: ISODate("2026-09-25T13:00:00Z"),
    temperature: 9.8,
    humidity: 78,
    latitude: 13.0830,
    longitude: 80.2713
  },
  {
    container_id: 702,
    timestamp: ISODate("2026-09-26T13:00:00Z"),
    temperature: 4.2,
    humidity: 65,
    latitude: 13.0827,
    longitude: 80.2707
  },
  {
    container_id: 702,
    timestamp: ISODate("2026-09-26T14:00:00Z"),
    temperature: 5.0,
    humidity: 67,
    latitude: 13.0829,
    longitude: 80.2711
  },
  {
    container_id: 702,
    timestamp: ISODate("2026-09-26T15:00:00Z"),
    temperature: 11.5,
    humidity: 82,
    latitude: 13.0832,
    longitude: 80.2715
  },
  {
    container_id: 703,
    timestamp: ISODate("2026-09-28T10:00:00Z"),
    temperature: 22.0,
    humidity: 55,
    latitude: 19.0760,
    longitude: 72.8777
  },
  {
    container_id: 703,
    timestamp: ISODate("2026-09-28T11:00:00Z"),
    temperature: 23.4,
    humidity: 57,
    latitude: 19.0762,
    longitude: 72.8780
  }
])

db.sensor_logs.createIndex({ container_id: 1, timestamp: 1 })
db.sensor_logs.createIndex({ temperature: 1 })

db.sensor_logs.aggregate([
  {
    $group: {
      _id: "$container_id",
      avg_temperature: { $avg: "$temperature" },
      max_temperature: { $max: "$temperature" },
      min_temperature: { $min: "$temperature" }
    }
  },
  { $sort: { _id: 1 } }
])

db.sensor_logs.aggregate([
  {
    $group: {
      _id: "$container_id",
      avg_humidity: { $avg: "$humidity" },
      max_humidity: { $max: "$humidity" },
      min_humidity: { $min: "$humidity" }
    }
  },
  { $sort: { _id: 1 } }
])

db.sensor_logs.aggregate([
  { $match: { temperature: { $gt: 8 } } },
  {
    $project: {
      _id: 0,
      container_id: 1,
      timestamp: 1,
      temperature: 1,
      humidity: 1
    }
  },
  { $sort: { container_id: 1, timestamp: 1 } }
])

db.sensor_logs.aggregate([
  { $match: { temperature: { $gt: 8 } } },
  {
    $group: {
      _id: "$container_id",
      violation_count: { $sum: 1 }
    }
  },
  { $sort: { violation_count: -1 } }
])

db.sensor_logs.aggregate([
  { $sort: { timestamp: -1 } },
  {
    $group: {
      _id: "$container_id",
      latest_reading: { $first: "$$ROOT" }
    }
  },
  {
    $project: {
      _id: 0,
      container_id: "$_id",
      timestamp: "$latest_reading.timestamp",
      temperature: "$latest_reading.temperature",
      humidity: "$latest_reading.humidity"
    }
  }
])

db.sensor_logs.aggregate([
  { $match: { humidity: { $gt: 80 } } },
  {
    $project: {
      _id: 0,
      container_id: 1,
      timestamp: 1,
      temperature: 1,
      humidity: 1
    }
  },
  { $sort: { container_id: 1, timestamp: 1 } }
])