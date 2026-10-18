# SupplyChainX — Entity Relationship Diagram

This diagram represents the 16 relational tables defined in `SupplyChainX_DDL.sql`, including their primary keys, foreign keys, and relationships.

```mermaid
erDiagram
    MANUFACTURER {
        int Manufacturer_id PK
        string Name
        string Contact
        string Email
        string Address
        string GST_no
    }

    PRODUCT {
        int Product_id PK
        string Name
        string Category
        string Description
        string Unit
        int Manufacturer_id FK
    }

    BATCH {
        int Batch_id PK
        string Batch_no
        date Production_date
        int Quantity
        string Unit
        string Status
        int Product_id FK
    }

    USER_ACCOUNT {
        int User_id PK
        string Name
        string Email UK
        string Password_hash
        string Role
        string Status
    }

    RECALL_EVENT {
        int Recall_id PK
        int Batch_id FK
        date Recall_date
        string Reason
        string Severity
        string Status
        int Initiated_by FK
    }

    PORT {
        int Port_id PK
        string Port_code UK
        string Port_name
        string Location
        string City
        string Country
    }

    SHIPMENT {
        int Shipment_id PK
        string Shipment_no UK
        date Shipment_date
        string Ship_name
        string Voyage_no
        string Status
        int Origin_port_id FK
        int Destination_port_id FK
    }

    RETAILER {
        int Retailer_id PK
        string Retailer_name
        string Address
        string GST_no
        string Contact
    }

    CONTAINER {
        int Container_id PK
        string Container_no UK
        int Shipment_id FK
        string Type
        string Size
        int Capacity
        string Status
    }

    BATCH_SHIPMENT {
        int Batch_id PK, FK
        int Shipment_id PK, FK
        int Quantity
    }

    RECALL_SHIPMENT {
        int Recall_id PK, FK
        int Shipment_id PK, FK
        string Status
        datetime Flagged_at
    }

    RECALL_RETAILER {
        int Recall_id PK, FK
        int Retailer_id PK, FK
        string Status
        datetime Flagged_at
    }

    SHIPMENT_RETAILER {
        int Shipment_id PK, FK
        int Retailer_id PK, FK
        date Delivery_date
        int Quantity
    }

    PORT_STAGE {
        int Stage_id PK
        int Port_id FK
        string Stage_name
        int Sequence_no
        float Standard_hours
    }

    CONTAINER_STAGE_LOG {
        int Log_id PK
        int Container_id FK
        int Stage_id FK
        datetime Entry_time
        datetime Exit_time
        string Status
        string Remarks
    }

    CUSTOMS_CLEARANCE {
        int Customs_id PK
        int Log_id FK, UK
        string Declaration_no UK
        string Inspection_required
        string Clearance_status
        date Clearance_date
        string Officer_name
        string Remarks
    }

    MANUFACTURER ||--o{ PRODUCT : manufactures
    PRODUCT ||--o{ BATCH : contains
    BATCH ||--o{ RECALL_EVENT : affected_by
    USER_ACCOUNT ||--o{ RECALL_EVENT : initiates
    PORT ||--o{ SHIPMENT : origin_of
    PORT ||--o{ SHIPMENT : destination_of
    SHIPMENT ||--o{ CONTAINER : contains
    BATCH ||--o{ BATCH_SHIPMENT : included_in
    SHIPMENT ||--o{ BATCH_SHIPMENT : transports
    RECALL_EVENT ||--o{ RECALL_SHIPMENT : identifies
    SHIPMENT ||--o{ RECALL_SHIPMENT : flagged_in
    RECALL_EVENT ||--o{ RECALL_RETAILER : identifies
    RETAILER ||--o{ RECALL_RETAILER : notified_in
    SHIPMENT ||--o{ SHIPMENT_RETAILER : delivered_through
    RETAILER ||--o{ SHIPMENT_RETAILER : receives
    PORT ||--o{ PORT_STAGE : has
    CONTAINER ||--o{ CONTAINER_STAGE_LOG : records
    PORT_STAGE ||--o{ CONTAINER_STAGE_LOG : records_stage
    CONTAINER_STAGE_LOG ||--o| CUSTOMS_CLEARANCE : has_clearance

```
