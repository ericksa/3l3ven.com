# eleven research workspace (Phase 1 Foundation - Method #1, re-architected)

Domain-scoped research for the `@eleven` agent. Per AGENTS.md siloing rules:
- This is the ONLY place domain research datasets live for `@eleven`.
- `@hub` (workspace-main) is a pure router/synthesizer and holds ZERO domain datasets.
- Research records use the shared `research-foundation` skill (scoring, citation, QC, PII gate).
- Registry DB: `research_sources.sqlite` (created on first ingest from the shared skill schema).
- Never place SOUL.md here (subdirectory SOUL.md anti-pattern). Skills provide progressive disclosure.
- `@defense` is strictly isolated; no research workflows wire to workspace-defense.

Rejected methods (never ingested here): #16, #26, #27, #28, #30, #107-109, #116-118.
