-- Create database
CREATE DATABASE b2b_login_db;

-- Connect to database
\c b2b_login_db;

-- Enable UUID support
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
