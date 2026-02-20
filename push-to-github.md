# Push Greet App to GitHub

Use these commands in a terminal **inside the project folder** after Git is installed.

## 1. Install Git (if needed)

Download and install from: https://git-scm.com/download/win  
Then **close and reopen** your terminal (or Cursor).

## 2. Run these commands

Open PowerShell or Command Prompt, then:

```powershell
cd "c:\Users\HP\Desktop\bhargavi\greet app"
```

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "Initial commit: Greet app with label, input, button, greeting output and 4 random animations"
```

```powershell
git remote add origin https://github.com/bhargavipnhugar2004/greet-app.git
```

```powershell
git branch -M main
```

```powershell
git push -u origin main
```

When you run `git push`, you may be asked to sign in to GitHub (browser or credentials). If the repo already has content (e.g. a README), use:

```powershell
git pull origin main --rebase
git push -u origin main
```

before pushing.
