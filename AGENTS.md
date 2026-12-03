# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

All package manager commands run inside DevContainer for supply chain protection. Each worktree has its own DevContainer. In a new worktree, run `devcontainer up --workspace-folder .` once before the other commands:

```bash
devcontainer exec --workspace-folder . pnpm run build          # TypeScript compilation (src/ → bin/)
devcontainer exec --workspace-folder . pnpm test               # Run tests with Vitest (jsdom environment)
devcontainer exec --workspace-folder . pnpm run coverage       # Run tests with Istanbul coverage
devcontainer exec --workspace-folder . pnpm exec biome ci .    # Lint + format check (CI mode)
devcontainer exec --workspace-folder . pnpm exec biome format --write .  # Auto-format files
devcontainer exec --workspace-folder . pnpm exec biome check --write .   # Auto-fix lint issues
```

Run a single test file:
```bash
devcontainer exec --workspace-folder . pnpm exec vitest --run __test__/FakeMouseEvent.spec.ts
```
