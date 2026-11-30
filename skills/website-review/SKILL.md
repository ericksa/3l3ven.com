---
name: website-review
description: "Analyzes live websites for SEO, UX, performance, and accessibility while separating business insights from technical recommendations. Use when reviewing websites for 11.com or other business sites."
version: "1.0.0"
metadata:
  author: eleven
  created: 2026-11-26
---

# Website Review Skill

A multi-agent skill for comprehensive website analysis that separates business insights from technical recommendations.

## Quick Reference

| Situation | Action |
|-----------|--------|
| Need full site audit | `./scripts/analyze.sh <url>` |
| SEO only | `checkseo <url>` |
| Performance only | `checkperf <url>` |
| Generate report | `./scripts/generate-report.sh <analysis-output>` |

## Overview

This skill runs multiple automated analysis tools and consolidates results into:
1. **Business Insights** - Brand messaging, value proposition, conversion elements
2. **Technical Findings** - SEO, performance, accessibility issues
3. **Actionable Recommendations** - Prioritized fixes with ownership

## Background

Originally designed for 11 Entertainment's 3l3ven.com site, this skill can be reused by other agents to review different business websites. It maintains clear separation between:
- Business-level recommendations (copy, pricing, positioning)
- Technical fixes (HTML/CSS/JS, performance, SEO)

## Solution

### Step 1: Run Analysis

```bash
cd skills/website-review
./scripts/analyze.sh https://example.com
```

This generates `analysis.json` with:
- SEO score and issues
- Performance metrics
- Accessibility findings
- Business content analysis

### Step 2: Generate Human-Readable Report

```bash
./scripts/generate-report.py analysis.json > report.md
```

### Step 3: Review and Act

Read the generated report and prioritize actions based on:
- Impact (high/medium/low)
- Effort (1hr, 2hr, 1day, 2days)
- Owner (business/tech)

## Analysis Components

### SEO Analysis
- Meta tags (title, description)
- Heading structure (H1, H2, H3)
- Image alt text
- Internal linking
- Schema markup

### Performance Analysis
- Page load time
- First Contentful Paint
- Largest Contentful Paint
- Cumulative Layout Shift
- Total blocking time

### Accessibility Analysis
- Color contrast ratios
- Keyboard navigation
- ARIA labels
- Form labels
- Alternative text

### Business Content Analysis
- Value proposition clarity
- Call-to-action visibility
- Pricing transparency
- Contact information accessibility
- Brand consistency

## Common Patterns

### Pattern: Missing Meta Description
- **Problem**: Page has no `<meta name="description">`
- **Fix**: Add 150-160 character description
- **Owner**: Content team
- **Effort**: 15 min/page

### Pattern: Poor Heading Structure
- **Problem**: Multiple H1 tags or skipped heading levels
- **Fix**: Single H1 per page, sequential H2/H3 progression
- **Owner**: Content/editor
- **Effort**: 30 min/page

### Pattern: Slow Page Load
- **Problem**: LCP > 2.5s
- **Fix**: Optimize images, lazy load, reduce JS
- **Owner**: Dev team
- **Effort**: 2-4 hours

## Gotchas

- SEO tools may report false positives - always verify manually
- Performance scores vary by location - use multiple tools
- Business recommendations need stakeholder input before implementation
- Don't change technical settings (SSL, DNS) without proper authorization

## Related

- [[skills/self-improving-agent|Self-Improvement Skill]]
- [[memory/MEMORY|Business Memory]]

## Source

- **Created**: 2026-11-26
- **Purpose**: Website review for 11 Entertainment / 3l3ven.com
- **Pattern-Key**: website.review-analysis