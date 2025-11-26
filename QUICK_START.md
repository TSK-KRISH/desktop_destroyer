# 🚀 Quick Start - Deploy to GitHub

## Option 1: Using GitHub Web Interface (Easiest - No Git Required!)

### Step 1: Create Repository
1. Go to https://github.com/new
2. Repository name: `desktop-destroyer`
3. Make it **Public**
4. Click **Create repository**

### Step 2: Upload Files
1. On the repository page, click **uploading an existing file**
2. Drag and drop ALL these files:
   - `index.html`
   - `style.css`
   - `script.js`
   - `particles.js`
   - `README.md`
   - `LICENSE`
   - `.gitignore`
3. Click **Commit changes**

### Step 3: Enable GitHub Pages
1. Click **Settings** tab
2. Click **Pages** in left sidebar
3. Under **Source**, select **main** branch
4. Click **Save**
5. Wait 2 minutes

### Step 4: Access Your Site
Your game will be live at:
```
https://YOUR_USERNAME.github.io/desktop-destroyer
```

---

## Option 2: Using Git (Recommended for Updates)

### Prerequisites
Install Git first:
- Download from: https://git-scm.com/download/win
- Run installer with default settings
- Restart your terminal/command prompt

### Deploy Commands

1. **Open Command Prompt** in your project folder

2. **Run these commands one by one:**

```bash
# Initialize repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Desktop Destroyer game"

# Connect to GitHub (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/desktop-destroyer.git

# Push to GitHub
git branch -M main
git push -u origin main
```

3. **Enable GitHub Pages** (same as Option 1, Step 3)

### Future Updates

After making changes:
```bash
git add .
git commit -m "Description of your changes"
git push
```

---

## Option 3: Using GitHub Desktop (User-Friendly GUI)

### Step 1: Install GitHub Desktop
- Download from: https://desktop.github.com/
- Install and sign in with your GitHub account

### Step 2: Create Repository
1. Click **File** → **New Repository**
2. Name: `desktop-destroyer`
3. Local Path: Choose your project folder
4. Click **Create Repository**

### Step 3: Publish to GitHub
1. Click **Publish repository**
2. Uncheck "Keep this code private"
3. Click **Publish repository**

### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub.com
2. Click **Settings** → **Pages**
3. Select **main** branch
4. Click **Save**

---

## Verify Deployment

After 2-3 minutes, visit:
```
https://YOUR_USERNAME.github.io/desktop-destroyer
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Need Help?

### Common Issues

**"Repository not found"**
- Make sure you created the repository on GitHub first
- Check that the repository name matches

**"Permission denied"**
- You may need to set up SSH keys or use HTTPS with personal access token
- Use GitHub Desktop for easier authentication

**"Site not loading"**
- Wait 2-3 minutes after enabling GitHub Pages
- Check that all files are in the root directory
- Verify `index.html` exists

### Support
- GitHub Pages Docs: https://pages.github.com/
- Git Documentation: https://git-scm.com/doc
- Open an issue if you need help!

---

## What's Next?

After deployment:
1. Update README.md with your actual GitHub username
2. Share your game link with friends!
3. Consider adding a screenshot to the README
4. Star the repository ⭐

Enjoy your deployed Desktop Destroyer game! 🎮
