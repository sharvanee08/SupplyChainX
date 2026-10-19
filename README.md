# SupplyChainX

## Integrated Supply Chain Logistics & Traceability System

SupplyChainX is a database-driven web application designed to improve supply chain traceability and monitoring. It helps track product batches, shipments, containers, and ports while supporting recall analysis and sensor-data monitoring.

The project combines **MySQL** for structured supply chain data with **MongoDB** for semi-structured IoT sensor logs.

## Problem Statement

Supply chain information is distributed across multiple stages, including manufacturing, transportation, port processing, customs clearance, and retail. This makes it difficult to trace products, identify shipment delays, and determine which shipments or retailers may be affected by a product recall.

SupplyChainX aims to address these challenges through a centralized system for supply chain tracking, monitoring, and analysis.

## Key Features

- Shipment tracking and status monitoring
- Product batch tracking
- Container tracking and filtering
- Port monitoring and bottleneck visibility
- Product recall and recall-impact data support
- MongoDB sensor-log storage and queries
- Temperature and humidity analysis
- Role-based access control
- MySQL and MongoDB integration
- Web-based interface for supply chain operations

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Node.js, Express.js |
| Relational Database | MySQL |
| NoSQL Database | MongoDB |
| Authentication | JWT, bcrypt |
| Development Tools | Git, GitHub, Visual Studio Code |

## Database Architecture

### MySQL

MySQL stores structured supply chain information using relational tables, primary keys, foreign keys, constraints, indexes, and relationships.

The database includes entities such as:

- Manufacturers, products, and batches
- Shipments and containers
- Ports and port stages
- Retailers and user accounts
- Recall events and related shipment/retailer records
- Customs clearance and container-stage logs

The project also includes SQL views, triggers, a stored procedure, and analytical queries.

### MongoDB

MongoDB stores sensor information in the `sensor_logs` collection.

The project includes sample sensor documents, indexes, and queries for:

- Retrieving sensor readings for specific containers
- Identifying high-temperature readings
- Filtering records by timestamp
- Sorting sensor readings chronologically

## Project Structure

```text
SupplyChainX/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
├── database/
│   ├── sql/
│   │   ├── SupplyChainX_DDL.sql
│   │   ├── SupplyChainX_DML.sql
│   │   └── SupplyChainX_COMPLETE.sql
│   └── mongodb/
│       └── sensor_logs_queries.js
├── frontend/
│   ├── app/
│   └── package.json
├── docs/
│   ├── DATABASE_DOCUMENTATION.md
│   ├── PROJECT_SETUP_GUIDE.md
│   └── TESTING_DOCUMENTATION.md
└── README.md
```

**Security note:** The `.env` file contains local environment configuration and secrets. It must not be committed to GitHub. The structure above illustrates the local project; the actual `.env` file should remain excluded from version control.

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MySQL Server
- MongoDB, if running the sensor-log component locally
- Git

### Database Setup

1. Create and configure the MySQL database.
2. Execute the SQL scripts in the appropriate order, following the setup guide.
3. Configure the backend environment variables.
4. Start MongoDB if you want to run the sensor-log component locally.

**Important:** Review the SQL scripts before executing them because the DDL script drops and recreates existing tables.

### Run the Backend

Open a terminal and run:

```bash
cd ~/SupplyChainX/backend
node server.js
```

Keep this terminal running.

### Run the Frontend

Open a second terminal and run:

```bash
cd ~/SupplyChainX/frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Ensure the backend and required databases are configured and running before testing the application.

## Documentation

- [Project Setup Guide](docs/PROJECT_SETUP_GUIDE.md) — installation and configuration
- [Database Documentation](docs/DATABASE_DOCUMENTATION.md) — schema, relationships, SQL features, and MongoDB
- [Testing Documentation](docs/TESTING_DOCUMENTATION.md) — documented backend and frontend test cases

## Core DBMS Concepts

This project demonstrates:

- Relational database design
- Primary and foreign keys
- Integrity constraints
- SQL joins and queries
- Indexing
- Views
- Stored procedures
- Triggers
- MongoDB document modelling
- NoSQL queries and data retrieval

## Team

| Name | SRN |
|---|---|
| Sharvanee Naru | PES2UG24CS459 |
| Sangadala Yeasaswani | PES2UG24CS441 |

## Project Status

**Under Development**

This project is developed as part of the **DBMS Experiential Learning – Level 3 Project**.

## Repository Notice

This is a private academic project developed by the project authors. Please do not redistribute or reuse this project's contents without permission from the authors.

## License

Intended for academic and educational purposes.