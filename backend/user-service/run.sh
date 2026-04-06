# #!/bin/bash

# # User Service Startup Script
# echo "Starting User Service..."

# # Set Python path
# export PYTHONPATH=.

# # Load .env file (python-dotenv handles this)
# # DATABASE_URL will be loaded from .env

# # Start the service
# python3 main.py

# =======================

#!/bin/bash
echo "Starting User Service..."
export PYTHONPATH=.
uvicorn app.main:app --host 0.0.0.0 --port 8002 --reload