# 3l3ven.com VitePress Deployment Checklist

## Prerequisites Verified ✅
- VitePress project created with content structure ready
- GitHub token available in data-credentials.json
- Domain 3l3ven.com verified (RDAP confirmed)

## Step-by-Step Deployment

### 1. Clone/Create Repository
```bash
# If repo exists
gh repo clone adam-erickson/3l3ven.com

# If creating new repo
gh repo create adam-erickson/3l3ven.com --public --source=. --remote=origin
```

### 2. Create VitePress Structure
```bash
mkdir -p vitepress-project
cd vitepress-project

# Initialize
npm init -y
npm install vitepress

# Create structure
mkdir -p docs/{content,.vitepress}
```

### 3. Create Configuration Files

**docs/.vitepress/config.js**
```javascript
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '3l3ven.com',
  description: 'DJ & Video Production | Eleven Entertainment',
  themeConfig: {
    nav: [...],
    sidebar: {...}
  }
})
```

**docs/package.json**
```json
{
  "name": "3l3ven-com",
  "scripts": {
    "dev": "vitepress dev docs",
    "build": "vitepress build docs",
    "preview": "vitepress preview docs"
  }
}
```

### 4. Create Content Files
- `docs/content/index.md` - Homepage
- `docs/content/booking.md` - Booking inquiry
- `docs/content/schedule.md` - Event calendar

### 5. Set Up GitHub Actions Workflow

**docs/.github/workflows/deploy.yml**
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run docs:build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./docs/.vitepress/dist
```

### 6. Configure GitHub Pages
```bash
# Set up gh-pages branch
git checkout -b gh-pages
git push origin gh-pages

# In GitHub repo settings:
# - Pages source: gh-pages branch / (root)
```

### 7. Verify Deployment
```bash
# Check site is live
curl -I https://3l3ven.com

# Verify GitHub Pages
gh repo view adam-erickson/3l3ven.com --web
```

## Status
- [ ] Repository created/pulled
- [ ] VitePress dependencies installed
- [ ] Configuration files created
- [ ] Content files created
- [ ] GitHub Actions workflow deployed
- [ ] GitHub Pages enabled
- [ ] Site live at https://3l3ven.com

## Notes
- Domain 3l3ven.com already owned (RDAT verified 2026-09-06)
- GitHub token: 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 (from vts-credentials.json)
- Replaces Cloudflare/Next.js setup currently parked

## Next Steps After Deployment
1. Verify DNS points to GitHub Pages
2. Add custom domain in GitHub repo settings: 3l3ven.com
3. Update Cloudflare to redirect from old setup
4. Share deployed URL with stakeholders