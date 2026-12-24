# React Boilerplate

## Archived reference project

This project is retained as a reference for the original Egghead React course.
It is not under active development. The application remains intentionally small
while its build and test tooling use a maintained, focused stack.

## Development

Use Node.js 22 and install the locked dependency graph:

```sh
npm ci
npm run dev
```

Vite serves the application at `http://localhost:9000`. The development server
provides React Fast Refresh without application-specific hot-loader code.

```sh
npm test         # run behavioral tests once
npm run test:watch
npm run build    # write a production build to dist/
npm run preview  # preview the production build
npm run check    # run tests and the production build
```

The architecture decision and migration boundaries are recorded in
[`docs/adr/0001-frontend-toolchain.md`](docs/adr/0001-frontend-toolchain.md).

## Continuous integration

The `CI` workflow checks every pull request (including Dependabot pull requests)
and every push to `main`. It uses Node.js 22, performs a clean `npm ci` install,
and runs the same `npm run check` command used locally.

Dependency updates stay reviewable at their source:

- Vite and its React plugin own the application build.
- Vitest, jsdom, and Testing Library own browser-like behavioral tests.
- React and React DOM are the only production dependencies.

The project does not add a framework, lint tool, or type-checking tool without an
application requirement for it.

The branch protection rule for `main` requires a pull request and the `Verify`
status check, requires branches to be up to date before merging, and blocks
force pushes and branch deletion. Dependabot and administrators are not exempt
from the required status check. If the rule must be recreated, use these GitHub
repository settings:

1. Target the `main` branch.
2. Require a pull request before merging.
3. Require status checks to pass, select the `Verify` check from the `CI`
   workflow, and require branches to be up to date.
4. Require conversation resolution before merging.
5. Block force pushes and branch deletion.
6. Apply the rules to administrators; do not add a merge bypass for bots.

## Compatibility

The root page retains the same app container, content, counter behavior, and
threshold warning. The production build bundles React instead of loading React
and React DOM from a third-party CDN. Vite also emits content-hashed assets
rather than the former fixed `app.bundle.js` filename; `dist/index.html` is the
stable deployment entry point.

## Updating an existing clone

After fetching the renamed default branch, update an existing local `master`
checkout to track `main`:

```sh
git branch -m master main
git fetch origin
git branch -u origin/main main
git remote set-head origin -a
```
