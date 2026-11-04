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
- Product recall and recall-impact analysis
- MongoDB sensor-log storage and queries
- Temperature and humidity analysis
- Role-based access control
- MySQL and MongoDB integration
- Web-based interface for supply chain operations

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Python, FastAPI, Node.js, Express.js |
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
- Performing sensor-data aggregation and analytics

## Authentication and Role-Based Access Control

SupplyChainX implements **JWT-based authentication** and **Role-Based Access Control (RBAC)** to ensure that users can access only the resources permitted for their roles.

### Authentication

- Users authenticate using their registered credentials.
- The backend generates a JWT after successful login.
- Protected API endpoints validate the JWT before processing requests.
- The backend verifies that the user account exists and is active.
- Passwords are securely handled using bcrypt hashing.

### Authorization

The `require_roles()` dependency in `backend/app/routers/auth.py` provides role-based access control.

Two important functions are used:

- `get_current_user()` validates the JWT, retrieves the authenticated user's details from MySQL, and checks whether the account is active.
- `require_roles(*allowed_roles)` checks whether the authenticated user's role is authorized to access a particular endpoint.

HTTP responses for authorization include:

- **401 Unauthorized:** Invalid or expired token, or unavailable account.
- **403 Forbidden:** Authenticated user does not have permission to access the requested resource.

### Role-Based Permissions

The application supports four user roles:

| Module / Functionality | Admin | Manufacturer | Retailer | Port Officer |
|---|:---:|:---:|:---:|:---:|
| Dashboard | Yes | Yes | Yes | No |
| Sensor Analytics | Yes | Yes | No | No |
| Recall Management | Yes | Yes | Yes | No |
| Recall Impact | Yes | Yes | Yes | No |
| Shipment Tracking | Yes | No | No | Yes |
| Batch Tracking | Yes | No | No | Yes |
| Container Tracking | Yes | No | No | Yes |
| Port Monitoring | Yes | No | No | Yes |

*Note: This table describes the intended role permissions. Actual endpoint access is enforced through role dependencies in the respective backend routers. Administrative operations may have additional restrictions.*

## Project Structure

```text
SupplyChainX/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   ├── dashboard.py
│   │   │   ├── sensors.py
│   │   │   └── recalls.py
│   │   └── main.py
│   ├── server.js
│   ├── package.json
│   ├── requirements.txt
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
- Python
- MySQL Server
- MongoDB, if running the sensor-log component locally
- Git

### Database Setup

1. Create and configure the MySQL database.
2. Execute the SQL scripts in the appropriate order, following the setup guide.
3. Configure the backend environment variables in `backend/.env`.
4. Start MongoDB if you want to run the sensor-log component locally.
5. Ensure both databases are accessible to their respective backend services.

**Important:** Review the SQL scripts before executing them because the DDL script drops and recreates existing tables.

### Run the Backend

SupplyChainX uses FastAPI and Express.js backend services.

**1. Start the FastAPI backend**

Open a terminal and run:

```bash
cd SupplyChainX/backend
```

Activate the Python virtual environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Start FastAPI:

```bash
uvicorn app.main:app --reload
```

The FastAPI service runs on port `8000`.

**2. Start the Express backend**

Open another terminal:

```bash
cd SupplyChainX/backend
node server.js
```

The Express service runs on port `5000`.

Keep both backend terminals running.

### Run the Frontend

Open a third terminal and run:

```bash
cd SupplyChainX/frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Ensure the backend services and required databases are configured and running before testing the application.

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
- Aggregation pipelines
- Integration of relational and NoSQL databases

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