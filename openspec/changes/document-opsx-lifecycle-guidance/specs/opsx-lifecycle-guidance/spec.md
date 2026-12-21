## ADDED Requirements

### Requirement: Setup prompt explains the OpenSpec lifecycle
The `setup-token-optimization` prompt SHALL describe how proposal artifacts are created, where they are stored, and when implementation may begin.

#### Scenario: Starting a new change
- **WHEN** a developer uses the setup prompt to start a new change
- **THEN** the prompt directs them to use `grill-me` before `opsx propose`
- **AND** explains that proposal artifacts are stored under `openspec/changes/<change-name>/`
- **AND** distinguishes `opsx new` as scaffold-only from `opsx propose` as generating the planning artifacts

#### Scenario: Applying an approved proposal
- **WHEN** a developer asks to implement a proposed change
- **THEN** the prompt directs them to `opsx apply` as a separate step
- **AND** requires the proposal to be committed and merged to the repository's mainline before implementation
- **AND** does not imply that proposal generation automatically starts implementation
