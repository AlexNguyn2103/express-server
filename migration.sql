CREATE DATABASE IF NOT EXISTS duyanh_db;

USE duyanh_db;

CREATE TABLE product (
    id INT,
    name CHAR(255),
    price DECIMAL(10,2)
);