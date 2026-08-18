create database if not exists duyanh_db;
use duyanh_db;

create table product (
    id int,
    name char(255),
    price decimal(10,2)
);