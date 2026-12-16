export const REPO_FULL_NAME = "cloud-itonami/app-itonami-karute" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-karute-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.karuteiryoclinical" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKarute" as const;
export const ONTOLOGY_DISPLAY_NAME = "Karute Clinical Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Karute medical-family business bots covering patient records, SOAP notes, prescriptions, billing claims, and vital signs within the Itonami clinical-practice andレセプト pipelines." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "karuteIryoClinicalToRepositoryAnchor",
    "fromObject": "PatientRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "karuteIryoClinicalToCanonicalParent",
    "fromObject": "PatientRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/karute-iryo-clinical-osdk/1" as const;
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
  "PrescriptionOrder": "entityId",
  "BillingClaim": "entityId",
  "VitalSignRecord": "entityId",
  "BotProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-soap-structure": {
    "objectType": "SoapNote",
    "primaryKey": "entityId"
  },
  "record-vital-signs": {
    "objectType": "VitalSignRecord",
    "primaryKey": "entityId"
  },
  "draft-rezept-claim": {
    "objectType": "BillingClaim",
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
