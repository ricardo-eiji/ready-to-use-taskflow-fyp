# Local Development Setup

This guide explains how to run the application with a local PostgreSQL database instead of Docker.

## Prerequisites

- Python 3.10+
- PostgreSQL 12+

## Step 1: Install PostgreSQL

**Ubuntu/WSL:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

## Step 2: Setup Database

Run the automated setup script:

```bash
chmod +x setup_postgres.sh
./setup_postgres.sh
```

Or manually:

```bash
sudo -u postgres psql
```

```sql
CREATE DATABASE taskmanagement;
CREATE USER taskuser WITH PASSWORD 'taskpass';
GRANT ALL PRIVILEGES ON DATABASE taskmanagement TO taskuser;
\q
```

## Step 3: Install Dependencies

```bash
# Task Service
cd backend/task-service
pip install -r requirements.txt

# User Service
cd backend/user-service
pip install -r requirements.txt
```

## Step 4: Configure Environment

The `.env` files are already configured for local PostgreSQL:

**backend/task-service/.env:**
```
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskmanagement
```

**backend/user-service/.env:**
```
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskmanagement
```

## Step 5: Run Services

**Terminal 1 - Task Service:**
```bash
cd backend/task-service
chmod +x run.sh
./run.sh
```

**Terminal 2 - User Service:**
```bash
cd backend/user-service
chmod +x run.sh
./run.sh
```

**Terminal 3 - Frontend:**
```bash
cd frontend
python3 -m http.server 8080
```

## Step 6: Access Application

- Frontend: http://localhost:8080
- Task Service API: http://localhost:8001/docs
- User Service API: http://localhost:8002/docs

## Verify Database Connection

```bash
psql -U taskuser -d taskmanagement
```

Inside psql:
```sql
\dt              -- List tables
SELECT * FROM users;
SELECT * FROM tasks;
\q              -- Exit
```

## Troubleshooting

### PostgreSQL not starting
```bash
sudo service postgresql start
sudo service postgresql status
```

### Connection refused
Check if PostgreSQL is listening:
```bash
sudo netstat -plnt | grep 5432
```

### Permission denied
```bash
sudo -u postgres psql
GRANT ALL ON SCHEMA public TO taskuser;
```

## Switch Between Local and Docker

### Local Database (Current Setup)
```bash
# .env file
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskmanagement
```

### Docker Database
```bash
# .env file
DATABASE_URL=postgresql://taskuser:taskpass@postgres:5432/taskmanagement

# Run with docker-compose
docker-compose up
```

### AWS RDS (Future)
```bash
# .env file
DATABASE_URL=postgresql://admin:pass@mydb.xxxxx.rds.amazonaws.com:5432/taskmanagement
```