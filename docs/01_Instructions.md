# Task Management Microservice - CI/CD Project

Updated: 25/Feb/2026

End-to-End CI/CD pipeline for Task Management using FastAPI, Docker, GitLab CI, Terraform, and AWS EKS.

## 🚀 Quick Start

### Option A: Docker (Recommended) (Didn't use it)

```bash
# 1. Run setup
chmod +x setup.sh
./setup.sh

# 2. Start everything
docker-compose up --build

# 3. Access
# - Frontend: http://localhost:8080
# - Task API: http://localhost:8001/docs
# - User API: http://localhost:8002/docs
```

### Option B: Local PostgreSQL (Didn't use it)

```bash
# 1. Install PostgreSQL
chmod +x setup_postgres.sh
./setup_postgres.sh

# 2. Setup environment
./setup.sh
cp .env.local backend/task-service/.env
cp .env.local backend/user-service/.env

# 3. Run services (3 terminals)
cd backend/task-service && ./run.sh
cd backend/user-service && ./run.sh
cd frontend && python3 -m http.server 8080
```

### Option C: Local PostgreSQL (Working)


```bash
# We need to run the shell script to install PostgreSQL
chmod +x setup_postgres.sh
./setup_postgres.sh

# Install Requirements
cd backend/task-service/
pip install -r requirements.txt

cd ../..

cd backend/user-service/
pip install -r requirements.txt

# Change the file permission
cd "/mnt/c/Users/ASUS/Videos/17 - Final Year Project/03 - No notification"
chmod +x backend/task-service/run.sh
chmod +x backend/user-service/run.sh

# Run services (Open 3 terminals)
Terminal 1:
    cd backend/task-service
    ./run.sh

Terminal 2:
    cd backend/user-service
    ./run.sh

Terminal 3:
    cd frontend 
    python3 -m http.server 8080
```

### Option D: Containerized services + Local DB (Working)


```bash
# Go to root folder
cd "/mnt/c/Users/ASUS/Videos/17 - Final Year Project/03 - No notification"

# Change permission + Execute the shell script
chmod +x setup_postgres.sh
./setup_postgres.sh

# Start and check status of Local PostgreSQL
sudo service postgresql start
sudo service postgresql status

# Run docker-compose command to run the containers 
docker-compose -f docker-compose.local.yml up --build -d
docker ps

# Access the URL to see the application
→ Access: http://localhost:8080

# Command to access the local database 
→ Access database: psql -U taskuser -d taskmanagement -h localhost
Password: taskpass

    \l # See databases
    \dt # See tables of the database we are in 
    select * from users; # See the data inside the table "users"


```

## 📁 Project Structure

```
.
├── backend/
│   ├── task-service/       # Task management API
│   │   ├── Dockerfile
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── routers/
│   │   └── tests/
│   └── user-service/       # User authentication API
│       ├── Dockerfile
│       ├── main.py
│       ├── auth.py
│       └── routers/
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   └── admin.html
├── docker-compose.yml
├── .gitlab-ci.yml
├── .env.example            # Template (commit this)
├── .env.docker             # Docker config (don't commit)
└── .env.local              # Local config (don't commit)
```

## 🔧 Environment Configuration

### Docker Compose (.env.docker)
```bash
DATABASE_URL=postgresql://taskuser:taskpass@postgres:5432/taskmanagement
```

### Local Development (.env.local)
```bash
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskmanagement
```

### AWS RDS (Future)
```bash
DATABASE_URL=postgresql://admin:pass@mydb.xxxxx.rds.amazonaws.com:5432/taskmanagement
```

## 🧪 Testing Locally

```bash
# All testing we are using:
make format → Automatically fixes code style
make lint → Static analysis. Checks code quality and style issues
make coverage → Runs unit tests and shows test coverage

Unit Tests – pytest
Integration Tests – pytest
Linting – flake8
Formatting – black

backend/task-service/requirements.txt # Defines project dependencies (pytest, flake8, black, coverage, etc.)
backend/task-service/.flake8 # Configuration file for flake8
backend/task-service/pyproject.toml # Central config file (Usually configures tools like black)
backend/task-service/Makefile # Automation layer. Defines shortcuts like make format, make lint, make coverage. It executes black, flake8, pytest with coverage internally.


# Create the files for "backend/task-service":
(backend/task-service/requirements.txt)
(backend/task-service/.flake8)
(backend/task-service/pyproject.toml)
(backend/task-service/Makefile)

# backend/task-service
cd backend/task-service

pip install -r requirements.txt

make format # Auto-format code (spacing, imports, line length, quotes)
 
make lint # Lint (code quality check)

make coverage # Run tests with coverage (unit tests)


# Create the files for "backend/user-service":
(backend/user-service/requirements.txt)
(backend/user-service/.flake8)
(backend/user-service/pyproject.toml)
(backend/user-service/Makefile)

# backend/user-service
cd backend/user-service
pip install -r requirements.txt

make format
make lint
make coverage
```

### The idea related to the files of testing:
- ![](/docs/images/img01.png)

## 🐳 Docker Commands

```bash
# Start services
docker-compose up

# Rebuild and start
docker-compose up --build -d

# Stop services
docker-compose down

# Stop and remove volumes (fresh start)
docker-compose down -v

# View logs
docker-compose logs -f

# Check service health
docker-compose ps
```

## 🔄 CI/CD Pipeline

Pipeline runs on every push to `main` or `feature/*` branches:

1. **Lint** - Code quality checks (flake8, black, isort)
2. **Test** - Run pytest with coverage
3. **Build** - Build Docker images
4. **Deploy** - (Manual) Deploy to staging

### Professional structure:
- Lint

- Test (with coverage threshold)

- Security Scan

- Build Docker Image

- Scan Image

- Deploy (staging auto, production manual or tag-based)

The stages we have now in the `.gitlab-ci.yml`:
```
stages:
  - lint
  - test
  - build
  - deploy
```

## 🎯 Roadmap

- [x] Phase 1-2: Microservices + Docker + Basic CI/CD
- [x] Phase 3: Code Quality (linting, testing, coverage)
- [ ] Phase 4: AWS Infrastructure (Terraform, EKS, RDS)
- [ ] Phase 5: Kubernetes Deployment
- [ ] Phase 6: Full CI/CD with Auto-Deploy
- [ ] Phase 7: Monitoring & Observability
- [ ] Phase 8: Security & Best Practices

## 📝 API Endpoints

### Task Service (Port 8001)
- `POST /tasks/` - Create task
- `GET /tasks/user/{user_id}` - Get user's tasks
- `PUT /tasks/{task_id}` - Update task
- `DELETE /tasks/{task_id}` - Delete task

### User Service (Port 8002)
- `POST /users/register` - Register user
- `POST /users/login` - Login (get JWT token)
- `GET /users/me` - Get current user
- `GET /users/` - List all users (requires auth)

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:

1. Register at `/users/register`
2. Login at `/users/login` to get token
3. Include token in requests: `Authorization: Bearer <token>`

## 🗄️ Database

- **Development**: PostgreSQL in Docker or local
- **Production**: AWS RDS PostgreSQL (Phase 4)

Tables:
- `users` - User accounts with hashed passwords
- `tasks` - Tasks linked to users

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/my-feature`
2. Make changes and test locally
3. Run linting: `make format && make lint`
4. Run tests: `make coverage`
5. Commit: `git commit -m "Add feature"`
6. Push: `git push origin feature/my-feature`
7. Create Merge Request in GitLab

## 📄 License

MIT