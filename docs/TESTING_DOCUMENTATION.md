# SupplyChainX — Testing Documentation

## 1. Introduction

This document records the testing performed for the SupplyChainX Integrated Supply Chain Logistics and Traceability System. Testing covers backend API functionality, authentication, authorization, frontend tracking modules, and search and filter operations.

## 2. Testing Environment

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Node.js, Express.js |
| Relational database | MySQL |
| Sensor data database | MongoDB |
| API authentication | JWT |
| Testing tools | Terminal, curl, web browser, Node.js |

## 3. Backend API Testing

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| BE-01 | Check backend health using `GET /` | Backend returns a running message | Returned `SupplyChainX Backend is running` | PASS |
| BE-02 | Log in using valid Admin credentials | Login succeeds and returns a JWT token and user details | Login succeeded for System Admin | PASS |
| BE-03 | Retrieve shipments using an Admin token | API returns shipment records | 3 shipment records returned | PASS |
| BE-04 | Retrieve batches using an Admin token | API returns batch records | 4 batch records returned | PASS |
| BE-05 | Retrieve ports using an Admin token | API returns port records | 3 port records returned | PASS |
| BE-06 | Retrieve containers using an Admin token | API returns container records | 3 container records returned | PASS |
| BE-07 | Access `GET /shipments` without a token | API denies the request | Returned `Access token required` | PASS |
| BE-08 | Login with invalid email and password | HTTP 401; login rejected | Returned `Invalid email or password` | PASS |
| BE-09 | Login with email but no password | HTTP 400; missing credentials rejected | Returned `Email and password are required` | PASS |
| BE-10 | Login using Admin email and incorrect password | HTTP 401; login rejected | Returned `Invalid email or password` | PASS |
| BE-12 | Manufacturer token accesses `GET /shipments` | HTTP 403; access denied | Returned `Access denied` | PASS |
| BE-13 | Retailer token accesses `GET /shipments` | HTTP 403; access denied | Returned `Access denied` | PASS |

## 4. Frontend Testing

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| FE-01 | Log in and open the dashboard | User can access the tracking interface | Admin login and tracking interface worked | PASS |
| FE-02 | Load Shipment Tracking | Three shipment records are displayed | 3 shipments displayed | PASS |
| FE-03 | Load Batch Tracking | Four batch records are displayed | 4 batches displayed | PASS |
| FE-04 | Load Port Monitoring | Three port records are displayed | 3 ports displayed | PASS |
| FE-05 | Load Container Tracking | Three container records are displayed | 3 containers displayed | PASS |
| FE-06 | Search for `SHP-002` | Only the matching shipment appears | One matching shipment displayed | PASS |
| FE-07 | Search for `B-GF-002` | Only the matching batch appears | One matching batch displayed | PASS |
| FE-08 | Filter ports using `Chennai` | Only Chennai Port appears | One matching port displayed | PASS |
| FE-09 | Search for `CONT-002` | Only the matching container appears | One matching container displayed | PASS |
| FE-10 | Filter containers by type `Reefer` | Only Reefer containers appear | 2 of 3 containers displayed | PASS |
| FE-11 | Combine `Reefer` type and `Delayed` status filters | Only containers matching both conditions appear | Only `CONT-002` displayed | PASS |
| FE-12 | Clear container filters | All containers appear again | All 3 containers displayed | PASS |

## 5. Test Data Summary

| Entity | Test Records |
|---|---:|
| Shipments | 3 |
| Batches | 4 |
| Ports | 3 |
| Containers | 3 |

## 6. Observations

1. The backend health endpoint responded successfully.
2. Valid Admin login generated a JWT token.
3. Protected API access worked with a valid token.
4. Requests without an authentication token were rejected.
5. The four frontend tracking modules displayed the expected records.
6. Search and filter operations returned the expected matching records.
7. Frontend text and table content were readable after the UI changes.
8. Login requests with invalid credentials were rejected.
9. Login requests missing a password were rejected.
10. Manufacturer and Retailer role tokens were denied access to the shipments endpoint.

## 7. Conclusion

The tested Member 1 Traceability and Operations functionality of SupplyChainX performed as expected during the recorded tests. The backend APIs, authentication checks, role-based authorization checks, frontend tracking sections, and tested search and filter operations passed.

Note: These results cover the tests listed in this document. Port Staff authorization and broader database testing remain to be verified separately.