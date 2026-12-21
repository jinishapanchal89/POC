# AI Tools

## Roles

- RTK: reduce external command output. It is a CLI and global Copilot hook.
- OpenSpec: intent-driven change workflow. `/openspec-explore`, `/openspec-propose`, `/openspec-apply`, and `/openspec-archive` are skills; graph-aware prompt wrappers are Local-harness helpers only.
- code-review-graph: local MCP graph for scope, relationships, impact, and candidate review findings.
- Ponytail: instruction for minimal complete implementation.
- Caveman: response mode and skill set; Ultra is active.

## Commands

```text
rtk <external-command>
openspec schema validate intent-driven
code-review-graph build
code-review-graph status
code-review-graph install --platform copilot --repo . --dry-run
```

## Caveman skills

`caveman`, `ultracave`, `megacave`, `caveman-commit`, `caveman-review`, `caveman-compress`, `caveman-stats`, `caveman-setup`, `caveman-discover`, `caveman-learn`, `caveman-manage`, `caveman-optimize`, `caveman-explore`, `caveman-evidence-review`, `caveman-help`, and `cavecrew`.

The Caveman agent appears separately in the agent picker. Cavecrew investigator, builder, and reviewer agents also appear under `.github/agents/`. Skills and agents are instructions, not extensions or executables.

## Safety

- Commit skill drafts a message; it never commits.
- Compression returns draft text unless editing is explicitly requested.
- Reviews are read-only and evidence-based.
- Graph data supplements source review and may be stale.
- No Git repository currently exists, so graph change detection is unavailable and Git must not be initialized without approval.

## Updates and removal

Update tools with their official package managers. Remove only matching project or user files. Preserve `.gitignore`, MCP servers, license notices, OpenSpec workflow skills, and unrelated instructions.

## Privacy and telemetry

RTK rewrites command output locally. Graph and OpenSpec project data remain local unless tooling is separately configured. RTK estimates are not session telemetry.
