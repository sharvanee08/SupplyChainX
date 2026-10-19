# SupplyChainX — Relational Schema

## 1. Introduction

The SupplyChainX relational schema is implemented using MySQL. It contains 16 tables that manage manufacturers, products, batches, users, recalls, ports, shipments, retailers, containers, and operational activities.

## 2. Notation

- **PK** — Primary Key
- **FK** — Foreign Key
- **UQ** — Unique constraint
- **NN** — NOT NULL
- **Nullable** — The column is not explicitly declared NOT NULL in the DDL

## 3. Core Entity Tables

### 3.1 MANUFACTURER

| Column | Data Type | Constraints |
|---|---|---|
| Manufacturer_id | INT | PK, NN |
| Name | VARCHAR(100) | NN |
| Contact | VARCHAR(20) | Nullable |
| Email | VARCHAR(100) | Nullable |
| Address | VARCHAR(255) | Nullable |
| GST_no | VARCHAR(20) | Nullable |

### 3.2 PRODUCT

| Column | Data Type | Constraints |
|---|---|---|
| Product_id | INT | PK, NN |
| Name | VARCHAR(100) | NN |
| Category | VARCHAR(100) | Nullable |
| Description | VARCHAR(255) | Nullable |
| Unit | VARCHAR(20) | Nullable |
| Manufacturer_id | INT | FK → MANUFACTURER(Manufacturer_id), NN |

### 3.3 BATCH

| Column | Data Type | Constraints |
|---|---|---|
| Batch_id | INT | PK, NN |
| Batch_no | VARCHAR(50) | NN |
| Production_date | DATE | Nullable |
| Quantity | INT | CHECK (Quantity >= 0) |
| Unit | VARCHAR(20) | Nullable |
| Status | VARCHAR(50) | Nullable |
| Product_id | INT | FK → PRODUCT(Product_id), NN |

### 3.4 USER_ACCOUNT

| Column | Data Type | Constraints |
|---|---|---|
| User_id | INT | PK, NN |
| Name | VARCHAR(100) | NN |
| Email | VARCHAR(100) | NN, UQ |
| Password_hash | VARCHAR(255) | NN |
| Role | VARCHAR(50) | Nullable |
| Status | VARCHAR(50) | Nullable |

### 3.5 RECALL_EVENT

| Column | Data Type | Constraints |
|---|---|---|
| Recall_id | INT | PK, NN |
| Batch_id | INT | FK → BATCH(Batch_id), NN |
| Recall_date | DATE | Nullable |
| Reason | VARCHAR(255) | Nullable |
| Severity | VARCHAR(50) | Nullable |
| Status | VARCHAR(50) | Nullable |
| Initiated_by | INT | FK → USER_ACCOUNT(User_id), NN |

### 3.6 PORT

| Column | Data Type | Constraints |
|---|---|---|
| Port_id | INT | PK, NN |
| Port_code | VARCHAR(20) | NN, UQ |
| Port_name | VARCHAR(100) | NN |
| Location | VARCHAR(100) | Nullable |
| City | VARCHAR(100) | Nullable |
| Country | VARCHAR(100) | Nullable |

### 3.7 SHIPMENT

| Column | Data Type | Constraints |
|---|---|---|
| Shipment_id | INT | PK, NN |
| Shipment_no | VARCHAR(50) | NN, UQ |
| Shipment_date | DATE | Nullable |
| Ship_name | VARCHAR(100) | Nullable |
| Voyage_no | VARCHAR(50) | Nullable |
| Status | VARCHAR(50) | Nullable |
| Origin_port_id | INT | FK → PORT(Port_id), NN |
| Destination_port_id | INT | FK → PORT(Port_id), NN |

### 3.8 RETAILER

| Column | Data Type | Constraints |
|---|---|---|
| Retailer_id | INT | PK, NN |
| Retailer_name | VARCHAR(100) | NN |
| Address | VARCHAR(255) | Nullable |
| GST_no | VARCHAR(20) | Nullable |
| Contact | VARCHAR(20) | Nullable |

### 3.9 CONTAINER

| Column | Data Type | Constraints |
|---|---|---|
| Container_id | INT | PK, NN |
| Container_no | VARCHAR(50) | NN, UQ |
| Shipment_id | INT | FK → SHIPMENT(Shipment_id), NN |
| Type | VARCHAR(50) | Nullable |
| Size | VARCHAR(20) | Nullable |
| Capacity | INT | CHECK (Capacity > 0) |
| Status | VARCHAR(50) | Nullable |

## 4. Relationship Tables

### 4.1 BATCH_SHIPMENT

| Column | Data Type | Constraints |
|---|---|---|
| Batch_id | INT | Composite PK, FK → BATCH(Batch_id), NN |
| Shipment_id | INT | Composite PK, FK → SHIPMENT(Shipment_id), NN |
| Quantity | INT | Nullable |

Composite primary key: (Batch_id, Shipment_id).

### 4.2 RECALL_SHIPMENT

| Column | Data Type | Constraints |
|---|---|---|
| Recall_id | INT | Composite PK, FK → RECALL_EVENT(Recall_id), NN |
| Shipment_id | INT | Composite PK, FK → SHIPMENT(Shipment_id), NN |
| Status | VARCHAR(50) | Nullable |
| Flagged_at | DATETIME | Nullable |

Composite primary key: (Recall_id, Shipment_id).

### 4.3 RECALL_RETAILER

| Column | Data Type | Constraints |
|---|---|---|
| Recall_id | INT | Composite PK, FK → RECALL_EVENT(Recall_id), NN |
| Retailer_id | INT | Composite PK, FK → RETAILER(Retailer_id), NN |
| Status | VARCHAR(50) | Nullable |
| Flagged_at | DATETIME | Nullable |

Composite primary key: (Recall_id, Retailer_id).

### 4.4 SHIPMENT_RETAILER

| Column | Data Type | Constraints |
|---|---|---|
| Shipment_id | INT | Composite PK, FK → SHIPMENT(Shipment_id), NN |
| Retailer_id | INT | Composite PK, FK → RETAILER(Retailer_id), NN |
| Delivery_date | DATE | Nullable |
| Quantity | INT | Nullable |

Composite primary key: (Shipment_id, Retailer_id).

## 5. Operational Tables

### 5.1 PORT_STAGE

| Column | Data Type | Constraints |
|---|---|---|
| Stage_id | INT | PK, NN |
| Port_id | INT | FK → PORT(Port_id), NN |
| Stage_name | VARCHAR(100) | NN |
| Sequence_no | INT | Nullable |
| Standard_hours | DECIMAL(5,2) | CHECK (Standard_hours > 0) |

### 5.2 CONTAINER_STAGE_LOG

| Column | Data Type | Constraints |
|---|---|---|
| Log_id | INT | PK, NN |
| Container_id | INT | FK → CONTAINER(Container_id), NN |
| Stage_id | INT | FK → PORT_STAGE(Stage_id), NN |
| Entry_time | DATETIME | Nullable |
| Exit_time | DATETIME | Nullable |
| Status | VARCHAR(50) | Nullable |
| Remarks | VARCHAR(255) | Nullable |

The `chk_stage_times` constraint ensures that Exit_time is not earlier than Entry_time when both values are present.

### 5.3 CUSTOMS_CLEARANCE

| Column | Data Type | Constraints |
|---|---|---|
| Customs_id | INT | PK, NN |
| Log_id | INT | FK → CONTAINER_STAGE_LOG(Log_id), NN, UQ |
| Declaration_no | VARCHAR(50) | UQ |
| Inspection_required | CHAR(1) | Nullable |
| Clearance_status | VARCHAR(50) | Nullable |
| Clearance_date | DATE | Nullable |
| Officer_name | VARCHAR(100) | Nullable |
| Remarks | VARCHAR(255) | Nullable |

The unique constraint on Log_id allows at most one customs clearance record per stage log. Declaration_no is also unique.

## 6. Indexes

The DDL defines these indexes:

- `idx_batch_batch_no` on BATCH(Batch_no)
- `idx_batch_product` on BATCH(Product_id)
- `idx_shipment_status` on SHIPMENT(Status)
- `idx_container_shipment` on CONTAINER(Shipment_id)
- `idx_container_status` on CONTAINER(Status)
- `idx_stage_log_container_time` on CONTAINER_STAGE_LOG(Container_id, Entry_time)
- `idx_stage_log_stage_status` on CONTAINER_STAGE_LOG(Stage_id, Status)
- `idx_recall_batch` on RECALL_EVENT(Batch_id)

## 7. Schema Summary

The database consists of 16 tables:

- **Core entity tables:** MANUFACTURER, PRODUCT, BATCH, USER_ACCOUNT, RECALL_EVENT, PORT, SHIPMENT, RETAILER, CONTAINER.
- **Relationship tables:** BATCH_SHIPMENT, RECALL_SHIPMENT, RECALL_RETAILER, SHIPMENT_RETAILER.
- **Operational tables:** PORT_STAGE, CONTAINER_STAGE_LOG, CUSTOMS_CLEARANCE.

Primary keys uniquely identify records, foreign keys maintain relationships, unique constraints prevent duplicate values in designated columns, and CHECK constraints validate selected data conditions.
