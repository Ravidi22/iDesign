# START HERE

You just unpacked this handoff package into `C:/Projects/iDesign` (or wherever). This file tells you what to do first.

## If you are using Claude Code or another AI coding tool

1. Open the project folder in your tool of choice
2. Tell the tool: **"Read CLAUDE.md and the docs/ folder, then summarize what we're building before writing any code"**
3. After the summary, tell it: **"Look at BACKLOG.md and pick the highest-priority unblocked task. Plan how you'll tackle it before writing code."**
4. Review the plan, then let it proceed

The project is structured so an AI coding tool can navigate it without further explanation. Every directory has a README. Every schema has a doc. The contracts between workstreams are explicit.

## If you are a human starting the project manually

```bash
# 1. Install Node 20+ and pnpm 9+
node --version    # should be >= 20
pnpm --version    # should be >= 9

# 2. Install Python 3.11+ for the vision worker (if you'll work on it)
python --version  # should be >= 3.11

# 3. Install Docker (for local Postgres, Redis, MinIO)
docker --version

# 4. Install dependencies
pnpm install

# 5. Copy env config
cp .env.example .env.local

# 6. Start backing services
docker compose up -d

# 7. Generate TypeScript types from JSON schemas
pnpm types:generate

# 8. Validate the sample fixture against the schema (sanity check)
pnpm schemas:validate
```

At this point you have:
- A monorepo with empty `apps/web` and `apps/api`
- Postgres, Redis, MinIO running locally
- TypeScript types generated from JSON schemas
- Sample fixtures validating cleanly

## What is NOT in this package

The handoff is the planning + contracts + structure, not the code. Specifically not included:

- React app source (Agent F's work)
- NestJS app source (Agent O's work)
- Python parser source (Agent V's work)
- Geometry library source (Agent G's work)

Those are what you (or your AI coding tool) build next, against the contracts that ARE included.

## First task to ship

The smallest meaningful first PR is **G-1: Coordinate System Specification** — it unblocks everyone else. The spec mostly exists in `docs/04-floor-plan-model.md`; the task is to extract the runtime constants (origin, axis direction, units) into `packages/geometry/src/coordinate-system.ts` so they're imported, not re-stated in every file.

After that, the **Day 5 schema gate** is the goal: sign off on `schemas/floor-plan-model.schema.json` (it's already drafted; it just needs review by all four workstream owners).

## Questions to bring back to the User (CPO)

These were flagged as "User decides" in the dispatch and are still open:

- 📥 Real iPlan PDF samples (drop into `fixtures/pdfs/real/` — gitignored)
- 📥 Real catalog CSV (replaces `O-7` mock seeder when ready)

## When you're stuck

- Read `CLAUDE.md` again
- Check the relevant `docs/` file
- If the answer requires User input, stop and ask. Don't guess.

Good luck. Build well.
