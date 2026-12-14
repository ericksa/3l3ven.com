# Deployment Instructions

This document provides instructions for deploying 3l3ven.com to GitHub Pages.

## Pre-Deployment Checklist

- [x] Repository structure created
- [x] VitePress configuration ready
- [x] GitHub Actions workflow configured
- [ ] GitHub repository created at: `ericksa/3l3ven.com`
- [ ] GitHub Pages enabled in repository settings

## Deployment Steps

1. **Authenticate with GitHub:**
   ```bash
   # GitHub token stored in credentials/data-credentials.json
   # Use: gog CLI or personal access token from GitHub settings
   ```

2. **Create and push to repository:**
   ```bash
   # Repository is ready at: ericksa/3l3ven.com
   # For AdamErickson access, create under that account first
   git remote add origin https://github.com/ericksa/3l3ven.com.git
   git branch -M main
   git add .
   git commit -m "Initial website structure"
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to repository Settings > Pages
   - Source: GitHub Actions
   - Custom domain: 3l3ven.com (configure DNS later)

## DNS Configuration

Point CNAME to your domain in repository settings:
- `3l3ven.com` → GitHub Pages

## Verification

After deployment, visit: https://github.com/ericksa/3l3ven.com

Then configure custom domain routing.