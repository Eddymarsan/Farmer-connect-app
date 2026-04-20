-- Farmer Connect Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS farmers_connect;
USE farmers_connect;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('farmer', 'buyer', 'admin') DEFAULT 'buyer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL,
  farmer_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT,
  quantity INT NOT NULL,
  buyer_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert sample data (optional)
-- INSERT INTO users (name, email, password, role) VALUES ('Admin', 'admin@example.com', '$2a$10$examplehashedpassword', 'admin');
-- INSERT INTO users (name, email, password, role) VALUES ('Farmer John', 'farmer@example.com', '$2a$10$examplehashedpassword', 'farmer');
-- INSERT INTO users (name, email, password, role) VALUES ('Buyer Jane', 'buyer@example.com', '$2a$10$examplehashedpassword', 'buyer');