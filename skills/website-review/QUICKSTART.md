# Website Review Skill - Quick Start

## For Adam

Run this to analyze any website:

```bash
cd ~/.openclaw/workspace-eleven/skills/website-review/scripts
./analyze.sh https://your-site.com
python3 generate-report.py https://your-site.com
```

Or just run:
```bash
python3 generate-report.py https://your-site.com
```

## Output

- `analysis_output/` - Raw analysis data
- `REPORT.md` - Human-readable report
- `QUICKSTART.md` - This file

## Quick Reference for 3l3ven.com

**Current Status**: ❌ Site shows Jekyll placeholder, not business content

**Immediate Fix Required**:
1. GitHub Repo: `ericksa/3l3ven.com`
2. Trigger deployment: `gh workflow run deploy.yml --repo ericksa/3l3ven.com`
3. OR use GitHub UI: Actions → deploy.yml → Run workflow

**After Deployment**: The site will show proper DJ business content with:
- Pricing packages
- Service descriptions
- Contact information
- Event portfolio

## Key Business Requirements (from GOALS.md)

| Goal | Website Requirement |
|------|---------------------|
| E2: 5-10 bookings/month | Clear pricing, easy booking flow |
| E3: Video production | Portfolio section with work samples |
| E6: Website updates | Content management process established |

---

*Created 2026-11-26 - skills/website-review/SKILL.md*