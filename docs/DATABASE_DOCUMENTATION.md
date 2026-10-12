# SupplyChainX — Database Documentation

## 1. Introduction

SupplyChainX is an Integrated Supply Chain Logistics and Traceability System that uses MySQL for structured relational data and MongoDB for sensor readings. MySQL manages products, batches, shipments, containers, ports, retailers, and recall information. MongoDB stores container sensor logs such as temperature and humidity readings.

## 2. Database Technologies

| Component | Technology |
|---|---|
| Relational database | MySQL |
| Sensor data database | MongoDB |
| MySQL database name | `supplychainx` |
| MongoDB collection | `sensor_logs` |
| Schema definition | `database/sql/SupplyChainX_DDL.sql` |
| Sample data | `database/sql/SupplyChainX_DML.sql` |
| Complete SQL script | `database/sql/SupplyChainX_COMPLETE.sql` |
| MongoDB queries | `database/mongodb/sensor_logs_queries.js` |

## 3. MySQL Database Schema

The MySQL schema contains 16 tables grouped into core entities, relationship tables, and operations tables.

### 3.1 Core Entity Tables

| Table | Purpose |
|---|---|
| `MANUFACTURER` | Stores manufacturer details and contact information. |
| `PRODUCT` | Stores product information and links each product to a manufacturer. |
| `BATCH` | Stores production batches, quantities, dates, and batch status. |
| `USER_ACCOUNT` | Stores user details, email, password hash, role, and account status. |
| `RECALL_EVENT` | Records recalls associated with batches and the users who initiated them. |
| `PORT` | Stores port codes, names, locations, cities, and countries. |
| `SHIPMENT` | Stores shipment details, status, origin port, and destination port. |
| `RETAILER` | Stores retailer details and contact information. |
| `CONTAINER` | Stores container numbers, shipment association, type, size, capacity, and status. |

### 3.2 Relationship Tables

| Table | Purpose |
|---|---|
| `BATCH_SHIPMENT` | Connects batches and shipments and records the quantity associated with each relationship. |
| `RECALL_SHIPMENT` | Records shipments affected by recall events, including status and flagged time. |
| `RECALL_RETAILER` | Records retailers affected by recall events, including status and flagged time. |
| `SHIPMENT_RETAILER` | Connects shipments and retailers and records delivery date and quantity. |

### 3.3 Operations Tables

| Table | Purpose |
|---|---|
| `PORT_STAGE` | Defines operational stages at ports and their standard processing times. |
| `CONTAINER_STAGE_LOG` | Records container stage entry and exit times, status, and remarks. |
| `CUSTOMS_CLEARANCE` | Stores customs declarations, inspection requirements, clearance status, and clearance dates. |

## 4. Primary and Foreign Keys

Primary keys uniquely identify records. Foreign keys connect related records across tables.

Important relationships include:

- `MANUFACTURER` → `PRODUCT`: each product references a manufacturer.
- `PRODUCT` → `BATCH`: each batch references a product.
- `BATCH` → `RECALL_EVENT`: each recall event references a batch.
- `USER_ACCOUNT` → `RECALL_EVENT`: each recall event records the initiating user.
- `PORT` → `SHIPMENT`: each shipment references origin and destination ports.
- `SHIPMENT` → `CONTAINER`: each container references a shipment.
- `BATCH_SHIPMENT` connects batches and shipments.
- `RECALL_SHIPMENT` connects recall events and affected shipments.
- `RECALL_RETAILER` connects recall events and affected retailers.
- `SHIPMENT_RETAILER` connects shipments and retailers.
- `PORT` → `PORT_STAGE`: each stage belongs to a port.
- `CONTAINER` and `PORT_STAGE` → `CONTAINER_STAGE_LOG`: each stage log references a container and a stage.
- `CONTAINER_STAGE_LOG` → `CUSTOMS_CLEARANCE`: each customs clearance record references a stage log.

The relationship tables use composite primary keys to identify each pair of related records.

## 5. Constraints and Indexes

### 5.1 Constraints

The schema defines the following constraints:

- Unique email addresses in `USER_ACCOUNT`.
- Unique port codes in `PORT`.
- Unique shipment numbers in `SHIPMENT`.
- Unique container numbers in `CONTAINER`.
- Unique customs declaration numbers and stage-log references in `CUSTOMS_CLEARANCE`.
- Non-negative batch quantities.
- Positive container capacities.
- Positive standard processing hours for port stages.
- Validation that a stage exit time is not earlier than its entry time, when both timestamps are present.

### 5.2 MySQL Indexes

| Index | Table and columns | Purpose |
|---|---|---|
| `idx_batch_batch_no` | `BATCH(Batch_no)` | Supports batch-number lookups. |
| `idx_batch_product` | `BATCH(Product_id)` | Supports queries filtering batches by product. |
| `idx_shipment_status` | `SHIPMENT(Status)` | Supports shipment-status filtering. |
| `idx_container_shipment` | `CONTAINER(Shipment_id)` | Supports container lookups by shipment. |
| `idx_container_status` | `CONTAINER(Status)` | Supports container-status filtering. |
| `idx_stage_log_container_time` | `CONTAINER_STAGE_LOG(Container_id, Entry_time)` | Supports container stage-history queries ordered or filtered by time. |
| `idx_stage_log_stage_status` | `CONTAINER_STAGE_LOG(Stage_id, Status)` | Supports stage and status filtering. |
| `idx_recall_batch` | `RECALL_EVENT(Batch_id)` | Supports recall lookups by batch. |

## 6. Stored Procedure, Triggers, and Views

### 6.1 Stored Procedure

`process_batch_recall` processes the downstream impact of a recall. It identifies shipments associated with the recalled batch and retailers associated with those shipments, then records the affected shipments and retailers in the recall relationship tables.

### 6.2 Triggers

- `trg_recall_event_after_insert`: calls the recall-processing procedure after a new recall event is inserted.
- `trg_container_stage_log_before_insert`: checks stage duration before inserting a stage log and marks it `DELAYED` when the recorded duration exceeds the stage's standard hours.
- `trg_container_stage_log_before_update`: performs the same duration check when a stage log is updated.

### 6.3 Views

| View | Purpose |
|---|---|
| `vw_shipment_tracking` | Combines shipment, batch, product, container, and origin/destination port information for tracking. |
| `vw_port_bottlenecks` | Identifies container stages whose elapsed time exceeds the standard processing time. |
| `vw_recall_impact` | Combines recall, batch, product, affected shipment, and retailer information. |

## 7. MongoDB Sensor Logs

### 7.1 Collection

The MongoDB database uses the `sensor_logs` collection to store container sensor readings. The collection supports sensor-data queries independently of the structured MySQL tables.

The sample documents used in testing include fields such as:

| Field | Description |
|---|---|
| `container_id` | Identifies the container associated with a reading. |
| `timestamp` | Records when the reading was captured. |
| `temperature` | Stores the measured temperature. |
| `humidity` | Stores the measured humidity. |
| `latitude` | Stores the recorded latitude, when present. |
| `longitude` | Stores the recorded longitude, when present. |

### 7.2 MongoDB Indexes

The following indexes are created in `sensor_logs_queries.js`:

```javascript
db.sensor_logs.createIndex({ container_id: 1 });
db.sensor_logs.createIndex({ timestamp: 1 });
```

The container index supports queries for a specific container. The timestamp index supports time-based filtering and sorting.

### 7.3 Important Queries

View all sensor readings in timestamp order:

```javascript
db.sensor_logs.find().sort({ timestamp: 1 });
```

Retrieve readings for a specific container:

```javascript
db.sensor_logs.find({
  container_id: 701
}).sort({ timestamp: 1 });
```

Find readings where temperature exceeds 8°C:

```javascript
db.sensor_logs.find({
  temperature: { $gt: 8 }
});
```

Additional queries in `database/mongodb/sensor_logs_queries.js` cover other containers, humidity thresholds, combined conditions, latest readings, and timestamp ranges.

## 8. Data and Script Organization

| File | Purpose |
|---|---|
| `database/sql/SupplyChainX_DDL.sql` | Creates the relational schema, constraints, indexes, procedure, triggers, and views. |
| `database/sql/SupplyChainX_DML.sql` | Contains data manipulation and sample-data statements. |
| `database/sql/SupplyChainX_COMPLETE.sql` | Provides the combined SQL script. |
| `database/mongodb/sensor_logs_queries.js` | Contains MongoDB sensor-log queries and index definitions. |

## 9. Conclusion

The SupplyChainX database combines relational data management in MySQL with sensor-log storage in MongoDB. Primary and foreign keys maintain relationships between supply-chain entities, constraints validate important data conditions, indexes support common queries, and stored procedures, triggers, and views implement recall processing, stage-delay detection, shipment tracking, port bottleneck analysis, and recall-impact reporting.
