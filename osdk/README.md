<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-airshed — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-airshed-v1`
- **Display Name**: Airshed Evidence & Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airshedCleanAirGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airshedCleanAirGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AirshedRegion` (PK: `entityId`) — A geographic airshed unit of analysis (e.g., Delhi-NCR / Indo-Gangetic Plain) that transcends political boundaries and captures both primary and secondary PM2.5 sources.
- `EmissionSource` (PK: `entityId`) — A point, line, or area source of PM2.5 or its precursors within an airshed, classified by sector and fuel type.
- `ExposureAssessment` (PK: `entityId`) — A derived scenario quantifying population-level exposure to PM2.5 concentrations within a given airshed and time window.
- `InterventionProposal` (PK: `entityId`) — A proposed source-control portfolio or alert for the Airshed Council, containing recommended interventions with expected impact estimates.
- `CouncilDecision` (PK: `entityId`) — A signed decision by the Airshed Council approving or rejecting an intervention proposal, constituting a policy commitment.
- `AccountableInstitution` (PK: `entityId`) — A government body or regulatory authority accountable for implementing or overseeing interventions within an airshed.
