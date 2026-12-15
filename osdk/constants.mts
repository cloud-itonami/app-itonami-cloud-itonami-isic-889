export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-889" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-889-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nonresidentialsocialworkcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic889" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 889 Social Work Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for non-residential community social work activities (ISIC Rev.4 class 889), governing case records, referrals, benefit applications, and staged rollout phases." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/non-residential-social-work-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseRecord": "entityId",
  "ReferralRequest": "entityId",
  "BenefitApplication": "entityId",
  "RolloutPhase": "entityId",
  "CoordinatorSession": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-case-contact-note": {
    "objectType": "CaseRecord",
    "primaryKey": "entityId"
  },
  "schedule-appointment": {
    "objectType": "CaseRecord",
    "primaryKey": "entityId"
  },
  "coordinate-referral": {
    "objectType": "ReferralRequest",
    "primaryKey": "entityId"
  },
  "coordinate-benefits-application-assistance": {
    "objectType": "BenefitApplication",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "ReferralRequest",
    "primaryKey": "entityId"
  },
  "advance-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
