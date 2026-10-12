# SupplyChainX — Project Setup Guide

## 1. Introduction

SupplyChainX is an Integrated Supply Chain Logistics and Traceability System. It uses Next.js and React for the frontend, Node.js and Express for the backend, MySQL for relational supply-chain data, and MongoDB for sensor logs.

This guide explains how to configure and run the project locally.

## 2. Prerequisites

Install the following software before starting:

- **Node.js and npm** — required for the backend and frontend.
- **MySQL Server** — required for relational data.
- **MongoDB Server and mongosh** — required for sensor-log operations.
- **Git** — required to clone the repository.
- **Visual Studio Code** — recommended for editing the project.

Check the installations:

```bash
node --version
npm --version
git --version
mysql --version
mongosh --version
```

## 3. Clone the Repository

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/sharvanee08/SupplyChainX.git
cd SupplyChainX
```

To use the Member 1 development branch:

```bash
git switch member1-traceability
```

## 4. Configure the MySQL Database

### 4.1 Start MySQL

Ensure that the MySQL server is running and that you can connect using your MySQL account.

### 4.2 Create the Database Schema and Sample Data

The project includes these SQL files:

- `database/sql/SupplyChainX_DDL.sql` — creates the schema and database objects.
- `database/sql/SupplyChainX_DML.sql` — inserts sample data.
- `database/sql/SupplyChainX_COMPLETE.sql` — contains the combined SQL script.

From the project root, you can execute the schema and sample-data scripts separately:

```bash
mysql -u YOUR_MYSQL_USER -p < database/sql/SupplyChainX_DDL.sql
mysql -u YOUR_MYSQL_USER -p < database/sql/SupplyChainX_DML.sql
```

Replace `YOUR_MYSQL_USER` with your MySQL username. Enter your password when prompted.

Run the DDL script before the DML script. Review the SQL files before executing them, because the DDL script drops and recreates existing tables and database objects.

## 5. Configure the Backend

### 5.1 Install Dependencies

Open a Terminal window:

```bash
cd backend
npm install
```

### 5.2 Configure Environment Variables

Create a `.env` file inside the `backend` directory. Use the following template and replace the placeholders with your local configuration:

```env
PORT=5001
DB_HOST=localhost
DB_PORT=3306
DB_NAME=supplychainx
DB_USER=YOUR_MYSQL_USER
DB_PASSWORD=YOUR_MYSQL_PASSWORD
JWT_SECRET=YOUR_PRIVATE_RANDOM_SECRET
```

The example uses port `5001` for the backend and `3306` for MySQL. Adjust these values if your local configuration differs.

Keep the `.env` file private. Never commit database passwords, JWT secrets, or other credentials to GitHub.

### 5.3 Start the Backend

From the `backend` directory, run:

```bash
node server.js
```

The backend should report that it is running on the configured port.

To check the health endpoint, open another Terminal window and run:

```bash
curl http://localhost:5001/
```

The expected response is:

```json
{
  "message": "SupplyChainX Backend is running"
}
```

Keep the backend Terminal window open while using the frontend.

## 6. Configure the Frontend

Open a separate Terminal window:

```bash
cd ~/SupplyChainX/frontend
npm install
npm run dev
```

Once the development server starts, open:

http://localhost:3000

Keep the frontend Terminal window open while using the application.

## 7. Configure MongoDB Sensor Logs

Ensure that MongoDB is installed and running locally.

Open the MongoDB shell:

```bash
mongosh
```

Select the project database:

```javascript
use supplychainx
```

The sensor-log collection is named `sensor_logs`. The project query file is located at:

`database/mongodb/sensor_logs_queries.js`

It includes queries for viewing readings, filtering by container, identifying high-temperature readings, and creating indexes.

Review the query file and execute the relevant commands in `mongosh` when needed. If the collection and sample documents have not been created, prepare the required data before running queries that depend on them.

## 8. Access and Test the Application

After the backend and frontend are running:

1. Open `http://localhost:3000`.
2. Log in using valid credentials configured for your local environment.
3. Check Shipment Tracking.
4. Check Batch Tracking.
5. Check Port Monitoring.
6. Check Container Tracking.
7. Test the available search and filter operations.
8. Confirm that the backend health endpoint responds successfully.

Credentials must be configured securely for the local environment. Do not publish real passwords or access tokens in this guide.

## 9. Troubleshooting

| Problem | Possible solution |
|---|---|
| Backend does not start | Check the terminal error, environment variables, and installed backend dependencies. |
| MySQL connection fails | Confirm that MySQL is running and the host, port, username, password, and database name are correct. |
| Frontend cannot connect to backend | Ensure the backend is running and verify the API URL and port used by the frontend. |
| Login fails | Check the local user data and confirm that the frontend is using the correct backend. |
| MongoDB connection fails | Ensure the MongoDB server is running and that `mongosh` can connect to it. |
| Port is already in use | Stop the process using the port or configure an available port consistently. |

## 10. Related Documentation

- `README.md` — project overview.
- `docs/DATABASE_DOCUMENTATION.md` — database schema, relationships, constraints, indexes, and MongoDB queries.
- `docs/TESTING_DOCUMENTATION.md` — recorded backend API and frontend tests.

## 11. Conclusion

This guide provides the basic steps to configure the databases, install dependencies, start the backend and frontend, and test the SupplyChainX application locally. Actual configuration values may vary depending on the developer's environment.