# SupplyChainX

## Integrated Supply Chain Logistics & Traceability System

SupplyChainX is a database-driven supply chain logistics and traceability system designed to track product batches from the manufacturer through shipments, containers, ports, customs clearance, and finally to retailers.

The system uses a relational SQL database for structured supply-chain data and MongoDB for high-frequency IoT sensor logs such as temperature, humidity, GPS coordinates, and timestamps.

The system aims to provide better shipment traceability, recall impact tracking, port bottleneck detection, sensor-data analysis, and role-based access through a web-based interface.

---

## Problem Statement

Supply chains involve multiple stages from manufacturing to retail, including shipment handling, container transportation, port processing, customs clearance, and delivery. When this information is scattered across different systems, it becomes difficult to track product batches, detect delays, and quickly identify the impact of product recalls.

SupplyChainX addresses this problem by providing a centralized system for supply-chain traceability and monitoring.

---

## Key Features

- End-to-end product batch traceability
- Shipment and container tracking
- Port and customs-stage monitoring
- Product recall impact tracking
- Automatic identification of affected shipments and retailers
- Port-stage delay and bottleneck detection
- IoT sensor-log storage and analysis
- Temperature and humidity violation monitoring
- GPS-based container monitoring
- Role-based access control
- Shipment, port, recall, and sensor dashboards
- SQL and MongoDB integration

---

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript

### Backend
- Next.js API Routes / Route Handlers
- Appropriate backend services as required

### Databases
- MySQL / PostgreSQL
- MongoDB

### Tools
- Git
- GitHub
- Visual Studio Code

---

## Database Architecture

### SQL Database

The relational database stores structured supply-chain information including:

- Manufacturers
- Products
- Product Batches
- Shipments
- Containers
- Ports
- Port Stages
- Retailers
- Recall Events
- User Accounts
- Customs Clearance
- Shipment and recall relationships

### MongoDB

MongoDB stores high-frequency and semi-structured IoT sensor data generated during container movement and port processing.

Example sensor information includes:

- Temperature
- Humidity
- GPS coordinates
- Timestamp
- Container ID
- Port/Stage information

The two database paradigms are used based on the nature of the data rather than only for technology demonstration.

---

## Project Structure

```text
SupplyChainX/
│
├── database/
│   ├── sql/
│   │   ├── ddl.sql
│   │   ├── dml.sql
│   │   ├── procedures.sql
│   │   ├── triggers.sql
│   │   ├── views.sql
│   │   └── indexes.sql
│   │
│   └── mongodb/
│       ├── collections/
│       └── aggregation/
│
├── frontend/
│   └── Next.js application
│
├── backend/
│   └── API and database integration
│
├── docs/
│   ├── ER Diagram
│   ├── Relational Schema
│   └── Project Documentation
│
├── screenshots/
│
├── README.md
└── .gitignore
```
The folder structure may evolve as the project implementation progresses.

## User Roles

The system supports role-based access for:

- **Admin** – System and user management
- **Manufacturer** – Product and batch management
- **Port Staff** – Port-stage and container monitoring
- **Retailer** – Shipment and recall information relevant to the retailer

## Core Database Concepts

The project demonstrates database concepts including:

- Primary and Foreign Keys
- Constraints
- Transactions
- Views
- Stored Procedures / Functions
- Triggers
- Indexing
- SQL Joins
- Aggregation and analytical queries
- MongoDB Aggregation

## Team

### Team Members

| Name | SRN |
|---|---|
| **Sharvanee Naru** | PES2UG24CS459 |
| **Sangadala Yeasaswani** | PES2UG24CS441 |

## Project Status

🚧 **Under Development**

This project is being developed as part of the **DBMS Experiential Learning – Level 3 Project**.

### Repository Notice

🔒 This is a **private academic project** developed by the project authors.

Please do not clone, fork, redistribute, or reuse this project or its contents without explicit permission from the authors.

### License

This project is intended for **academic and educational purposes only**.
