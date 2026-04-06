## ☑️) If I did some code changes, but I want to go back to the commit I did before:

- If you modified files but did NOT commit:
    - `git restore .`

- Go back to a specific commit (local only)
    - `git log`
    - `git reset --hard acb76479c15009bc062f62c32cd65059a34ca3be`
    - `git push origin feature/auth --force`

- If you want the repo EXACTLY like the commit:
    - `git clean -fd`
    - `git checkout feature/auth`
    - `git status`


## ☑️) Commit message to use to understand better what is happening:

```
git commit -m "CLAUDE OFFICIAL CODE
> 
> - The app is now connected to Local PostgreSQL database (Not Docker service db)
> 
> - We can run the application manually AND with "docker-compose" command
> 
> - Next: I need to change the app code to make it 12-Factor App + Make the app complete to start the AWS infra"
```

## ☑️) Remember to create a commit if I create something I want to save, before creating new code that are not sure that will work:
- `git status`
- `git add .`
- `git commit -m "CLAUDE OFFICIAL CODE"` 
    - -----
- `git status`
- `git push`

## ☑️) The new folder structure that follows 12-Factor App principles:

```
task-management-platform/
├── backend/
│   ├── task-service/
│   │   ├── app/                   # Application code
│   │   │   ├── __init__.py
│   │   │   ├── main.py            # FastAPI app entry point
│   │   │   ├── config.py          # ✨ Configuration module
│   │   │   ├── database.py        # Database connection
|   |   |   | 
│   │   │   ├── models/
│   │   │   │   ├── __init__.py
│   │   │   │   └── task.py        # Task model
|   |   |   |
│   │   │   ├── schemas/
│   │   │   │   ├── __init__.py
│   │   │   │   └── task.py        # Pydantic schemas
|   |   |   |
│   │   │   └── routers/
│   │   │       ├── __init__.py
│   │   │       └── tasks.py       # Task routes
|   |   |
│   │   ├── tests/
|   |   |
│   │   ├── Dockerfile
│   │   ├── requirements.txt
│   │   ├── .env.example           # Template (commit)
│   │   └── run.sh
│   │
│   └── user-service/
│       ├── app/
│       │   ├── __init__.py
│       │   ├── main.py
│       │   ├── config.py          # ✨ Configuration module
│       │   ├── database.py
│       │   ├── auth.py            # Authentication logic
|       |   |
│       │   ├── models/
│       │   │   ├── __init__.py
│       │   │   └── user.py
|       |   |
│       │   ├── schemas/
│       │   │   ├── __init__.py
│       │   │   └── user.py
|       |   |
│       │   └── routers/
│       │       ├── __init__.py
│       │       └── users.py
|       |
│       ├── tests/
│       ├── Dockerfile
│       ├── requirements.txt
│       ├── .env.example
│       └── run.sh
│
├── frontend/
│   ├── index.html
│   ├── admin.html
│   ├── css/
│   ├── js/
│   └── Dockerfile
│
├── infrastructure/               # Future: Terraform, K8s
│   ├── terraform/
│   └── kubernetes/
│
├── docker-compose.yml
├── docker-compose.local.yml
├── .env.example                 # Template (commit)
├── .env.local                   # Local dev (don't commit)
├── .env.docker                  # Docker (don't commit)
├── .gitignore
├── README.md
└── setup.sh

Key Changes:
- ✨ All code now in app/ directory
- ✨ config.py centralizes ALL configuration
- ✨ Clean separation: models/, schemas/, routers/
- ✨ No hardcoded values anywhere
- ✨ 12-Factor App compliant
```

### How my folder structure should look like:
```
task-service/
├── app/
│   ├── main.py
│   ├── database.py
│   ├── models/
│   │   └── task.py
│   ├── schemas/
│   │   └── task.py
│   └── routers/
│       └── tasks.py
├── tests/
├── Dockerfile
├── requirements.txt
├── pyproject.toml
├── .flake8
├── Makefile
├── .env.example
└── run.sh
```

The `backend\task-service\htmlcov`, `backend\task-service\.pytest_cache`, `backend\task-service\__pycache__` - Are auto-generated. We can delete them.


### I need to create this `.gitignore` file and add the name of the folders that are auto-generated.

- You normally create one `.gitignore` at the project root:
- And inside it, you ignore folders like:

    ```
    backend\task-service\__pycache__
    backend\task-service\.pytest_cache
    backend\task-service\htmlcov
    ```

- You can delete those files manually — and it's safe because:
    - They are auto-generated
    - They will be recreated when needed

- Paths inside .gitignore are relative to the folder where the .gitignore is located
    - So I'll be writing `__pycache__/` but it means `task-management-platform/__pycache__/`

- Why the `__pycache__/` was not getting removed from gitlab repository?
    - Because it was already saved there
    - I needed to use:
        - `git rm -r --cached backend/task-service/__pycache__`
        - `git rm -r --cached .`
        - `git add .`
        - `git commit -m "chore: apply gitignore rules"`
        - `git push`

### Next Steps:
- [x] Understand the new project folder + which files I can delete (Not mandatory to stay)
- [ ] Modify and re-organize the project folder structure 
- [ ] Make sure it's working 
- [ ] Try to understand the logic behind the new "12 factor app" code


## ☑️) The commit `commit a3871def0acf0b88160e80fb851d1ba30bf8ad7f` is the one working fine:
- It's working with the command:
    - `docker compose -f docker-compose.local.yml up --build -d`

    - Access: http://localhost:8080/ 

    - Then: `docker compose down` (Without the '-v' to now turn down the db)


## RoadMap:
- [x] Phase 1-2: Microservice + Docker + Basic CI/CD
- [ ] Phase 3: Code Quality (linting, testing, coverage)
- [ ] Phase 4: AWS infrastructure (Terraform, EKS, RDS)
- [ ] Phase 5: Kubernetes Deployment
- [ ] Phase 6: Full CI/CD with Auto-Deploy
- [ ] Phase 7: Monitoring & Observability
- [ ] Phase 8: Security & Best Practices

## Goals + Idea:
- I want to create a microservice that follows what professionals normally do in real life, like the idea of "Not hardcoded" and "code is fixed and won’t be modified in different environments" (Because the idea is to create the application locally with local db and then move the application to cloud, k8s, prod, etc.)

- But I'm a beginner and All the code I'm doing is the AI that is creating 

- How can I learn how the code works? related to microservices, the connections, environments, etc.