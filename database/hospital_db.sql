CREATE DATABASE IF NOT EXISTS hospital_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hospital_db;

CREATE TABLE IF NOT EXISTS patients (
    id BIGINT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    date_of_birth DATE NULL,
    gender VARCHAR(20) NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150) NULL,
    address VARCHAR(500) NULL,
    blood_group VARCHAR(5) NULL,
    allergies VARCHAR(1000) NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_patients_phone (phone)
);

-- Optional test row:
-- INSERT INTO patients
-- (full_name, date_of_birth, gender, phone, email, address, blood_group, allergies)
-- VALUES
-- ('Ravi Kumar', '2000-05-15', 'Male', '9876543210',
--  'ravi@example.com', 'Hyderabad', 'O+', 'None');

SELECT * FROM patients;
