export const REPO_FULL_NAME = "cloud-itonami/app-itonami-airshed" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-airshed-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airshedcleanairgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirshed" as const;
export const ONTOLOGY_DISPLAY_NAME = "Airshed Evidence & Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "An auditable ontology for tracking airshed emission sources, exposure assessments, intervention proposals, and council decisions within the India Clean Air System-of-Systems pilot." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "airshedCleanAirGovernanceToRepositoryAnchor",
    "fromObject": "AirshedRegion",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "airshedCleanAirGovernanceToCanonicalParent",
    "fromObject": "AirshedRegion",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/airshed-clean-air-governance-osdk/1" as const;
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
  "register-emission-source": {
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
  "record-provenance-observation": {
    "objectType": "EmissionSource",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
