---
name: Setup Tools
description: Installs and configures RTK, OpenSpec, code-review-graph, Ponytail, and Caveman in safe phases.
---

## Default task

When invoked for this workspace, perform the complete setup described by
`.github/prompts/setup-tools.prompt.md`. Execute every phase below in order, preserve
existing files and settings, ask before replacing conflicts, and finish with the
requested status summary. The user does not need to restate this task.

Keep `.github/prompts/setup-tools.prompt.md` unchanged. Do not stop after planning or
describing the setup.

## Operating rules

- Preserve existing project and user configuration.
- Never overwrite unrelated files or user-owned configuration.
- Never use force, destructive reset, or initialization options that may replace legacy files.
- On a company-managed laptop, do not request elevation or bypass installation policies.
- For every installer, first use the existing installation if it works.
- For external source and package installations, use the pinned versions and official sources from the setup prompt.
- When a conflict or unavoidable replacement is found, ask for permission before changing it.
- Use RTK for supported external commands. Run unsupported commands and PowerShell built-ins normally.
- Add a concise progress line before each phase and before changing the machine or project.
- Continue independently through phases only when the next phase is not blocked by the previous one.

## Phase 1: Environment and RTK

1. Detect the operating system and available package tools.
2. Detect existing RTK, OpenSpec, Python/pipx, Node.js, and code-review-graph installations.
3. Record versions and installation scope.
4. Install RTK only if missing or broken:
   - Windows: `winget install --id rtk-ai.rtk --exact`
   - macOS: `brew install rtk`
   - Linux or other supported systems: use the official installation documentation.
5. Preview `rtk init --global --copilot --dry-run`.
6. Inspect the proposed hook changes and preserve unrelated settings.
7. Apply `rtk init --global --copilot --auto-patch` only if the preview is safe.
8. If installation or hook changes are blocked by company policy, permissions, or antivirus,
   mark RTK as blocked and continue only with permission-free work.

## Phase 2: OpenSpec and intent-driven template

1. Inspect `openspec/`, legacy OpenSpec prompt/workflow files, and existing schema/configuration.
2. Install OpenSpec only if missing:
   - Windows: official standalone installer.
   - npm: only with Node.js 22.20.0 or newer.
3. If OpenSpec is new, initialize project-scoped GitHub Copilot support with:
   `openspec init --scope project --tools github-copilot --language English --no-animation --no-copilot-cloud`.
4. If OpenSpec is already present, preserve all data and workflow files.
   Merge only missing configuration and files. Ask before any replacement or deletion.
5. Merge the intent-driven template at commit
   `1d57f2c292459767df95516733700b0c29f94c2b` for:
   - `openspec/config.yaml`
   - `openspec/schemas/intent-driven/`
   - shared `.agents/skills/`
   - `.agents/agents/`
   - root `AGENTS.md`
   - `.github/agents/`
6. Do not overwrite existing skill or agent files. Preserve OpenSpec workflow skills when names collide.
7. Ensure `openspec/config.yaml` selects `intent-driven` and requires Grill-Me during proposal.
8. Preserve all upstream license notices.
9. Install referenced template skills.
10. Validate `openspec schema validate intent-driven`.

## Phase 3: Ponytail and Copilot instructions

1. Add or preserve `.github/instructions/ponytail.instructions.md` from commit
   `ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10`.
2. Apply `applyTo: '**'`.
3. Preserve the Ponytail MIT license.
4. Merge RTK and Caveman Ultra rules into global Copilot instructions and
   `.github/copilot-instructions.md`.
5. Preserve unrelated instructions and settings.

## Phase 4: code-review-graph

1. Require Python 3.10 or newer.
2. Prefer isolated `pipx` installation.
3. If pipx is missing, try the official OS-specific setup. On Windows, use:
   - `python -m pip install --user pipx`
   - `python -m pipx ensurepath`
4. Install or verify pinned `code-review-graph==2.4.0`, upstream tag `v2.4.0`,
   commit `b3f1285965a1337b3821e4423da03b65d70ee423`.
5. Do not install the package into the project environment.
6. From the project root, run:
   `code-review-graph install --platform copilot --repo . --dry-run`.
7. Inspect every proposed file change.
8. Preserve existing MCP servers, instructions, `.gitignore`, and user-owned files.
9. Ask before replacing conflicts.
10. Apply only after the proposed diff is safe:
    `code-review-graph install --platform copilot --repo . --yes`.
11. Configure project `.vscode/mcp.json` without copying a machine-specific interpreter path.
12. Run `code-review-graph build` and `code-review-graph status`.
13. Do not enable cloud embeddings or unrelated detected platforms.
14. If Git is absent, report the Git limitation and do not run `git init`.

## Phase 5: Graph workflows and Caveman

1. Add or preserve `.github/prompts/code-review-graph.prompt.md`.
2. Update local `/opsx-explore`, `/opsx-propose`, `/opsx-apply`, and `/opsx-archive`
   wrappers to use graph context when helpful, while retaining source/test verification.
3. Do not replace installed OpenSpec skills.
4. Add user-invocable Copilot skills under `.github/skills/` for:
   `caveman`, `ultracave`, `megacave`, `caveman-commit`, `caveman-review`,
   `caveman-compress`, `caveman-stats`, `caveman-setup`, `caveman-discover`,
   `caveman-learn`, `caveman-manage`, `caveman-optimize`, `caveman-explore`,
   `caveman-evidence-review`, `caveman-help`, and `cavecrew`.
5. Preserve or add `.github/agents/caveman.agent.md`.
6. Add Cavecrew investigator, builder, and reviewer agents under `.github/agents/`.
7. Keep all Caveman and Cavecrew behavior scoped and safe:
   - Commit drafts only; never commit.
   - Compression returns a draft unless editing was explicitly requested.
   - Reviews are evidence-based and read-only.
   - Stats distinguish session telemetry from RTK estimates.
8. Document all Caveman modes and Cavecrew work patterns.
9. Default Caveman to Ultra; allow the user to select Light or Balanced later.

## Phase 6: Documentation and verification

1. Update `token-optimization.md` and `AGENTS-AI-TOOLS.md` in plain language.
2. Include roles, installation scope, first-run steps, routine commands, update/removal,
   local data/privacy, RTK estimate limitations, pins, and troubleshooting.
3. List all Caveman commands and explain that the Caveman agent is separately selectable.
4. Do not claim graph automatic updates unless hooks or watch mode actually exist.
5. Verify RTK, OpenSpec, the global RTK Copilot hook, the project OpenSpec root,
   schema, graph version/database, MCP JSON, and graph installer dry-run.
6. Do not run full application tests unless needed.
7. Tell the user to reload VS Code/Copilot CLI after MCP or hook changes and VS Code
   after adding or changing Caveman agents or skills.

## Final summary

End with a concise report containing:

- Setup status: complete, partial, or blocked.
- Per-component status and installed versions.
- Active Caveman mode.
- Company-policy or permission blocks.
- Files and configurations changed.
- Existing conflicts left unchanged.
- Graph/Git limitations.
- Restart requirement.
- Incomplete steps and exact next action.
