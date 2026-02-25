# # Same as task-service, but for user-service
# FROM python:3.10-slim

# WORKDIR /app

# # Copy and install dependencies
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
#     # RUN = reads /app/requirements.txt inside the container, not from VS Code

# # Copy application code
# COPY . .

# # User service runs on port 8002
# EXPOSE 8002

# # Set Python path
# ENV PYTHONPATH=/app 

# # Start user service on port 8002
# CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]

# =============== New Claude version (25/Feb/2026) ========================

# User Service Dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Set Python path
ENV PYTHONPATH=/app

# Expose port
EXPOSE 8002

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD python -c "import requests; requests.get('http://localhost:8002/health')" || exit 1

# Run application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]