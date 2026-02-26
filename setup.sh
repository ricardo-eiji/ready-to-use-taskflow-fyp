#!/bin/bash

# Setup script for Task Management System
# This file creates '.env.docker' and '.env.local' files

# Basically: creates .env files from template

echo "Task Management System - Setup"
echo "==============================="
echo ""

# Check if .env.docker exists
if [ ! -f .env.docker ]; then
    echo "Creating .env.docker from template..."
    cp .env.example .env.docker
    echo "✅ Created .env.docker"
else
    echo "✅ .env.docker already exists"
fi

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "Creating .env.local from template..."
    cp .env.example .env.local
    sed -i 's/@postgres:/@localhost:/g' .env.local
    echo "✅ Created .env.local"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "Setup complete! Choose your environment:"
echo ""
echo "🐳 Docker (Recommended):"
echo "   docker-compose up --build"
echo ""
echo "💻 Local PostgreSQL:"
echo "   1. Install PostgreSQL: ./setup_postgres.sh"
echo "   2. Copy .env: cp .env.local backend/task-service/.env"
echo "   3. Copy .env: cp .env.local backend/user-service/.env"
echo "   4. Run services manually"
echo ""