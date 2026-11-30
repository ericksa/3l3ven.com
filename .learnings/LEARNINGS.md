# Learnings

## LRN-20261126-001: GitHub Pages Deployment for VitePress Sites

**Timestamp**: 2026-11-26  
**Category**: deployment  
**Priority**: high  
**Status**: learned  

**Observation**:
When deploying a VitePress site to GitHub Pages, the `main` branch must have the correct configuration for GitHub Pages to serve the VitePress output rather than a Jekyll-processed version. The live site at https://3l3ven.com was showing "GitHub Deployment Configuration" because GitHub Pages was applying Jekyll processing instead of serving the VitePress build output.

**Root Cause**:
- GitHub Pages was configured to use the `main` branch
- Jekyll v3.10.0 was generating the page content
- The Jekyll theme/source producing "GitHub Deployment Configuration" was not in the repository
- The VitePress content (docs/, package.json, vite.config.ts) was correct but not being served

**Solution Pattern**:
For future VitePress deployments to GitHub Pages:
1. Ensure `docs/.vitepress/dist/` exists after `npm run build`
2. Push the `gh-pages` branch with the built output
3. Or: Configure GitHub Pages source to "GitHub Actions" workflow
4. Or: Add `_config.yml` at repo root to disable Jekyll theme processing

**Evidence**:
- Repository: https://github.com/ericksa/3l3ven.com
- Branches updated: master, gh-pages, main
- Content files: index.md, README.md, docs/, _config.yml
- Skill: `website-review` provides analysis and deployment recommendations

**Maintenance**:
- Log this error in `.learnings/ERRORS.md` ✅
- Skill: `self-improving-agent` ✅
- Promote to `TOOLS.md` if broadly applicable: ⬜ (pending review)