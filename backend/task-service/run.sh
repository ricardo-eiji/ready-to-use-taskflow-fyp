#!/bin/bash

# Task Service Startup Script
echo "Starting Task Service..."

# Set Python path
export PYTHONPATH=.

# Load .env file (python-dotenv handles this)
# DATABASE_URL will be loaded from .env

# Start the service
python3 main.py