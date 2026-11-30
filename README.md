# CARPON AIMUN STUDIO

Personal AI-assisted video production studio for CARPON AIMUN.

## Project documentation

- [Project Blueprint](docs/PROJECT_BLUEPRINT.md)
- [Production Workflow](docs/PRODUCTION_WORKFLOW.md)
- [AI Orchestrator Architecture V1](docs/AI_ORCHESTRATOR_ARCHITECTURE_V1.md)
- [Orchestrator Data Contracts V1](docs/ORCHESTRATOR_DATA_CONTRACTS_V1.md)
- [Technology Decision ADR-001](docs/TECHNOLOGY_DECISION_ADR_001.md)
- [Custom Skills Library](skills/custom/README.md)
- [Character System V1](docs/character-bible/CHARACTER_SYSTEM_V1.md)

## Current implementation status

The six initial custom skills, orchestration architecture, data contracts, and a draft SQL schema are documented. The Floot app is still a UI scaffold. No database, storage resource, AI provider, media generator, or render worker has been provisioned or connected.

The recommended MVP backend is Floot-managed PostgreSQL, pending creator confirmation of the provisioning and hosting-cost implications. Large video storage and long-running rendering remain separate architecture decisions.
