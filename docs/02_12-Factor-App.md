## If I did some code changes, but I want to go back to the commit I did before:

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


## Commit message to use to understand better what is happening:

```
git commit -m "CLAUDE OFFICIAL CODE
> 
> - The app is now connected to Local PostgreSQL database (Not Docker service db)
> 
> - We can run the application manually AND with "docker-compose" command
> 
> - Next: I need to change the app code to make it 12-Factor App + Make the app complete to start the AWS infra"
```

## Remember to create a commit if I create something I want to save, before creating new code that are not sure that will work:
- `git status`
- `git add .`
- `git commit -m "CLAUDE OFFICIAL CODE"` 
    - -----
- `git status`
- `git push`
