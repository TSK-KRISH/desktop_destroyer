@echo off
echo ========================================
echo Desktop Destroyer - GitHub Deployment
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
git init

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Creating initial commit...
git commit -m "Initial commit: Desktop Destroyer game"

echo.
echo ========================================
echo IMPORTANT: Next Steps
echo ========================================
echo.
echo 1. Create a new repository on GitHub:
echo    https://github.com/new
echo.
echo 2. Copy your repository URL (it looks like):
echo    https://github.com/YOUR_USERNAME/desktop-destroyer.git
echo.
echo 3. Run these commands (replace with your URL):
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/desktop-destroyer.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 4. Enable GitHub Pages:
echo    - Go to repository Settings
echo    - Click Pages in sidebar
echo    - Select 'main' branch as source
echo    - Click Save
echo.
echo 5. Your site will be live at:
echo    https://YOUR_USERNAME.github.io/desktop-destroyer
echo.
echo ========================================
pause
