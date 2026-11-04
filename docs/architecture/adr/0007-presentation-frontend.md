# ADR 0007: Isolated presentation frontend with explicit simulation

Date: 4 November 2026. Status: implemented for the user-authorized UI milestone; not acceptance of the production platform architecture. Related: #20, COR-UX-001–036, COR-WEB-004, ADR 0001 and ADR 0002.

## Context and decision

The committee presentation in five days requires a complete interactive interface before backend delivery. Main contains only documentation. Use React 19 + TypeScript with Vite in `frontend/`, keeping existing documents and the proposed modular core intact. No framework migration or existing application rewrite is involved. Vite's static output and simple hash navigation avoid a hosting rewrite rule and server dependency for rehearsal.

Keep the simulated workflow in a pure typed module (`model.ts`), shared UI primitives in `components.tsx`, page composition in `App.tsx`, and bootstrap in `main.tsx`. All state is in browser memory. Do not add persistence, fake network endpoints or hidden credentials. Production API adapters will replace fixture reads and actions with versioned authenticated contracts; server authority must revalidate every action. The browser transition model is demonstration behavior, never an authorization mechanism.

Keep the supplied brand/semantic tokens. Use locally packaged Inter/JetBrains Mono and Lucide icons. Native dialog, browser form validation and SVG chart/data disclosure avoid large UI/chart libraries. Use system-supported focus/keyboard behavior and reduced motion. No generated stock artwork is needed for this engineering product.

Plan approval precedes candidate generation; release approval follows isolated validation; live verification follows deployment; recovery does not resolve the underlying defect. All pages disclose demo behavior. The landing page describes target security capabilities without claiming they exist.

## Dependencies and tradeoffs

React/react-dom provide components and accessible native HTML composition; TypeScript checks fixture/action boundaries; Vite and its React plugin provide local development and static builds. Lucide provides a consistent icon vocabulary. Fontsource bundles required fonts. Vitest tests guarded transitions; ESLint/typescript-eslint check source. Lockfile records the exact installed tree. Direct package manifests identify MIT licenses for React and most toolchain packages, Apache-2.0 for TypeScript, ISC for Lucide, and OFL-1.1 for font packages; license files remain in installed dependencies. Confirm transitive notices before external distribution.

Alternatives: SSR adds no value to this offline presentation; a UI framework/chart framework adds dependency and design constraints; a backend mock server adds unnecessary scope. The tradeoff is one App composition module and lightweight hash routes rather than a full product router/data cache. Split feature modules as real API integration grows. No router/state/network dependency is added prematurely.

No paid services, hosting, production credentials, authentication policy changes or backend deployment choices are introduced. Dependency scanning and its actual outcome are recorded in UI-VALIDATION; lockfile reproducibility does not mean vulnerability-free forever.

## Consequences

The demo can be rehearsed independently, without external product services. A reload intentionally resets it. The production core, tenant enforcement, durable events, real evidence, provider reconciliation and complete failure-state coverage remain required under existing SRS and ADRs. This priority change does not silently close DEC-01–15 or mark the full 14-phase roadmap complete.

The initial security scan required current development-tool versions: Vitest 5.1.0, ESLint 10.x and a minimatch ^11.0.1 override. Node 22.13+ or 24+ is required. This is a tooling update before first release, not a production architecture change; build/lint/tests verify local compatibility. See the remediation record in [UI validation](../../testing/UI-VALIDATION.md).
