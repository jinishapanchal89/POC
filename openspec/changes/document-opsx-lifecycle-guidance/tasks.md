## 1. Updating the setup prompt

- [ ] 1.1 Update `.github/prompts/setup-tools.prompt.md` to explain the `grill-me` → `opsx propose` → review and merge → `opsx apply` lifecycle.
- [ ] 1.2 Clarify artifact locations, conditional `design.md`, and that `opsx new` scaffolds only while `opsx propose` generates planning artifacts.

## 2. Validation

- [ ] 2.1 Verify the prompt preserves existing setup instructions and does not imply automatic commits, merges, or implementation during proposal generation.
- [ ] 2.2 Run `openspec validate document-opsx-lifecycle-guidance --type change --strict`.
