CREATE DATABASE IF NOT EXISTS emp_db;
USE emp_db;
CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL);
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  department_id INT,
  salary DECIMAL(10,2),
  joining_date DATE,
  FOREIGN KEY (department_id) REFERENCES departments(id));
INSERT INTO departments (name) VALUES ('Engineering'), ('HR'), ('Sales');