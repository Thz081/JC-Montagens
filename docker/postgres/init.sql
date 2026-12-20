-- JC Montagem - PostgreSQL Database Initialization
-- This file is automatically executed when the PostgreSQL container starts for the first time

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- The database and user are created via environment variables in docker-compose.yml
-- This file handles additional setup after the database is created

-- Set timezone
SET timezone = 'America/Recife';
