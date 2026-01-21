# Start from official Python image
# "3.10-slim" = Python 3.10, minimal size (no unnecessary tools)
FROM python:3.10-slim

# Set working directory inside container
# All commands will run from this directory
WORKDIR /app

# Copy requirements first (Docker layer caching optimization)
# If requirements.txt doesn't change, this layer is reused
COPY requirements.txt .

# Install Python dependencies
# --no-cache-dir = Don't save downloaded packages (saves space)
RUN pip install --no-cache-dir -r requirements.txt

# Copy all application code
# . means "current directory on host" → /app in container
COPY . .

# Expose port 8001 (documentation, doesn't actually open port)
# Tells developers which port the app uses
EXPOSE 8001

# Set environment variable for Python path
# Fixes the import issues we had earlier
ENV PYTHONPATH=/app

# Command to run when container starts
# uvicorn = ASGI server, main:app = main.py's app object
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]