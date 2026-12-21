# Token Optimization

## Components

- RTK: filters supported external command output. CLI installed globally; the Copilot hook is user-scoped.
- OpenSpec intent-driven: stores proposal, design, specs, and tasks under `openspec/`; schemas are in `openspec/schemas/intent-driven/`. Proposal rules require Grill-Me.
- code-review-graph 2.4.0: builds a local source graph and exposes Copilot MCP tools. It indexes source structure and relationships, not proof of correctness.
- Ponytail: project instruction for the smallest complete change.
- Caveman: Ultra response style by default, with Light and Balanced alternatives. Skills are instructions under `.github/skills/`; `Caveman` and Cavecrew profiles are agents in `.github/agents/`.

## First run

Reload VS Code/Copilot after MCP, hook, skill, or agent changes.

```powershell
rtk rtk init --global --copilot --dry-run
rtk openspec schema validate intent-driven
rtk code-review-graph status
rtk code-review-graph build
rtk code-review-graph install --platform copilot --repo . --dry-run
```

## Routine

- Use `rtk` before supported external commands.
- Run `openspec` proposal/explore/apply/archive skills.
- Rebuild the graph after meaningful source changes: `code-review-graph build`.
- Source and test review remains mandatory; graph findings may be stale or incomplete.

## Install scope and privacy

RTK and pipx tools are user-scoped. OpenSpec, graph database, instructions, skills, and agents are project-scoped. Graph data is local in `.code-review-graph/`. No cloud embeddings are enabled.

## Pins and updates

- RTK: preserve existing working installation.
- OpenSpec: official npm/Windows installation.
- Intent-driven template: commit `1d57f2c292459767df95516733700b0c29f94c2b`.
- Ponytail: commit `ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10`.
- code-review-graph: PyPI `2.4.0`, tag `v2.4.0`, commit `b3f1285965a1337b3821e4423da03b65d70ee423`.

Remove with package-manager tools or remove only the corresponding project files. Preserve license notices and unrelated settings.

## Limitations

This workspace is not currently a Git repository. `detect-changes` and Git-only graph operations are unavailable; do not initialize Git without explicit approval. RTK estimates are not measured session telemetry. Session telemetry availability depends on the Copilot runtime.

## Troubleshooting

- MCP missing: reload VS Code and validate `.vscode/mcp.json`.
- OpenSpec mismatch: run `openspec schema validate intent-driven`.
- Stale graph: run `code-review-graph build`.
- RTK rewrite missing: rerun the global preview/apply commands and restart Copilot CLI.
