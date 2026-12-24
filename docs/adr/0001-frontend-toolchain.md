# ADR 0001: Use Vite and Vitest for the frontend toolchain

- Status: Accepted
- Date: 2026-12-23

## Context

The reference application previously combined Webpack, Babel, Jest, React Hot
Loader, Babel polyfills, and Webpack-specific configuration. That split made a
small dependency update span build transpilation, runtime compatibility, hot
reload, test transforms, and browser emulation.

The migration must preserve the root page, its counter interactions, lazy-loaded
warning, and static deployment model. It must also remain practical for an
archived repository that receives occasional maintenance rather than active
product development.

## Decision

Use Vite as the development and production build tool, and Vitest with jsdom and
Testing Library for behavioral tests. Keep React and React DOM as the only
production dependencies.

The migration uses React 19's supported root API and includes React in the
production bundle. The application no longer relies on unpinned React 16 CDN
scripts. Vite's standard `index.html` remains the deployment entry point.

The toolchain boundaries are:

1. Vite and `@vitejs/plugin-react` provide JSX, Fast Refresh, development serving,
   and production builds.
2. Vitest reuses the Vite transform pipeline, while jsdom and Testing Library
   provide the browser-like test environment.
3. CI installs from `package-lock.json` and runs the same test-and-build check as
   local development.

## Alternatives considered

### Continue with Webpack, Babel, and Jest

Upgrading each existing dependency would minimize configuration changes, but it
would retain three overlapping transform and configuration systems. React Hot
Loader would also remain separate from the main React toolchain. Routine
updates would continue to have a wider blast radius.

### Use Next.js

Next.js supplies routing, rendering, server conventions, and broader deployment
requirements that this static single-page reference does not need. Its
additional framework surface conflicts with the goal of minimizing dependencies
and maintaining an easy-to-audit archive.

### Build without a framework

Removing React would reduce the application dependency graph further, but it
would discard the project's educational purpose and change its implementation
contract. It is not necessary to solve the tooling problem.

## Migration path

1. Establish the user-visible interaction tests.
2. Replace the Webpack/Babel/Jest tooling boundary as one coherent migration.
3. Validate deterministic installation, behavioral tests, and production output
   in CI.
4. Evaluate future React, Vite, or Vitest updates independently with `npm run
   check`, rather than combining unrelated upgrades.

## Consequences

- `dist/index.html` is the stable production entry point, but asset filenames are
  content-hashed instead of the old fixed `app.bundle.js`.
- Build-time React dependencies are no longer externalized to a third-party CDN.
- Node.js 22 remains the supported runtime, with deterministic installs through
  `package-lock.json`.
- No router, state library, framework runtime, linter, or type checker is added
  until the application has a concrete need for one.
