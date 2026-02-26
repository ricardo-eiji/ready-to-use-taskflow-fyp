# # Start from official Python image
# # "3.10-slim" = Python 3.10, minimal size (no unnecessary tools)
# FROM python:3.10-slim
#     # FROM = chooses the base image (for the container)

# # Set "/app" as the working directory inside the container
# WORKDIR /app
#     # WORKDIR = creates (if needed) and switches to this directory
#     # All next commands run from /app

# # Copy only requirements file first (better cache usage)
# COPY requirements.txt .
#     # COPY = copies file from host → container
#     # Docker looks for "requirements.txt" in the SAME LEVEL as the Dockerfile
#     # requirements.txt (host build context) → /app/requirements.txt (container)

# # Install Python dependencies
# RUN pip install --no-cache-dir -r requirements.txt
#     # RUN = executes command during build (docker compose build) (Builds the image)
#     # pip intall = Actual command 
#     # --no-cache-dir = don’t keep downloaded packages (smaller image)
#     # -r requirements.txt = tells pip to read dependencies from the file

# # Copy all remaining application files
# COPY . . 
#     # First "." = all files in build context (same level as Dockerfile)
#     # Second "." = '/app' inside container (WORKDIR)

# # Expose port 8001 (documentation, doesn't actually open port)
# # Tells developers which port the app uses
# EXPOSE 8001
#     # EXPOSE = documentation only

# # Set Python module path
# ENV PYTHONPATH=/app
#     # ENV = environment variable inside container

# # Start the application
# CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]
#     # CMD = command executed when container starts

# =============== New Claude version (25/Feb/2026) ========================

# # Task Service Dockerfile
# FROM python:3.10-slim

# WORKDIR /app

# # Install dependencies
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt

# # Copy application code
# COPY . .

# # Set Python path
# ENV PYTHONPATH=/app

# # Expose port
# EXPOSE 8001

# # Health check
# HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
#   CMD python -c "import requests; requests.get('http://localhost:8001/health')" || exit 1

# # Run application
# CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]

# =======================================================
# # Task Service Dockerfile
# FROM python:3.10-slim

# WORKDIR /app

# # Install dependencies
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt

# # Copy application code
# COPY app/ ./app/

# # Expose port
# EXPOSE 8001

# # Health check
# HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
#   CMD python -c "import requests; requests.get('http://localhost:8001/health')" || exit 1

# # Run application
# CMD ["python", "-m", "app.main"]

# ========================================================

FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

ENV PYTHONPATH=/app

EXPOSE 8001

HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD python -c "import requests; requests.get('http://localhost:8001/health')" || exit 1

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001"]
