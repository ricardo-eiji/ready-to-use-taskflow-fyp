#!/bin/bash
set -e

echo "=== USER SERVICE ==="
cd backend/user-service

black .
isort .
flake8 .
pytest --cov=. --cov-report=term-missing

cd ../../

echo "=== TASK SERVICE ==="
cd backend/task-service || exit 1
black .
isort .
flake8 .
pytest || exit 1
cd ../..