# Update keeper

Dependabot opens a pull request when a tool or library that we use has a new version. The update keeper looks at each of these pull requests.

| What it sees | What it does |
|---|---|
| Every test is green | Merges it (squash), but only the exact commit that was tested |
| A test failed | Does not merge. Opens an issue with the label `update-alert`, assigned to the owner |
| A required test did not run | Starts the tests one time. If that does not help, opens an issue |
| The branch is older than `main` | Brings one branch up to date and starts its tests |
| A person added or changed a commit | Does nothing. That person merges it |
| It has a conflict that nothing repairs, or a test hangs | Opens an issue |
| Its own tests are green, but GitHub does not count them | Reports each test that passed on this commit as a commit status. If the merge stays blocked, opens an issue |
| GitHub refuses the merge | Opens an issue |

The issue closes by itself when the pull request is merged or closed.

It runs after each test run on a Dependabot branch, and every six hours in case one was missed. When it starts tests itself, it stays until they end. It never runs code from a pull request.

GitHub starts no tests on `main` after a merge by this program. The merged code is the code that was tested: the branch must be up to date with `main` first.

## Use it in a repository

Add `.github/workflows/update-keeper.yml`. `workflows` lists the test workflows by name. `required` lists the checks that must have run. `dispatch` lists every workflow file that tests a pull request, because after a branch update only these run again; each one needs a `workflow_dispatch` trigger. List every check that they make in `required`.

```yaml
name: Update keeper
on:
  workflow_run:
    workflows: [verify, CodeQL, Windows component contracts]
    types: [completed]
    branches: ['dependabot/**']
  schedule:
    - cron: '23 */6 * * *'
  workflow_dispatch:
    inputs:
      dry_run:
        description: Only print what would happen
        type: boolean
        default: false
permissions: {}
jobs:
  keep:
    permissions:
      actions: write
      checks: read
      contents: write
      issues: write
      pull-requests: write
      statuses: write
    uses: townlight/.github/.github/workflows/update-keeper.yml@main
    with:
      required: verify, analyze, windows-contracts
      dispatch: verify.yml, codeql.yml, windows-contracts.yml
      dry_run: ${{ inputs.dry_run || false }}
```

Test: `node --test update-keeper/keeper.test.mjs`
