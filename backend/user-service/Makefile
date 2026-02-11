.PHONY: format lint test coverage clean

# Format code with black and isort
format:
	@echo "Formatting code..."
	black .
	isort .

# Check code quality
lint:
	@echo "Running linters..."
	flake8 .
	black --check .
	isort --check-only .

# Run tests
test:
	@echo "Running tests..."
	PYTHONPATH=. pytest -v

# Run tests with coverage
coverage:
	@echo "Running tests with coverage..."
	PYTHONPATH=. pytest --cov=. --cov-report=html --cov-report=term-missing

# Clean cache files
clean:
	@echo "Cleaning cache files..."
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	rm -rf .pytest_cache
	rm -rf htmlcov
	rm -rf .coverage

# Run all checks (format, lint, test)
all: format lint test

# Help command
help:
	@echo "Available commands:"
	@echo "  make format    - Format code with black and isort"
	@echo "  make lint      - Check code quality"
	@echo "  make test      - Run tests"
	@echo "  make coverage  - Run tests with coverage report"
	@echo "  make clean     - Remove cache files"
	@echo "  make all       - Format, lint, and test"