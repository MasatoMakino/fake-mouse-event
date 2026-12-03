# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

A fake mouse/pointer event generator library for jsdom environments. Creates synthetic `MouseEvent` and `PointerEvent` instances with proper `x`/`y` coordinate properties that jsdom's native events lack.

Published as `@masatomakino/fake-mouse-event` on npm.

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

## Architecture

```text
src/
├── index.ts              # Barrel export
├── FakeMouseEvent.ts     # Core class (extends UIEvent, implements MouseEvent properties)
├── FakeMouseEventInit.ts # Init options interface (extends UIEventInit)
├── FakePointerEvent.ts   # Extends FakeMouseEvent with pointer-specific properties
├── FakePointerEventInit.ts
└── Generator.ts          # Factory functions: getMouseEvent(), getPointerEvent()
```

**Inheritance chain:** `UIEvent` → `FakeMouseEvent` → `FakePointerEvent`

The classes extend `UIEvent` (not `MouseEvent`) because jsdom's `MouseEvent` constructor doesn't properly set coordinate properties. Each class has a protected `init()` method that assigns properties from the init dictionary.

`Generator.ts` provides factory functions (`getMouseEvent`, `getPointerEvent`) with default option initializers that set all coordinates to 0.

## CI

- Tested on Node 22.x, 24.x, and 26.x
- Local development uses DevContainer for pnpm isolation (supply chain protection)
- The pre-commit hook runs `biome check --write` on the staged files via DevContainer. CI runs the tests and the lint on each PR
- NPM publishing uses Trusted Publisher (OIDC), triggered by GitHub Release
