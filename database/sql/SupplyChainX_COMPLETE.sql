CREATE DATABASE IF NOT EXISTS supplychainx;
USE supplychainx;

DROP VIEW IF EXISTS vw_recall_impact;
DROP VIEW IF EXISTS vw_port_bottlenecks;
DROP VIEW IF EXISTS vw_shipment_tracking;

DROP TRIGGER IF EXISTS trg_recall_event_after_insert;
DROP TRIGGER IF EXISTS trg_container_stage_log_before_insert;
DROP TRIGGER IF EXISTS trg_container_stage_log_before_update;

DROP PROCEDURE IF EXISTS process_batch_recall;

DROP TABLE IF EXISTS CUSTOMS_CLEARANCE;
DROP TABLE IF EXISTS CONTAINER_STAGE_LOG;
DROP TABLE IF EXISTS PORT_STAGE;
DROP TABLE IF EXISTS SHIPMENT_RETAILER;
DROP TABLE IF EXISTS RECALL_RETAILER;
DROP TABLE IF EXISTS RECALL_SHIPMENT;
DROP TABLE IF EXISTS BATCH_SHIPMENT;
DROP TABLE IF EXISTS CONTAINER;
DROP TABLE IF EXISTS RETAILER;
DROP TABLE IF EXISTS SHIPMENT;
DROP TABLE IF EXISTS PORT;
DROP TABLE IF EXISTS RECALL_EVENT;
DROP TABLE IF EXISTS USER_ACCOUNT;
DROP TABLE IF EXISTS BATCH;
DROP TABLE IF EXISTS PRODUCT;
DROP TABLE IF EXISTS MANUFACTURER;

CREATE TABLE MANUFACTURER (
    Manufacturer_id INT NOT NULL,
    Name VARCHAR(100) NOT NULL,
    Contact VARCHAR(20),
    Email VARCHAR(100),
    Address VARCHAR(255),
    GST_no VARCHAR(20),
    PRIMARY KEY (Manufacturer_id)
);

CREATE TABLE PRODUCT (
    Product_id INT NOT NULL,
    Name VARCHAR(100) NOT NULL,
    Category VARCHAR(100),
    Description VARCHAR(255),
    Unit VARCHAR(20),
    Manufacturer_id INT NOT NULL,
    PRIMARY KEY (Product_id),
    CONSTRAINT product_ibfk_1
        FOREIGN KEY (Manufacturer_id)
        REFERENCES MANUFACTURER(Manufacturer_id)
);

CREATE TABLE BATCH (
    Batch_id INT NOT NULL,
    Batch_no VARCHAR(50) NOT NULL,
    Production_date DATE,
    Quantity INT,
    Unit VARCHAR(20),
    Status VARCHAR(50),
    Product_id INT NOT NULL,
    PRIMARY KEY (Batch_id),
    CONSTRAINT batch_ibfk_1
        FOREIGN KEY (Product_id)
        REFERENCES PRODUCT(Product_id)
);

CREATE TABLE USER_ACCOUNT (
    User_id INT NOT NULL,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL,
    Password_hash VARCHAR(255) NOT NULL,
    Role VARCHAR(50),
    Status VARCHAR(50),
    PRIMARY KEY (User_id),
    UNIQUE (Email)
);

CREATE TABLE RECALL_EVENT (
    Recall_id INT NOT NULL,
    Batch_id INT NOT NULL,
    Recall_date DATE,
    Reason VARCHAR(255),
    Severity VARCHAR(50),
    Status VARCHAR(50),
    Initiated_by INT NOT NULL,
    PRIMARY KEY (Recall_id),
    CONSTRAINT recall_event_ibfk_1
        FOREIGN KEY (Batch_id)
        REFERENCES BATCH(Batch_id),
    CONSTRAINT recall_event_ibfk_2
        FOREIGN KEY (Initiated_by)
        REFERENCES USER_ACCOUNT(User_id)
);

CREATE TABLE PORT (
    Port_id INT NOT NULL,
    Port_code VARCHAR(20) NOT NULL,
    Port_name VARCHAR(100) NOT NULL,
    Location VARCHAR(100),
    City VARCHAR(100),
    Country VARCHAR(100),
    PRIMARY KEY (Port_id),
    UNIQUE (Port_code)
);

CREATE TABLE SHIPMENT (
    Shipment_id INT NOT NULL,
    Shipment_no VARCHAR(50) NOT NULL,
    Shipment_date DATE,
    Ship_name VARCHAR(100),
    Voyage_no VARCHAR(50),
    Status VARCHAR(50),
    Origin_port_id INT NOT NULL,
    Destination_port_id INT NOT NULL,
    PRIMARY KEY (Shipment_id),
    UNIQUE (Shipment_no),
    CONSTRAINT shipment_ibfk_1
        FOREIGN KEY (Origin_port_id)
        REFERENCES PORT(Port_id),
    CONSTRAINT shipment_ibfk_2
        FOREIGN KEY (Destination_port_id)
        REFERENCES PORT(Port_id)
);

CREATE TABLE RETAILER (
    Retailer_id INT NOT NULL,
    Retailer_name VARCHAR(100) NOT NULL,
    Address VARCHAR(255),
    GST_no VARCHAR(20),
    Contact VARCHAR(20),
    PRIMARY KEY (Retailer_id)
);

CREATE TABLE CONTAINER (
    Container_id INT NOT NULL,
    Container_no VARCHAR(50) NOT NULL,
    Shipment_id INT NOT NULL,
    Type VARCHAR(50),
    Size VARCHAR(20),
    Capacity INT,
    Status VARCHAR(50),
    PRIMARY KEY (Container_id),
    UNIQUE (Container_no),
    CONSTRAINT container_ibfk_1
        FOREIGN KEY (Shipment_id)
        REFERENCES SHIPMENT(Shipment_id)
);

CREATE TABLE BATCH_SHIPMENT (
    Batch_id INT NOT NULL,
    Shipment_id INT NOT NULL,
    Quantity INT,
    PRIMARY KEY (Batch_id, Shipment_id),
    CONSTRAINT batch_shipment_ibfk_1
        FOREIGN KEY (Batch_id)
        REFERENCES BATCH(Batch_id),
    CONSTRAINT batch_shipment_ibfk_2
        FOREIGN KEY (Shipment_id)
        REFERENCES SHIPMENT(Shipment_id)
);

CREATE TABLE RECALL_SHIPMENT (
    Recall_id INT NOT NULL,
    Shipment_id INT NOT NULL,
    Status VARCHAR(50),
    Flagged_at DATETIME,
    PRIMARY KEY (Recall_id, Shipment_id),
    CONSTRAINT recall_shipment_ibfk_1
        FOREIGN KEY (Recall_id)
        REFERENCES RECALL_EVENT(Recall_id),
    CONSTRAINT recall_shipment_ibfk_2
        FOREIGN KEY (Shipment_id)
        REFERENCES SHIPMENT(Shipment_id)
);

CREATE TABLE RECALL_RETAILER (
    Recall_id INT NOT NULL,
    Retailer_id INT NOT NULL,
    Status VARCHAR(50),
    Flagged_at DATETIME,
    PRIMARY KEY (Recall_id, Retailer_id),
    CONSTRAINT recall_retailer_ibfk_1
        FOREIGN KEY (Recall_id)
        REFERENCES RECALL_EVENT(Recall_id),
    CONSTRAINT recall_retailer_ibfk_2
        FOREIGN KEY (Retailer_id)
        REFERENCES RETAILER(Retailer_id)
);

CREATE TABLE SHIPMENT_RETAILER (
    Shipment_id INT NOT NULL,
    Retailer_id INT NOT NULL,
    Delivery_date DATE,
    Quantity INT,
    PRIMARY KEY (Shipment_id, Retailer_id),
    CONSTRAINT shipment_retailer_ibfk_1
        FOREIGN KEY (Shipment_id)
        REFERENCES SHIPMENT(Shipment_id),
    CONSTRAINT shipment_retailer_ibfk_2
        FOREIGN KEY (Retailer_id)
        REFERENCES RETAILER(Retailer_id)
);

CREATE TABLE PORT_STAGE (
    Stage_id INT NOT NULL,
    Port_id INT NOT NULL,
    Stage_name VARCHAR(100) NOT NULL,
    Sequence_no INT,
    Standard_hours DECIMAL(5,2),
    PRIMARY KEY (Stage_id),
    CONSTRAINT port_stage_ibfk_1
        FOREIGN KEY (Port_id)
        REFERENCES PORT(Port_id)
);

CREATE TABLE CONTAINER_STAGE_LOG (
    Log_id INT NOT NULL,
    Container_id INT NOT NULL,
    Stage_id INT NOT NULL,
    Entry_time DATETIME,
    Exit_time DATETIME,
    Status VARCHAR(50),
    Remarks VARCHAR(255),
    PRIMARY KEY (Log_id),
    CONSTRAINT container_stage_log_ibfk_1
        FOREIGN KEY (Container_id)
        REFERENCES CONTAINER(Container_id),
    CONSTRAINT container_stage_log_ibfk_2
        FOREIGN KEY (Stage_id)
        REFERENCES PORT_STAGE(Stage_id)
);

CREATE TABLE CUSTOMS_CLEARANCE (
    Customs_id INT NOT NULL,
    Log_id INT NOT NULL,
    Declaration_no VARCHAR(50),
    Inspection_required CHAR(1),
    Clearance_status VARCHAR(50),
    Clearance_date DATE,
    Officer_name VARCHAR(100),
    Remarks VARCHAR(255),
    PRIMARY KEY (Customs_id),
    UNIQUE (Declaration_no),
    UNIQUE (Log_id),
    CONSTRAINT customs_clearance_ibfk_1
        FOREIGN KEY (Log_id)
        REFERENCES CONTAINER_STAGE_LOG(Log_id)
);

ALTER TABLE BATCH
    ADD CONSTRAINT chk_batch_quantity CHECK (Quantity >= 0);

ALTER TABLE CONTAINER
    ADD CONSTRAINT chk_container_capacity CHECK (Capacity > 0);

ALTER TABLE PORT_STAGE
    ADD CONSTRAINT chk_standard_hours CHECK (Standard_hours > 0);

ALTER TABLE CONTAINER_STAGE_LOG
    ADD CONSTRAINT chk_stage_times
    CHECK (Exit_time IS NULL OR Entry_time IS NULL OR Exit_time >= Entry_time);

CREATE INDEX idx_batch_batch_no
    ON BATCH(Batch_no);

CREATE INDEX idx_batch_product
    ON BATCH(Product_id);

CREATE INDEX idx_shipment_status
    ON SHIPMENT(Status);

CREATE INDEX idx_container_shipment
    ON CONTAINER(Shipment_id);

CREATE INDEX idx_container_status
    ON CONTAINER(Status);

CREATE INDEX idx_stage_log_container_time
    ON CONTAINER_STAGE_LOG(Container_id, Entry_time);

CREATE INDEX idx_stage_log_stage_status
    ON CONTAINER_STAGE_LOG(Stage_id, Status);

CREATE INDEX idx_recall_batch
    ON RECALL_EVENT(Batch_id);

DELIMITER //

CREATE PROCEDURE process_batch_recall(IN p_recall_id INT)
BEGIN

    INSERT IGNORE INTO RECALL_SHIPMENT
    (Recall_id, Shipment_id, Status, Flagged_at)
    SELECT
        p_recall_id,
        bs.Shipment_id,
        'FLAGGED',
        NOW()
    FROM RECALL_EVENT re
    JOIN BATCH_SHIPMENT bs
        ON re.Batch_id = bs.Batch_id
    WHERE re.Recall_id = p_recall_id;

    INSERT IGNORE INTO RECALL_RETAILER
    (Recall_id, Retailer_id, Status, Flagged_at)
    SELECT DISTINCT
        p_recall_id,
        sr.Retailer_id,
        'FLAGGED',
        NOW()
    FROM RECALL_EVENT re
    JOIN BATCH_SHIPMENT bs
        ON re.Batch_id = bs.Batch_id
    JOIN SHIPMENT_RETAILER sr
        ON bs.Shipment_id = sr.Shipment_id
    WHERE re.Recall_id = p_recall_id;

END//

DELIMITER ;

DELIMITER //

CREATE TRIGGER trg_recall_event_after_insert
AFTER INSERT ON RECALL_EVENT
FOR EACH ROW
BEGIN
    CALL process_batch_recall(NEW.Recall_id);
END//

CREATE TRIGGER trg_container_stage_log_before_insert
BEFORE INSERT ON CONTAINER_STAGE_LOG
FOR EACH ROW
BEGIN
    DECLARE v_standard_hours DECIMAL(5,2);

    SELECT Standard_hours
    INTO v_standard_hours
    FROM PORT_STAGE
    WHERE Stage_id = NEW.Stage_id;

    IF NEW.Entry_time IS NOT NULL
       AND NEW.Exit_time IS NOT NULL
       AND TIMESTAMPDIFF(MINUTE, NEW.Entry_time, NEW.Exit_time)
           > (v_standard_hours * 60) THEN
        SET NEW.Status = 'DELAYED';
    END IF;
END//

CREATE TRIGGER trg_container_stage_log_before_update
BEFORE UPDATE ON CONTAINER_STAGE_LOG
FOR EACH ROW
BEGIN
    DECLARE v_standard_hours DECIMAL(5,2);

    SELECT Standard_hours
    INTO v_standard_hours
    FROM PORT_STAGE
    WHERE Stage_id = NEW.Stage_id;

    IF NEW.Entry_time IS NOT NULL
       AND NEW.Exit_time IS NOT NULL
       AND TIMESTAMPDIFF(MINUTE, NEW.Entry_time, NEW.Exit_time)
           > (v_standard_hours * 60) THEN
        SET NEW.Status = 'DELAYED';
    END IF;
END//

DELIMITER ;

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

SELECT *
FROM BATCH;

SELECT *
FROM SHIPMENT
WHERE Status IN ('In Transit', 'Delayed');

SELECT
    s.Shipment_no,
    b.Batch_no,
    p.Name AS Product_Name,
    c.Container_no,
    s.Status AS Shipment_Status
FROM SHIPMENT s
JOIN BATCH_SHIPMENT bs
    ON s.Shipment_id = bs.Shipment_id
JOIN BATCH b
    ON bs.Batch_id = b.Batch_id
JOIN PRODUCT p
    ON b.Product_id = p.Product_id
JOIN CONTAINER c
    ON s.Shipment_id = c.Shipment_id
ORDER BY s.Shipment_no;

SELECT
    c.Container_no,
    p.Port_name,
    ps.Stage_name,
    csl.Entry_time,
    csl.Exit_time,
    csl.Status
FROM CONTAINER_STAGE_LOG csl
JOIN CONTAINER c
    ON csl.Container_id = c.Container_id
JOIN PORT_STAGE ps
    ON csl.Stage_id = ps.Stage_id
JOIN PORT p
    ON ps.Port_id = p.Port_id
ORDER BY csl.Entry_time;

SELECT
    s.Shipment_no,
    COUNT(c.Container_id) AS Container_Count
FROM SHIPMENT s
LEFT JOIN CONTAINER c
    ON s.Shipment_id = c.Shipment_id
GROUP BY s.Shipment_id, s.Shipment_no
ORDER BY Container_Count DESC;

SELECT
    p.Port_name,
    AVG(
        TIMESTAMPDIFF(
            HOUR,
            csl.Entry_time,
            csl.Exit_time
        )
    ) AS Avg_Processing_Hours
FROM CONTAINER_STAGE_LOG csl
JOIN PORT_STAGE ps
    ON csl.Stage_id = ps.Stage_id
JOIN PORT p
    ON ps.Port_id = p.Port_id
WHERE csl.Exit_time IS NOT NULL
GROUP BY p.Port_id, p.Port_name
HAVING AVG(
    TIMESTAMPDIFF(HOUR, csl.Entry_time, csl.Exit_time)
) > 2
ORDER BY Avg_Processing_Hours DESC;

SELECT
    re.Recall_id,
    b.Batch_no,
    COUNT(DISTINCT rs.Shipment_id) AS Affected_Shipments,
    COUNT(DISTINCT rr.Retailer_id) AS Affected_Retailers
FROM RECALL_EVENT re
JOIN BATCH b
    ON re.Batch_id = b.Batch_id
LEFT JOIN RECALL_SHIPMENT rs
    ON re.Recall_id = rs.Recall_id
LEFT JOIN RECALL_RETAILER rr
    ON re.Recall_id = rr.Recall_id
GROUP BY re.Recall_id, b.Batch_no
ORDER BY Affected_Shipments DESC;

SELECT
    Batch_id,
    Batch_no,
    Quantity
FROM BATCH
WHERE Quantity > (
    SELECT AVG(Quantity)
    FROM BATCH
)
ORDER BY Quantity DESC;

SELECT DISTINCT
    Container_id,
    Container_no,
    Shipment_id
FROM CONTAINER
WHERE Shipment_id IN (
    SELECT DISTINCT bs.Shipment_id
    FROM BATCH_SHIPMENT bs
    WHERE bs.Batch_id IN (
        SELECT Batch_id
        FROM RECALL_EVENT
        WHERE Status = 'ACTIVE'
    )
)
ORDER BY Container_id;

CREATE OR REPLACE VIEW vw_shipment_tracking AS
SELECT
    s.Shipment_id,
    s.Shipment_no,
    b.Batch_no,
    pdt.Name AS Product_Name,
    c.Container_no,
    op.Port_name AS Origin_Port,
    dp.Port_name AS Destination_Port,
    s.Status AS Shipment_Status,
    c.Status AS Container_Status
FROM SHIPMENT s
JOIN BATCH_SHIPMENT bs
    ON s.Shipment_id = bs.Shipment_id
JOIN BATCH b
    ON bs.Batch_id = b.Batch_id
JOIN PRODUCT pdt
    ON b.Product_id = pdt.Product_id
JOIN CONTAINER c
    ON s.Shipment_id = c.Shipment_id
JOIN PORT op
    ON s.Origin_port_id = op.Port_id
JOIN PORT dp
    ON s.Destination_port_id = dp.Port_id;

CREATE OR REPLACE VIEW vw_port_bottlenecks AS
SELECT
    c.Container_id,
    c.Container_no,
    p.Port_name,
    ps.Stage_name,
    csl.Entry_time,
    csl.Exit_time,
    ps.Standard_hours,
    ROUND(
        TIMESTAMPDIFF(
            MINUTE,
            csl.Entry_time,
            COALESCE(csl.Exit_time, NOW())
        ) / 60.0,
        2
    ) AS Actual_Hours,
    csl.Status
FROM CONTAINER_STAGE_LOG csl
JOIN CONTAINER c
    ON csl.Container_id = c.Container_id
JOIN PORT_STAGE ps
    ON csl.Stage_id = ps.Stage_id
JOIN PORT p
    ON ps.Port_id = p.Port_id
WHERE TIMESTAMPDIFF(
    MINUTE,
    csl.Entry_time,
    COALESCE(csl.Exit_time, NOW())
) > (ps.Standard_hours * 60);

CREATE OR REPLACE VIEW vw_recall_impact AS
SELECT
    re.Recall_id,
    re.Recall_date,
    re.Severity,
    re.Status AS Recall_Status,
    b.Batch_no,
    p.Name AS Product_Name,
    rs.Shipment_id,
    s.Shipment_no,
    rr.Retailer_id,
    r.Retailer_name
FROM RECALL_EVENT re
JOIN BATCH b
    ON re.Batch_id = b.Batch_id
JOIN PRODUCT p
    ON b.Product_id = p.Product_id
LEFT JOIN RECALL_SHIPMENT rs
    ON re.Recall_id = rs.Recall_id
LEFT JOIN SHIPMENT s
    ON rs.Shipment_id = s.Shipment_id
LEFT JOIN RECALL_RETAILER rr
    ON re.Recall_id = rr.Recall_id
LEFT JOIN RETAILER r
    ON rr.Retailer_id = r.Retailer_id;

SELECT *
FROM vw_shipment_tracking
ORDER BY Shipment_no;

SELECT *
FROM vw_port_bottlenecks
ORDER BY Actual_Hours DESC;

SELECT *
FROM vw_recall_impact
ORDER BY Recall_id, Shipment_id, Retailer_id;

START TRANSACTION;

UPDATE SHIPMENT
SET Status = 'At Port'
WHERE Shipment_id = 501;

UPDATE CONTAINER
SET Status = 'At Port'
WHERE Container_id = 701;

COMMIT;

SELECT
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'supplychainx'
  AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;

SHOW TABLES;
