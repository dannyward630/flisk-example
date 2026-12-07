# Identity app

React/Vite dashboard that shows users and API health from the Identity API.

Service metadata: [service.json](./service.json).

**Configured port:** `3000`.

From this directory:

```sh
bun install
bun run typecheck
bun run build
```

`bun run typecheck` and `bun run build` currently fail on a clean checkout because `tsconfig.json` references the missing `tsconfig.node.json`. No checked-in tests.

See [CONTRIBUTING.md](../../../CONTRIBUTING.md) for full orchestration.
