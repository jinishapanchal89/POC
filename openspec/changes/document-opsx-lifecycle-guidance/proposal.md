## Why

The setup prompt names OpenSpec workflows but does not explain that `opsx new` only scaffolds a change, while `opsx propose` generates planning artifacts. This has led to confusion about where proposals and designs appear and when implementation can start.

## What Changes

- Update the `setup-token-optimization` prompt to describe the `grill-me` → `opsx propose` → review/merge → `opsx apply` lifecycle.
- Document that change artifacts live under `openspec/changes/<change-name>/`, and that `design.md` is conditional under the configured schema.
- Clarify that `opsx new` creates a scaffold and presents the first artifact template; it does not generate the full proposal.
- Keep implementation separate from proposal generation and require the proposal to reach the repository's mainline (`master` here) before apply.

## Capabilities

### New Capabilities
- `opsx-lifecycle-guidance`: Explain the OpenSpec proposal, review, and implementation lifecycle in the setup prompt.

### Modified Capabilities
- None.

## Impact

- `.github/prompts/setup-tools.prompt.md`
- OpenSpec change artifacts under `openspec/changes/`
- No application code, APIs, or dependencies.

The existing Google/Amazon Playwright test is already present on `master` and is outside this prompt-only change.
