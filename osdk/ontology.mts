import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-airshed under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAirshedRegion = defineObject({
  apiName: "AirshedRegion",
  displayName: "Airshed Region",
  pluralDisplayName: "Airshed Regions",
  description: "A geographic airshed unit of analysis (e.g., Delhi-NCR / Indo-Gangetic Plain) that may span multiple state borders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    regionName: str(),
    areaKm2: dbl(),
    populationExposure: int(),
    lastAssessment: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionSource = defineObject({
  apiName: "EmissionSource",
  displayName: "Emission Source",
  pluralDisplayName: "Emission Sources",
  description: "A primary or secondary source of PM2.5 and its precursors within an airshed, with provenance-labelled observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCode: str(),
    sourceCategory: str(),
    isPrimary: bool(),
    emissionRateTpy: dbl(),
    provenanceLabel: str(),
    lastObserved: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExposureAssessment = defineObject({
  apiName: "ExposureAssessment",
  displayName: "Exposure Assessment",
  pluralDisplayName: "Exposure Assessments",
  description: "A derived scenario or measurement capturing population-level PM2.5 exposure within an airshed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    pm25AnnualMean: dbl(),
    exposureLevel: str(),
    isDerivedScenario: bool(),
    assessmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInterventionProposal = defineObject({
  apiName: "InterventionProposal",
  displayName: "Intervention Proposal",
  pluralDisplayName: "Intervention Proposals",
  description: "A proposed source-control portfolio or alert for consideration by the Airshed Council; never auto-executed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    proposalType: str(),
    targetSources: int(),
    estimatedImpact: dbl(),
    requiresCouncilDecision: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilDecision = defineObject({
  apiName: "CouncilDecision",
  displayName: "Council Decision",
  pluralDisplayName: "Council Decisions",
  description: "A signed meeting decision by the Airshed Council governing policy commitments or publications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionStatus: str(),
    isSigned: bool(),
    meetingDate: ts(),
    relatedProposalIds: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccountableInstitution = defineObject({
  apiName: "AccountableInstitution",
  displayName: "Accountable Institution",
  pluralDisplayName: "Accountable Institutions",
  description: "An institution accountable for air quality governance within an airshed, tracked for transition support and engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionCode: str(),
    institutionName: str(),
    jurisdictionLevel: str(),
    engagementStatus: str(),
    lastCommunitySession: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAirshedContainsSource = defineLink({
  apiName: "airshedContainsSource",
  one: {
    object: objAirshedRegion,
    metadata: {
      apiName: "emissionSources",
      displayName: "emissionSources",
      pluralDisplayName: "emissionSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionSource,
    metadata: {
      apiName: "airshedRegion",
      displayName: "airshedRegion",
      pluralDisplayName: "airshedRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceContributesToExposure = defineLink({
  apiName: "sourceContributesToExposure",
  one: {
    object: objEmissionSource,
    metadata: {
      apiName: "exposureAssessments",
      displayName: "exposureAssessments",
      pluralDisplayName: "exposureAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExposureAssessment,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalTargetsSources = defineLink({
  apiName: "proposalTargetsSources",
  one: {
    object: objInterventionProposal,
    metadata: {
      apiName: "targetedSources",
      displayName: "targetedSources",
      pluralDisplayName: "targetedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionSource,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionGovernsProposal = defineLink({
  apiName: "decisionGovernsProposal",
  one: {
    object: objCouncilDecision,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInterventionProposal,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstitutionAccountableForRegion = defineLink({
  apiName: "institutionAccountableForRegion",
  one: {
    object: objAccountableInstitution,
    metadata: {
      apiName: "accountableRegions",
      displayName: "accountableRegions",
      pluralDisplayName: "accountableRegions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirshedRegion,
    metadata: {
      apiName: "institution",
      displayName: "institution",
      pluralDisplayName: "institution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordProvenanceObservation = defineCreateObjectAction({
  objectType: objEmissionSource,
  apiName: "record-provenance-observation",
  displayName: "Record Provenance Observation",
  description: "Attach a provenance-labelled observation to an emission source, updating the lastObserved timestamp and emission rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCode: reqStr(),
    sourceCategory: reqStr(),
    isPrimary: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitInterventionProposal = defineCreateObjectAction({
  objectType: objInterventionProposal,
  apiName: "submit-intervention-proposal",
  displayName: "Submit Intervention Proposal",
  description: "Create a new source-control portfolio or alert proposal for Airshed Council review, flagging whether a signed decision is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    proposalType: reqStr(),
    targetSources: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCouncilDecision = defineCreateObjectAction({
  objectType: objCouncilDecision,
  apiName: "approve-council-decision",
  displayName: "Approve Council Decision",
  description: "Mark a council decision as approved and signed, enabling associated policy commitments or publications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionStatus: reqStr(),
    isSigned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateExposureAssessment = defineCreateObjectAction({
  objectType: objExposureAssessment,
  apiName: "update-exposure-assessment",
  displayName: "Update Exposure Assessment",
  description: "Revise a derived exposure scenario or record a new measurement, updating PM2.5 values and exposure level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    pm25AnnualMean: reqDbl(),
    exposureLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCommunitySession = defineCreateObjectAction({
  objectType: objAccountableInstitution,
  apiName: "register-community-session",
  displayName: "Register Community Session",
  description: "Log a community engagement session against an accountable institution, updating engagement status and session timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    institutionCode: reqStr(),
    institutionName: reqStr(),
    jurisdictionLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
