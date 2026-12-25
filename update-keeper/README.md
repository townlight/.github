# Update keeper

Dependabot opens a pull request when a tool or library that we use has a new version. The update keeper looks at each of these pull requests.

| What it sees | What it does |
|---|---|
| Every test is green | Merges it (squash), but only the exact commit that was tested |
| A test failed | Does not merge. Opens an issue with the label `update-alert`, assigned to the owner |
| A required test did not run | Starts the tests one time. If that does not help, opens an issue |
| The branch is older than `main` | Brings one branch up to date and starts its tests |
| A person added a commit | Does nothing. That person merges it |
| It cannot be merged for more than a day | Opens an issue |

The issue closes by itself when the pull request is merged or closed.

It runs after each test run on a Dependabot branch, and every six hours in case one was missed. It never runs code from a pull request.

## Use it in a repository

Add `.github/workflows/update-keeper.yml`. `workflows` lists the test workflows by name. `required` lists the checks that must have run. `dispatch` lists the workflow files that make those checks; each one needs a `workflow_dispatch` trigger.

```yaml
name: Update keeper
on:
  workflow_run:
    workflows: [verify, CodeQL, Windows component contracts]
    types: [completed]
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
    if: github.event_name != 'workflow_run' || startsWith(github.event.workflow_run.head_branch, 'dependabot/')
    permissions:
      actions: write
      checks: read
      contents: write
      issues: write
      pull-requests: write
    uses: townlight/.github/.github/workflows/update-keeper.yml@main
    with:
      required: verify
      dispatch: verify.yml
      dry_run: ${{ inputs.dry_run || false }}
```

Test: `node --test update-keeper/keeper.test.mjs`
