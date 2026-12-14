# Eleven Workspace Index

> Rebuilt: 2026-12-04 16:52 EST by Agent eleven (workspace audit)
> Rules applied: zero loose root files · newest-wins deduplication · cross-agent relabeling

## Root (core agent files only)
| File | Purpose |
|---|---|
| AGENTS.md | Safety capsule & execution rules |
| SOUL.md | Persona & values |
| USER.md | Operator profile (Adam Erickson) |
| IDENTITY.md | Agent identity (eleven) |
| MEMORY.md | Durable facts (<=60 lines) |
| GOALS.md | Strategic goals (on-demand) |
| DREAMS.md | Dream diary (OpenClaw dreaming) |

## Directories
| Path | Contents |
|---|---|
| 3l3ven.com/ | Live project: venues, project plan, execution summary, assets |
| 3l3ven.com-deploy/ | Deployment repo (VitePress, GitHub Pages, wrangler config) |
| archive/ | Older/conflicting duplicates (newest-wins) |
| deploy/ | Deployment checklists & instructions |
| scripts/ | Shell utilities (deploy.sh, 11→eleven relabel scripts) |
| src/ | Source code (index.js, wrangler.toml) |
| media/ | Media assets |
| memory/ | Session logs, business ops (gigs, invoices, leads, venues, tasks) |
| outbox/ | Handoffs to other agents (hub-routed) |
| research/ | Research notes |
| skills/ | Skills |
| .learnings/ | ERRORS.md, FEATURE_REQUESTS.md, LEARNINGS.md |
| .openclaw/ | Sandbox skills, tmp |

## Deduplication (newest kept, older archived)
- DEPLOY-CHECKLIST-3L3VEN.md (Nov 23, comprehensive) kept → DEPLOY-CHECKLIST-3l3ven.com.md (Nov 23, stub) archived
- 3l3ven.com-deploy/README.md (Nov 26, full) kept → README.md (Nov 23, minimal) archived
- index.md (website content) → archived under website project; replaced by this workspace index

## Cross-agent relabeling (per routing rules)
- outbox/2026-11-24_3l33ven_com_social_handoff.md: @pa → @home (route: home agent via hub)
- 3l3ven.com/3l3ven.com_PROJECT_PLAN.md: Agent 11 → Agent eleven (self-owned)
- memory/inbox_zero_plan.md: Agent 11 → Agent eleven (self-owned)
- memory/2026-10-09.md: Agent 11 → Agent eleven (self-owned)
- outbox/DEPLOYMENT_STATUS.md: SAM.gov/data pipeline artifact → data agent domain (route: data agent via hub)

## Status
- Root clean: zero loose files (all files in subfolders; root holds only core agent files)
- Index rebuilt: this file
