#!/bin/bash

# This shell script: installs and configures PostgreSQL on WSL
# Check: sudo service postgresql status
# Start: sudo service postgresql start
# Acess the database: psql -U taskuser -d taskmanagement -h localhost (Pass: taskpass)


# PostgreSQL Local Setup Script
echo "Setting up local PostgreSQL for Task Management System..."

echo ""
echo "=========== Check if PostgreSQL is installed =============="
# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "PostgreSQL not found. Installing..."
    sudo apt update
    sudo apt install -y postgresql postgresql-contrib
fi

echo ""
echo "============= Start PostgreSQL service ================="
# Start PostgreSQL service
echo "Starting PostgreSQL service..."
sudo service postgresql start

echo ""
echo "============ Check status =================="
# Check status
sudo service postgresql status

echo ""
echo "============ Create database and user =================="
# Create database and user
echo "Creating database and user..."
sudo -u postgres psql << EOF
-- Drop if exists (for fresh start)
DROP DATABASE IF EXISTS taskmanagement;
DROP USER IF EXISTS taskuser;

-- Create fresh
CREATE DATABASE taskmanagement;
CREATE USER taskuser WITH PASSWORD 'taskpass';
GRANT ALL PRIVILEGES ON DATABASE taskmanagement TO taskuser;

-- Grant additional permissions
\c taskmanagement
GRANT ALL ON SCHEMA public TO taskuser;

-- Verify
\l
\du
EOF

echo ""
echo "============ PostgreSQL setup complete =================="

echo ""
echo "✅ PostgreSQL setup complete!"
echo ""
echo "Database: taskmanagement"
echo "User: taskuser"
echo "Password: taskpass"
echo "Connection: postgresql://taskuser:taskpass@localhost:5432/taskmanagement"
echo ""
echo "To connect manually: psql -U taskuser -d taskmanagement -h localhost"