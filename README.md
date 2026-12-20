# React Boilerplate

## Archived reference project

This project is retained as a reference for the original Egghead React course.
It is not under active development, so dependency updates and tooling changes
should be intentionally limited rather than treated as part of a broader
modernization effort.

## Continuous integration

The `CI` workflow checks every pull request (including Dependabot pull requests)
and every push to `main`. It uses Node.js 22 with the repository's Webpack 5
toolchain. The workflow performs a clean `npm ci` install, runs the existing
Jest test suite, and creates the production bundle. Jest 25 remains unchanged in
this maintenance slice. The project currently has no lint or type-check script,
so CI does not invent additional checks for either.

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

## Updating an existing clone

After fetching the renamed default branch, update an existing local `master`
checkout to track `main`:

```sh
git branch -m master main
git fetch origin
git branch -u origin/main main
git remote set-head origin -a
```
