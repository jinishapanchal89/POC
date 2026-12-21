## Context

The project setup prompt is `.github/prompts/setup-tools.prompt.md`, with the prompt name `setup-token-optimization`. It already requires Grill-Me during proposal and mentions updating local OpenSpec wrappers, but it does not explain the distinction between `opsx new` and `opsx propose`, where artifacts are written, or the boundary before apply. The configured `intent-driven` schema makes `design.md` conditional; this flow has caused ambiguity that benefits from being made explicit.

## Goals / Non-Goals

**Goals:**
- Make the proposal and apply sequence understandable to a developer using the setup prompt.
- Explain the artifact directory and the different outcomes of `opsx new` and `opsx propose`.
- Preserve the review and mainline merge gate before apply.

**Non-Goals:**
- Change OpenSpec CLI behavior, project workflow skills, or existing `opsx` wrapper prompts.
- Reimplement the existing Google/Amazon Playwright test.
- Commit, merge, or apply changes automatically.

## Decisions

- Extend the existing OpenSpec guidance in step 13 of `setup-tools.prompt.md`, rather than adding a second setup prompt. This keeps workflow operation guidance next to the instructions to add or preserve the wrappers.
- State the sequence as `grill-me` → `opsx propose` → review and merge to the repository mainline → `opsx apply`. Explain `opsx new` as scaffold-and-template only, and mention `opsx continue` for artifact-by-artifact authoring.
- Document `openspec/changes/<change-name>/` as the artifact location and note that `design.md` is conditional under the configured schema.
- Keep commits and merges user-controlled; the prompt must not claim that proposal generation performs them.

## Risks / Trade-offs

- [Risk] Users may still expect every change to have a design document -> State that design is conditional under the configured schema.
- [Risk] The default branch name may differ in another repository -> Refer to the repository's mainline and identify `master` as this repository's current mainline.

## Migration Plan

Update the existing prompt text in place. No data migration or rollback procedure is required; revert the prompt edit if it causes confusion.

## Open Questions

None.
