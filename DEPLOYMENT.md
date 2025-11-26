# 🚀 Deployment Guide

## Deploy to GitHub Pages

Follow these steps to deploy your Desktop Destroyer game to GitHub Pages:

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **+** icon in the top right and select **New repository**
3. Name it `desktop-destroyer` (or any name you prefer)
4. Choose **Public** (required for free GitHub Pages)
5. **Don't** initialize with README (we already have one)
6. Click **Create repository**

### Step 2: Initialize Git and Push Your Code

Open your terminal in the project folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit the files
git commit -m "Initial commit: Desktop Destroyer game"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/desktop-destroyer.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under **Source**, select **main** branch
5. Click **Save**
6. Wait 1-2 minutes for deployment

Your site will be live at: `https://YOUR_USERNAME.github.io/desktop-destroyer`

### Step 4: Update README

After deployment, update the README.md file:

1. Replace `yourusername` with your actual GitHub username in the links
2. Commit and push the changes:

```bash
git add README.md
git commit -m "Update README with correct links"
git push
```

## Alternative: Deploy to Netlify

### Quick Deploy

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up/Login
3. Drag and drop your project folder
4. Your site is live instantly!

### Deploy from GitHub

1. Push your code to GitHub (follow steps above)
2. Go to [Netlify](https://www.netlify.com/)
3. Click **Add new site** → **Import an existing project**
4. Choose **GitHub** and authorize
5. Select your repository
6. Click **Deploy site**

## Alternative: Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Click **Add New** → **Project**
4. Import your GitHub repository
5. Click **Deploy**

## Testing Your Deployment

After deployment, test all features:
- ✅ All tools work correctly
- ✅ Sounds play properly
- ✅ Particles render smoothly
- ✅ Reset button works
- ✅ Responsive on different screen sizes

## Troubleshooting

### Site not loading?
- Wait 2-3 minutes after enabling GitHub Pages
- Check that `index.html` is in the root directory
- Verify the branch is set to `main` in GitHub Pages settings

### Tools not working?
- Check browser console for errors (F12)
- Ensure all files (index.html, style.css, script.js, particles.js) are uploaded

### Sounds not playing?
- Some browsers require user interaction before playing audio
- Check that Web Audio API is supported in the browser

## Custom Domain (Optional)

To use a custom domain:

1. Buy a domain from a registrar (Namecheap, GoDaddy, etc.)
2. In GitHub Pages settings, add your custom domain
3. Configure DNS records at your registrar:
   - Add a CNAME record pointing to `YOUR_USERNAME.github.io`
4. Wait for DNS propagation (up to 24 hours)

## Updates

To update your deployed site:

```bash
# Make your changes
git add .
git commit -m "Description of changes"
git push
```

GitHub Pages will automatically redeploy within 1-2 minutes.

---

Need help? Open an issue on GitHub!
