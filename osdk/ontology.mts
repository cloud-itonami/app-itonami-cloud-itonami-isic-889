import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCaseRecord = defineObject({
  apiName: "CaseRecord",
  displayName: "Case Record",
  pluralDisplayName: "Case Records",
  description: "A non-residential social work case tracked by the coordinator, containing contact notes and referral history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseTitle: str(),
    contactNotes: str(),
    lastContactTimestamp: ts(),
    isActive: bool(),
    referralCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralRequest = defineObject({
  apiName: "ReferralRequest",
  displayName: "Referral Request",
  pluralDisplayName: "Referral Requests",
  description: "An external service referral coordination record, tracking the handoff from coordinator to external provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetService: str(),
    referralStatus: str(),
    createdTimestamp: ts(),
    confidenceScore: dbl(),
    isSafetyFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenefitApplication = defineObject({
  apiName: "BenefitApplication",
  displayName: "Benefit Application",
  pluralDisplayName: "Benefit Applications",
  description: "A welfare or benefits-application assistance record; coordination and tracking only, never eligibility determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationType: str(),
    submissionTimestamp: ts(),
    trackingStatus: str(),
    coordinatorNotes: str(),
    isEligibilityDetermined: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A staged rollout phase (0 through 3) that gates which operations are permitted in the system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    isGateOpen: bool(),
    activatedTimestamp: ts(),
    allowedOperations: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinatorSession = defineObject({
  apiName: "CoordinatorSession",
  displayName: "Coordinator Session",
  pluralDisplayName: "Coordinator Sessions",
  description: "An authenticated session for a social work coordinator operating within the system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinatorId: str(),
    sessionStartTimestamp: ts(),
    sessionEndTimestamp: ts(),
    isAuthenticated: bool(),
    activePhase: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only ledger entry recording a governed action, ensuring traceability and compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    recordedTimestamp: ts(),
    governorVerdict: str(),
    confidenceAtDecision: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasReferral = defineLink({
  apiName: "caseHasReferral",
  one: {
    object: objCaseRecord,
    metadata: {
      apiName: "referralRequests",
      displayName: "referralRequests",
      pluralDisplayName: "referralRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralRequest,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasBenefitApplication = defineLink({
  apiName: "caseHasBenefitApplication",
  one: {
    object: objCaseRecord,
    metadata: {
      apiName: "benefitApplications",
      displayName: "benefitApplications",
      pluralDisplayName: "benefitApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenefitApplication,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionOperatesInPhase = defineLink({
  apiName: "sessionOperatesInPhase",
  one: {
    object: objCoordinatorSession,
    metadata: {
      apiName: "activePhaseViaSessionOperatesInPhase",
      displayName: "activePhaseViaSessionOperatesInPhase",
      pluralDisplayName: "activePhaseViaSessionOperatesInPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionRecordedInLedger = defineLink({
  apiName: "actionRecordedInLedger",
  one: {
    object: objCaseRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceCase",
      displayName: "sourceCase",
      pluralDisplayName: "sourceCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferralTrackedBySession = defineLink({
  apiName: "referralTrackedBySession",
  one: {
    object: objCoordinatorSession,
    metadata: {
      apiName: "referralRequests",
      displayName: "referralRequests",
      pluralDisplayName: "referralRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralRequest,
    metadata: {
      apiName: "operatingSession",
      displayName: "operatingSession",
      pluralDisplayName: "operatingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogCaseContactNote = defineCreateObjectAction({
  objectType: objCaseRecord,
  apiName: "log-case-contact-note",
  displayName: "Log Case Contact Note",
  description: "Appends a routine case-contact note to the specified case record, updating the last contact timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseTitle: reqStr(),
    contactNotes: reqStr(),
    lastContactTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleAppointment = defineCreateObjectAction({
  objectType: objCaseRecord,
  apiName: "schedule-appointment",
  displayName: "Schedule Appointment",
  description: "Creates or updates a counseling or referral appointment linked to the case, coordinating timing only.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseTitle: reqStr(),
    contactNotes: reqStr(),
    lastContactTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateReferral = defineCreateObjectAction({
  objectType: objReferralRequest,
  apiName: "coordinate-referral",
  displayName: "Coordinate Referral",
  description: "Initiates or updates an external service referral coordination record; coordination only, never actuates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetService: reqStr(),
    referralStatus: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateBenefitsApplicationAssistance = defineCreateObjectAction({
  objectType: objBenefitApplication,
  apiName: "coordinate-benefits-application-assistance",
  displayName: "Coordinate Benefits Application Assistance",
  description: "Tracks a welfare or benefits application for the case; coordination and tracking only, never eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationType: reqStr(),
    submissionTimestamp: reqTs(),
    trackingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objReferralRequest,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Marks a referral or case with a safety flag, triggering governor review and escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetService: reqStr(),
    referralStatus: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "advance-rollout-phase",
  displayName: "Advance Rollout Phase",
  description: "Transitions the system to the next staged rollout phase, gating operations accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    isGateOpen: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
