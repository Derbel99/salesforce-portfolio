# Deployment Guide: GitHub Pages

This guide walks you through deploying your Salesforce developer portfolio to GitHub Pages - for free, with automatic HTTPS, and custom domain support.

## 📋 Prerequisites

- GitHub account (create at [github.com](https://github.com))
- Git installed on your machine ([git-scm.com](https://git-scm.com))
- Portfolio files ready to deploy
- Node.js installed (for build process)

## 🚀 Step 1: Create GitHub Repository

### Option A: Using GitHub Web Interface

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `salesforce-portfolio`
   - Or: `yourusername.github.io` for root domain
3. **Description**: "Salesforce Developer Portfolio"
4. **Public**: Yes (required for free GitHub Pages)
5. **Initialize with**: No (we'll push existing files)
6. Click **Create Repository**

### Option B: Using Git CLI

```bash
# Set your GitHub username
export GITHUB_USER="your-github-username"
```

## 📦 Step 2: Initialize Git & Push to GitHub

1. **Navigate to project**
```bash
cd /path/to/salesforce-portfolio
```

2. **Initialize git repo** (if not already done)
```bash
git init
git add .
git commit -m "Initial portfolio commit"
```

3. **Add GitHub remote**
```bash
git remote add origin https://github.com/YOUR_USERNAME/salesforce-portfolio.git
# Or for SSH (if configured):
git remote add origin git@github.com:YOUR_USERNAME/salesforce-portfolio.git
```

4. **Rename branch to main** (if on master)
```bash
git branch -M main
```

5. **Push to GitHub**
```bash
git push -u origin main
```

Output should show:
```
Counting objects: X, done.
Sending data...
To https://github.com/YOUR_USERNAME/salesforce-portfolio.git
 * [new branch]      main -> main
Branch 'main' set to track remote branch 'main' from 'origin'.
```

## ⚙️ Step 3: Configure GitHub Pages

1. **Go to repository settings**
   - Navigate to GitHub.com
   - Open your repository
   - Click Settings (top menu)

2. **Navigate to Pages section**
   - Left sidebar → "Pages" (or "Environments" → "github-pages")

3. **Configure Pages source**
   - **Source**: "Deploy from a branch"
   - **Branch**: Select `main`
   - **Folder**: Select `/ (root)`
   - Click **Save**

4. **Wait for deployment**
   - GitHub will build and deploy automatically
   - Check Actions tab to see build progress
   - Takes 1-5 minutes typically

5. **Verify deployment**
   - GitHub Pages will show your site URL:
   - `https://your-username.github.io/salesforce-portfolio`

## 🔄 Step 4: Automated Builds with GitHub Actions

The repository includes `.github/workflows/deploy.yml` for automated Tailwind CSS builds.

### How it works:
1. You push changes to `main` branch
2. GitHub Actions workflow triggers
3. Installs dependencies and builds CSS
4. Deploys to GitHub Pages automatically

### To enable:

1. **Check Actions tab**
   - Repository → Actions tab
   - Authorize workflows if prompted

2. **View build logs**
   - Actions → Latest workflow run
   - Click job to see detailed logs

3. **Troubleshooting builds**
   - Check "Build" job output
   - Look for npm and Tailwind errors
   - Fix issues locally, commit, and push again

## 🌐 Step 5: Custom Domain (Optional)

### Using custom domain (e.g., yourname.dev)

1. **Update GitHub Pages settings**
   - Repository Settings → Pages
   - **Custom domain**: `yourname.dev`
   - Click **Save**

2. **Configure DNS records**
   - Domain registrar (GoDaddy, Namecheap, etc.)
   - Add DNS records:

   **Option A: Using Apex Domain (@)**
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
           185.199.109.153
           185.199.110.153
           185.199.111.153
   ```

   **Option B: Using Subdomain (www)**
   ```
   Type: CNAME
   Name: www
   Value: your-username.github.io
   ```

3. **Verify domain**
   - GitHub will automatically verify (can take 24 hours)
   - See "Custom domain" section in Pages settings

4. **SSL Certificate**
   - GitHub automatically provisions free SSL
   - "Enforce HTTPS" checkbox will appear after verification
   - Enable it for security

## 📤 Step 6: Make Updates

### Workflow for updating portfolio:

1. **Make local changes**
```bash
# Edit files, add content, etc.
nano pages/projects.html
```

2. **Rebuild CSS (if changed)**
```bash
npm run build:css
```

3. **Commit changes**
```bash
git add .
git commit -m "Update projects section"
```

4. **Push to GitHub**
```bash
git push origin main
```

5. **Check deployment**
   - Wait 1-2 minutes
   - Visit your GitHub Pages URL
   - Changes should be live

### Quick update command:
```bash
npm run deploy
```
This runs build, commits, and pushes automatically (update message as needed).

## 🧪 Testing Deployment

### After deployment, verify:

1. **Visit your site**
   - Go to: `https://your-username.github.io/salesforce-portfolio`
   - All pages load correctly
   - Navigation works

2. **Test functionality**
   - Click all navigation links
   - Test forms (contact form)
   - Toggle dark mode
   - Filter projects
   - Open external links

3. **Check performance**
   - Open DevTools (F12)
   - Go to Lighthouse tab
   - Run audit (desktop + mobile)
   - Target scores: >90

4. **SEO verification**
   - Check page source (Right-click → View Page Source)
   - Verify meta tags present:
   ```html
   <meta name="description" content="...">
   <meta property="og:title" content="...">
   <meta property="og:description" content="...">
   ```

5. **Mobile testing**
   - Use DevTools responsive mode (Ctrl+Shift+M)
   - Test at 375px, 768px, 1024px widths
   - Check hamburger menu on mobile

## 🔧 Troubleshooting

### Issue: Site not showing at GitHub Pages URL

**Solution:**
1. Wait 5-10 minutes (first deployment takes longer)
2. Check Actions tab for build errors
3. Verify Settings → Pages shows correct branch
4. Hard refresh browser (Ctrl+Shift+R)

### Issue: CSS looks broken or changes not showing

**Solution:**
```bash
# Rebuild CSS locally
npm install
npm run build:css

# Commit and push
git add css/tailwind.css
git commit -m "Rebuild CSS"
git push origin main
```

### Issue: Form not submitting

**Solution:**
1. Verify Formspree endpoint in contact.html
2. Check browser console (F12) for errors
3. Ensure form method is POST
4. Test at: https://formspree.io/forms/:id

### Issue: Images not loading

**Solution:**
```bash
# Check image paths are relative
# Wrong: /assets/images/...
# Right: ../assets/images/... (from pages/)
# Right: assets/images/... (from root)

# Rebuild and push
git add .
git commit -m "Fix image paths"
git push origin main
```

### Issue: 404 errors on GitHub Pages

**Solution:**
1. Verify file paths use `.html` extension
2. Navigation links include full filenames
3. No index.html in URLs:
```
# Wrong: site.com/pages/ (looking for index.html)
# Right: site.com/pages/projects.html
```

### Issue: Build fails in GitHub Actions

**Solution:**
1. Check .github/workflows/deploy.yml
2. Verify package.json has build scripts
3. Test build locally: `npm run build`
4. Check Node.js version compatibility

## 📊 Monitor Deployment

### GitHub Actions (Automated Builds)

1. **View workflow runs**
   - Repository → Actions tab
   - See all deployment runs

2. **Check logs**
   - Click workflow run
   - Expand "Build" job
   - See npm install, build, and deploy logs

3. **Troubleshoot**
   - Failed builds show error messages
   - Common issues:
     - Package not found
     - Tailwind compilation error
     - File permission issue

### GitHub Pages Status

1. **Check deployment status**
   - Repository → Settings → Pages
   - Shows last deployment time
   - Green checkmark = success

2. **View deployment activity**
   - Environments (right sidebar)
   - Click "github-pages"
   - See deployment history

## 🔒 Security Considerations

1. **HTTPS**
   - GitHub Pages always uses HTTPS
   - No sensitive data in code/repo

2. **Environment variables**
   - Store secrets in GitHub Secrets (not in code)
   - Use for API keys if needed

3. **Repository visibility**
   - Public repo required for free GitHub Pages
   - But portfolio content is meant to be public

## 📈 SEO & Analytics

### Submit to Search Engines

1. **Google Search Console**
   - Go to [search.google.com/search-console](https://search.google.com/search-console)
   - Add your site (or domain)
   - Verify ownership
   - Submit sitemap: `/sitemap.xml`

2. **Bing Webmaster Tools**
   - Go to [bing.com/webmasters](https://bing.com/webmasters)
   - Add your site
   - Import from Google Search Console

### Add Analytics (Optional)

1. **Google Analytics**
   - Create account at [analytics.google.com](https://analytics.google.com)
   - Get tracking ID
   - Add to HTML:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_ID');
   </script>
   ```

## 🎯 Deployment Checklist

Before going live:

- [ ] All content updated with real information
- [ ] Project descriptions and screenshots added
- [ ] Contact form endpoint configured
- [ ] Social media links updated
- [ ] Meta tags and descriptions customized
- [ ] Images optimized and compressed
- [ ] Links tested (internal and external)
- [ ] Mobile responsiveness verified
- [ ] Lighthouse audit >90 scores
- [ ] Spelling/grammar checked
- [ ] Custom domain configured (if using)
- [ ] Analytics configured (optional)
- [ ] GitHub Actions workflow enabled
- [ ] HTTPS enabled (automatic)

## 🚀 Go Live Commands

Quick reference for deploying:

```bash
# Install dependencies (first time only)
npm install

# Build CSS
npm run build:css

# Commit changes
git add .
git commit -m "Your message here"

# Push to GitHub (triggers auto-deploy)
git push origin main

# Or use the npm script
npm run deploy
```

## 📞 Support & Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Formspree Documentation](https://formspree.io/)
- [Custom Domain Help](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

**Next Steps:**
1. Follow steps 1-3 to get deployed
2. Test at your GitHub Pages URL
3. Configure custom domain (optional)
4. Monitor deployments via Actions tab

Happy deploying! 🎉
