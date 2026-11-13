# CORAL presentation frontend

A frontend-only, interactive CORAL demonstration. All product data and operations are simulated. No backend, AI calls, telemetry collection, repository access, real authentication or deployment is implemented.

## Run locally

Use Node.js 22.13+ or Node 24+ (verified with Node 24.21.0 and npm 11.19.0).

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Start at `/#home` for the public story or `/#dashboard` for the application. No environment variables or credentials are required. Keep the terminal running while presenting.

## Verify and rehearse the production build

```sh
npm run build
npm run lint
npm test
npm exec vite preview -- --host 127.0.0.1 --port 5173
```

The build is in `dist/`. Serve it over HTTP; opening `index.html` directly as a file is unsupported. Stop the local server with Ctrl+C after rehearsal. No hosting or production deployment is configured.

## Structure

- `src/App.tsx`: application routes, page composition and local interaction state.
- `src/model.ts`: typed fixture records and guarded simulation transitions; replace through authenticated API adapters later.
- `src/components.tsx`: common panels, metrics, badges, accessible dialogs and operational chart.
- `src/style.css`: brand tokens, component styling and responsive breakpoints.
- `src/model.test.ts`: approval sequencing, verification, recovery and filter tests.
- `src/main.tsx`: React bootstrap, separate from hot-reloaded application code.

State lives in memory. Reload to reset everything; Reset demo restores the repair scenario and sample projects. Use fictional values only. The demo is not a security control, authoritative audit log, real patch generator or real test runner.

See [presentation guide](../docs/planning/UI-MILESTONE.md), [verification](../docs/testing/UI-VALIDATION.md), [UI traceability](../docs/requirements/UI-TRACEABILITY.md) and [architecture decision](../docs/architecture/adr/0007-presentation-frontend.md).
