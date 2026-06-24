# Torque UI Component

Standalone Vue example for the mock-only Tahoe admin UI described in
`dashboard.webdevelop.biz/docs/ui-component-example.md`.

The app keeps all records in display-ready UI models under `src/app/mock`.
ViewModels handle route loading, table search, filters, and view mode toggles.
Components receive strings and arrays and render them without currency, date, or
status formatting.

## Routes

- `/dashboard`
- `/dashboard/investors`

## Commands

```sh
pnpm install
pnpm run typecheck
pnpm run test:run
pnpm run build
pnpm run test:e2e
pnpm run dev
```
