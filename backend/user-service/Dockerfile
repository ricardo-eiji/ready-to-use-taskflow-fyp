# Same as task-service, but for user-service
FROM python:3.10-slim

WORKDIR /app

# Copy and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
    # RUN = reads /app/requirements.txt inside the container, not from VS Code

# Copy application code
COPY . .

# User service runs on port 8002
EXPOSE 8002

# Set Python path
ENV PYTHONPATH=/app 

# Start user service on port 8002
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]