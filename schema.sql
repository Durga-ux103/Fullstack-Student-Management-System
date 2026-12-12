CREATE DATABASE IF NOT EXISTS student_management;
USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  year TINYINT NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO students (name,email,department,year,phone) VALUES
('Ananya Raj','ananya@example.com','Computer Science',2,'9876543210'),
('Kavin Kumar','kavin@example.com','Information Technology',3,'9876501234'),
('Meena S','meena@example.com','Artificial Intelligence',2,'9876512345');