# CLAUDE.md — Trivia Whisperer

## Stack Overview

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build tool | Vite 5 |
| Language | JavaScript / JSX (no TypeScript) |
| Styling | Tailwind CSS 3 + PostCSS |
| Animation | Framer Motion 11 |
| Icons | Lucide React |
| Data | Wikipedia Search API + MediaWiki Action API |
| AI | Gemini Flash (LLM hint generation) |
| Hosting | TBD |
| Auth | None |
| Database | None |

## Ownership Matrix

| Area | Owner |
|------|-------|
| All code | Sole dev (Sean Piper) |
| Product spec | trivia_whisperer_spec.md |

## Hard Rules

> These are non-negotiable and apply every session.

1. **Verify before "done"**: Never say "done", "fixed", or "complete" without running `npm run verify` and showing the full output. Hallucinated success is not success.

2. **Atomic commits**: One fix per commit. Max 50 lines changed per bugfix commit. If larger, break it up. Clean history, easy rollback.

3. **No auth/middleware changes without approval**: Never touch authentication, Stripe, or any middleware without explicit user approval in the current session.

4. **Max 50 lines per bugfix**: If a bugfix requires more than 50 lines, flag it for decomposition before proceeding.

5. **Session start protocol**:
   - Read MEMORY.md and load relevant memory files before any action
   - Load the latest retro from docs/retros/ for continuity
   - Review open TODOs if any exist

6. **Subagent discipline**: For any file search, grep, or codebase exploration task spanning more than 3 queries, spawn an Explore or general-purpose subagent. Never burn main context window on raw file-digging. Subagent returns a summary; main window stays clean.

7. **Auto-retrospectives**: After every non-trivial session (bugfixes, architecture changes, multi-step work), write a retro to docs/retros/YYYY-MM-DD-topic.md covering: What was attempted, What worked, What didn't, What to carry forward.

8. **Multi-model consultation**: For architecture decisions, security-related changes, or database migrations, the trigger phrase `consult panel` will spawn parallel queries to Gemini + additional models. Synthesize all responses before proceeding. Activates once Gemini MCP is installed.

9. **Knowledge graph**: For large-scale codebase understanding, consult the graphify knowledge graph before reading individual files (once graphify is installed).

10. **claude-flow**: Available for swarm orchestration, SPARC methodology, and TDD workflows (once installed).

11. **Manual hook actions** (until automated hooks are configured):
    - After every file edit: run `npm run verify`
    - After each session with meaningful changes: flush context to memory files
    - Before git commit: confirm atomic commit rules are met

## Verify Command

```bash
npm run verify
```

Runs: lint + build (defined in package.json).
