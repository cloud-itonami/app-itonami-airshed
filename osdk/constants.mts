export const REPO_FULL_NAME = "cloud-itonami/app-itonami-airshed" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-airshed-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airshedevidencegovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirshed" as const;
export const ONTOLOGY_DISPLAY_NAME = "Airshed Evidence & Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "An auditable ontology for tracking airshed sources, exposure, interventions, and accountable institutions within the India Clean Air System-of-Systems pilot, producing proposals for a human Airshed Co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/airshed-evidence-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AirshedRegion": "entityId",
  "EmissionSource": "entityId",
  "ExposureAssessment": "entityId",
  "InterventionProposal": "entityId",
  "CouncilDecision": "entityId",
  "AccountableInstitution": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-provenance-observation": {
    "objectType": "EmissionSource",
    "primaryKey": "entityId"
  },
  "submit-intervention-proposal": {
    "objectType": "InterventionProposal",
    "primaryKey": "entityId"
  },
  "approve-council-decision": {
    "objectType": "CouncilDecision",
    "primaryKey": "entityId"
  },
  "update-exposure-assessment": {
    "objectType": "ExposureAssessment",
    "primaryKey": "entityId"
  },
  "register-community-session": {
    "objectType": "AccountableInstitution",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
