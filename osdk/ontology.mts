import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPatientRecord = defineObject({
  apiName: "PatientRecord",
  displayName: "Patient Record",
  pluralDisplayName: "Patient Records",
  description: "A patient's longitudinal clinical identity and demographic profile used across電子カルテ andレセプト workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    familyName: str(),
    givenName: str(),
    dateOfBirth: ts(),
    sexAtBirth: str(),
    insuranceCategory: str(),
    phiGuardActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoapNote = defineObject({
  apiName: "SoapNote",
  displayName: "SOAP Note",
  pluralDisplayName: "SOAP Notes",
  description: "A structured SOAP-format clinical note (主訴, 現病歴, 既往歴, 生活歴, 家族歴, 身体所見, 検査所見, 診断, 処置計画) authored or validated by the clinical-practice bot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chiefComplaint: str(),
    presentIllnessHistory: str(),
    pastHistory: str(),
    socialHistory: str(),
    familyHistory: str(),
    physicalExamFindings: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrescriptionOrder = defineObject({
  apiName: "PrescriptionOrder",
  displayName: "Prescription Order",
  pluralDisplayName: "Prescription Orders",
  description: "A prescription (rezept) issued by the clinical-practice bot, containing drug items, dosage, and dispensing instructions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drugCode: str(),
    drugName: str(),
    dosageQuantity: int(),
    dailyDose: dbl(),
    durationDays: int(),
    dispensingInstructions: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillingClaim = defineObject({
  apiName: "BillingClaim",
  displayName: "Billing Claim",
  pluralDisplayName: "Billing Claims",
  description: "Aレセプト (medical fee claim) drafted by theレセプト bot, containing point calculations, drug fees, and copay arithmetic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimPeriodStart: ts(),
    claimPeriodEnd: ts(),
    totalPoints: int(),
    drugFeeAmount: dbl(),
    copayAmount: dbl(),
    highCostCapAmount: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVitalSignRecord = defineObject({
  apiName: "VitalSignRecord",
  displayName: "Vital Sign Record",
  pluralDisplayName: "Vital Sign Records",
  description: "A set of vital signs (体温, 脈拍, 血圧, 呼吸数, 体重) recorded during a clinical encounter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyTemperature: dbl(),
    pulseRate: int(),
    systolicBloodPressure: int(),
    diastolicBloodPressure: int(),
    respiratoryRate: int(),
    bodyWeight: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "Bot Profile",
  pluralDisplayName: "Bot Profiles",
  description: "A registered business-bot profile (e.g., clinical-practice-governor orレセプト) with its mission, capabilities, and governance constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    botName: str(),
    missionStatement: str(),
    governanceRole: str(),
    status: str(),
    lastStatusCheck: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPatientHasSoapNotes = defineLink({
  apiName: "patientHasSoapNotes",
  one: {
    object: objPatientRecord,
    metadata: {
      apiName: "soapNotes",
      displayName: "soapNotes",
      pluralDisplayName: "soapNotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoapNote,
    metadata: {
      apiName: "patientRecord",
      displayName: "patientRecord",
      pluralDisplayName: "patientRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSoapNotePrescribes = defineLink({
  apiName: "soapNotePrescribes",
  one: {
    object: objSoapNote,
    metadata: {
      apiName: "prescriptionOrders",
      displayName: "prescriptionOrders",
      pluralDisplayName: "prescriptionOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrescriptionOrder,
    metadata: {
      apiName: "soapNote",
      displayName: "soapNote",
      pluralDisplayName: "soapNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSoapNoteHasVitalSigns = defineLink({
  apiName: "soapNoteHasVitalSigns",
  one: {
    object: objSoapNote,
    metadata: {
      apiName: "vitalSignRecords",
      displayName: "vitalSignRecords",
      pluralDisplayName: "vitalSignRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVitalSignRecord,
    metadata: {
      apiName: "soapNote",
      displayName: "soapNote",
      pluralDisplayName: "soapNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatientHasBillingClaims = defineLink({
  apiName: "patientHasBillingClaims",
  one: {
    object: objPatientRecord,
    metadata: {
      apiName: "billingClaims",
      displayName: "billingClaims",
      pluralDisplayName: "billingClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBillingClaim,
    metadata: {
      apiName: "patientRecord",
      displayName: "patientRecord",
      pluralDisplayName: "patientRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBotProfileGovernsSoapNotes = defineLink({
  apiName: "botProfileGovernsSoapNotes",
  one: {
    object: objBotProfile,
    metadata: {
      apiName: "governedSoapNotes",
      displayName: "governedSoapNotes",
      pluralDisplayName: "governedSoapNotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoapNote,
    metadata: {
      apiName: "botProfile",
      displayName: "botProfile",
      pluralDisplayName: "botProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "karuteIryoClinicalToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "karuteIryoClinicalGovernedRecords",
      displayName: "karuteIryoClinicalGovernedRecords",
      pluralDisplayName: "karuteIryoClinicalGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "karuteIryoClinicalToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "karuteIryoClinicalDomainItems",
      displayName: "karuteIryoClinicalDomainItems",
      pluralDisplayName: "karuteIryoClinicalDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionValidateSoapStructure = defineCreateObjectAction({
  objectType: objSoapNote,
  apiName: "validate-soap-structure",
  displayName: "Validate SOAP Structure",
  description: "Checks a SOAP note's structural completeness (all required sections present) and computes the validation digest. Sets executionMode to VALIDATE_ONLY or VALIDATE_AND_EXECUTE.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chiefComplaint: reqStr(),
    presentIllnessHistory: reqStr(),
    pastHistory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVitalSigns = defineCreateObjectAction({
  objectType: objVitalSignRecord,
  apiName: "record-vital-signs",
  displayName: "Record Vital Signs",
  description: "Records a new set of vital signs for a patient encounter, validating ranges and linking to the active SOAP note.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bodyTemperature: reqDbl(),
    pulseRate: reqInt(),
    systolicBloodPressure: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftRezeptClaim = defineCreateObjectAction({
  objectType: objBillingClaim,
  apiName: "draft-rezept-claim",
  displayName: "Draft Rezept Claim",
  description: "Drafts the claim arithmetic (点数, 薬剤料, 一部負担金, 高額療養費) and generates integrity observations for review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimPeriodStart: reqTs(),
    claimPeriodEnd: reqTs(),
    totalPoints: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePrescription = defineCreateObjectAction({
  objectType: objPrescriptionOrder,
  apiName: "issue-prescription",
  displayName: "Issue Prescription",
  description: "Transitions a prescription order from draft to issued status, applying governance checks and egress policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drugCode: reqStr(),
    drugName: reqStr(),
    dosageQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQueryBotStatus = defineCreateObjectAction({
  objectType: objBotProfile,
  apiName: "query-bot-status",
  displayName: "Query Bot Status",
  description: "Queries the public operational status of a registered bot profile once per approval cycle, updating lastStatusCheck.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    botName: reqStr(),
    missionStatement: reqStr(),
    governanceRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
