-- Run this in phpMyAdmin or MySQL CLI to create the database and tables

CREATE DATABASE IF NOT EXISTS auth_webapp;
USE auth_webapp;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- To promote a user to admin (run after registering):
-- UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
