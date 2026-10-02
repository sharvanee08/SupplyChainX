USE supplychainx;

INSERT INTO MANUFACTURER
(Manufacturer_id, Name, Contact, Email, Address, GST_no)
VALUES
(1, 'GreenFarm Foods', '9876543210', 'contact@greenfarm.com',
 'Bengaluru, Karnataka', 'GSTGF001'),
(2, 'MedSupply Industries', '9876501234', 'info@medsupply.com',
 'Chennai, Tamil Nadu', 'GSTMS002');

INSERT INTO PRODUCT
(Product_id, Name, Category, Description, Unit, Manufacturer_id)
VALUES
(101, 'Organic Juice', 'Beverage', 'Cold-chain fruit juice', 'Bottle', 1),
(102, 'Fresh Dairy Pack', 'Dairy', 'Temperature-sensitive dairy product', 'Pack', 1),
(103, 'Medical Kit', 'Healthcare', 'Sterile medical supply kit', 'Kit', 2);

INSERT INTO BATCH
(Batch_id, Batch_no, Production_date, Quantity, Unit, Status, Product_id)
VALUES
(1001, 'B-GF-001', '2026-09-20', 5000, 'Bottle', 'In Transit', 101),
(1002, 'B-GF-002', '2026-09-22', 3000, 'Pack', 'Recalled', 102),
(1003, 'B-MS-001', '2026-09-24', 1200, 'Kit', 'In Transit', 103),
(1004, 'B-GF-003', '2026-09-25', 2500, 'Bottle', 'Delivered', 101);

INSERT INTO USER_ACCOUNT
(User_id, Name, Email, Password_hash, Role, Status)
VALUES
(1, 'System Admin', 'admin@supplychainx.com', 'HASHED_PASSWORD_1', 'Admin', 'Active'),
(2, 'Port Officer', 'port@supplychainx.com', 'HASHED_PASSWORD_2', 'Port Staff', 'Active'),
(3, 'Manufacturer User', 'manufacturer@supplychainx.com', 'HASHED_PASSWORD_3', 'Manufacturer', 'Active'),
(4, 'Retail User', 'retailer@supplychainx.com', 'HASHED_PASSWORD_4', 'Retailer', 'Active');

INSERT INTO PORT
(Port_id, Port_code, Port_name, Location, City, Country)
VALUES
(1, 'INMAA', 'Chennai Port', 'Chennai Harbour', 'Chennai', 'India'),
(2, 'INBLR', 'Bengaluru ICD', 'Peenya', 'Bengaluru', 'India'),
(3, 'INMUM', 'Mumbai Port', 'Mumbai Harbour', 'Mumbai', 'India');

INSERT INTO SHIPMENT
(Shipment_id, Shipment_no, Shipment_date, Ship_name, Voyage_no, Status,
 Origin_port_id, Destination_port_id)
VALUES
(501, 'SHP-001', '2026-09-25', 'MV Southern Star', 'V001', 'In Transit', 1, 3),
(502, 'SHP-002', '2026-09-26', 'MV Coastal Express', 'V002', 'At Port', 1, 2),
(503, 'SHP-003', '2026-09-27', 'MV Eastern Route', 'V003', 'Delivered', 3, 1);

INSERT INTO RETAILER
(Retailer_id, Retailer_name, Address, GST_no, Contact)
VALUES
(301, 'CityMart Retail', 'Chennai', 'GSTCM301', '9000011111'),
(302, 'HealthPlus Stores', 'Bengaluru', 'GSTHP302', '9000022222'),
(303, 'FreshBasket', 'Mumbai', 'GSTFB303', '9000033333');

INSERT INTO CONTAINER
(Container_id, Container_no, Shipment_id, Type, Size, Capacity, Status)
VALUES
(701, 'CONT-001', 501, 'Reefer', '40FT', 28000, 'In Transit'),
(702, 'CONT-002', 502, 'Reefer', '40FT', 26000, 'At Port'),
(703, 'CONT-003', 503, 'Dry', '20FT', 18000, 'Delivered');

INSERT INTO BATCH_SHIPMENT
(Batch_id, Shipment_id, Quantity)
VALUES
(1001, 501, 2500),
(1002, 501, 1500),
(1002, 502, 1500),
(1003, 502, 1200),
(1004, 503, 2500);

INSERT INTO SHIPMENT_RETAILER
(Shipment_id, Retailer_id, Delivery_date, Quantity)
VALUES
(501, 301, NULL, 2500),
(501, 303, NULL, 1500),
(502, 302, NULL, 2700),
(503, 301, '2026-09-30', 2500);

INSERT INTO PORT_STAGE
(Stage_id, Port_id, Stage_name, Sequence_no, Standard_hours)
VALUES
(10001, 1, 'Gate Entry', 1, 2.00),
(10002, 1, 'Customs Inspection', 2, 6.00),
(10003, 1, 'Clearance', 3, 4.00),
(10004, 2, 'Gate Entry', 1, 2.00),
(10005, 2, 'Customs Inspection', 2, 5.00),
(10006, 3, 'Clearance', 1, 4.00);

INSERT INTO CONTAINER_STAGE_LOG
(Log_id, Container_id, Stage_id, Entry_time, Exit_time, Status, Remarks)
VALUES
(9001, 701, 10001, '2026-09-25 08:00:00', '2026-09-25 09:00:00',
 'Completed', 'Normal gate entry'),
(9002, 701, 10002, '2026-09-25 09:30:00', '2026-09-25 18:00:00',
 'Completed', 'Inspection took longer than expected'),
(9003, 702, 10004, '2026-09-26 10:00:00', '2026-09-26 11:00:00',
 'Completed', 'Normal gate entry'),
(9004, 702, 10005, '2026-09-26 12:00:00', NULL,
 'In Progress', 'Awaiting customs inspection'),
(9005, 703, 10006, '2026-09-28 09:00:00', '2026-09-28 12:00:00',
 'Completed', 'Clearance completed');

INSERT INTO CUSTOMS_CLEARANCE
(Customs_id, Log_id, Declaration_no, Inspection_required, Clearance_status,
 Clearance_date, Officer_name, Remarks)
VALUES
(8001, 9002, 'DEC-001', 'Y', 'Cleared', '2026-09-25', 'R. Kumar',
 'Additional inspection completed'),
(8002, 9004, 'DEC-002', 'Y', 'Pending', NULL, 'S. Priya',
 'Awaiting inspection');

INSERT INTO RECALL_EVENT
(Recall_id, Batch_id, Recall_date, Reason, Severity, Status, Initiated_by)
VALUES
(6001, 1002, '2026-09-29',
 'Temperature exposure detected during transportation',
 'High', 'ACTIVE', 3);

UPDATE SHIPMENT
SET Status = 'Delayed'
WHERE Shipment_id = 502;

UPDATE CONTAINER
SET Status = 'Delayed'
WHERE Container_id = 702;

UPDATE BATCH
SET Status = 'Under Recall'
WHERE Batch_id = 1002;

INSERT INTO USER_ACCOUNT
(User_id, Name, Email, Password_hash, Role, Status)
VALUES
(99, 'Temporary User', 'temp@supplychainx.com',
 'HASHED_TEMP_PASSWORD', 'Staff', 'Inactive');

DELETE FROM USER_ACCOUNT
WHERE User_id = 99;

UPDATE SHIPMENT
SET Status = 'At Port'
WHERE Shipment_id = 501;

UPDATE CONTAINER
SET Status = 'At Port'
WHERE Container_id = 701;
