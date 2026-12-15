export const REPO_FULL_NAME = "cloud-itonami/app-itonami-karute" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-karute-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.karuteclinicalontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKarute" as const;
export const ONTOLOGY_DISPLAY_NAME = "Karute Clinical Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Karute medical-family app covering patient records, SOAP notes, prescriptions, vitals, and billing claims across the Itonami clinical-practice and rezept bot profiles." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/karute-clinical-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatientRecord": "entityId",
  "SoapNote": "entityId",
  "VitalSignRecord": "entityId",
  "PrescriptionOrder": "entityId",
  "BillingClaim": "entityId",
  "BotProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-soap-structure": {
    "objectType": "SoapNote",
    "primaryKey": "entityId"
  },
  "draft-rezept-claim": {
    "objectType": "BillingClaim",
    "primaryKey": "entityId"
  },
  "record-vital-signs": {
    "objectType": "VitalSignRecord",
    "primaryKey": "entityId"
  },
  "issue-prescription": {
    "objectType": "PrescriptionOrder",
    "primaryKey": "entityId"
  },
  "query-bot-status": {
    "objectType": "BotProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
