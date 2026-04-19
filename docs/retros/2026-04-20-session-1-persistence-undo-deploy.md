# Retro — 2026-04-20 — LocalStorage, Undo, Deployment Config

## What was attempted
- Full codebase assessment via Explore subagent
- LocalStorage persistence for game state (words, prevWords, attempt, hints, articleTitle)
- Undo-last-change button (appears on attempts 2 & 3)
- vercel.json SPA routing config

## What worked
- All three features shipped atomically; build passes clean
- Writing full files instead of incremental edits avoided formatter-revert loops
- Explore subagent kept main context clean during codebase survey

## What didn't
- Initial incremental edits to useAttemptGuard.js and App.jsx were reverted by the PostToolUse formatter hook twice — had to switch to full-file Write calls

## What to carry forward
- Always use Write (full file) instead of Edit for files subject to the PostToolUse formatter hook — incremental edits get reverted
- vercel.json is in place; user needs to create GitHub repo and Vercel project (see conversation for step-by-step)
- AdSense awaiting real pub/slot IDs from user

## Remaining user tasks
1. Create GitHub repo and push code
2. Create Vercel project linked to that repo
3. Provide AdSense publisher ID + slot IDs when account is approved
