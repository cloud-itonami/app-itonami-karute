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
  description: "Common governed interface for cloud-itonami/app-itonami-karute under ADR-2608130100 and ADR-0093.",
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

export const objPatientRecord = defineObject({
  apiName: "PatientRecord",
  displayName: "患者記録",
  pluralDisplayName: "患者記録s",
  description: "A patient entity within the clinical-practice bot profile, representing the individual whose medical data is managed across SOAP notes, prescriptions, and vitals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    familyName: str(),
    givenName: str(),
    dateOfBirth: ts(),
    sex: str(),
    insuranceCategory: str(),
    phiGuardEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoapNote = defineObject({
  apiName: "SoapNote",
  displayName: "SOAP記録",
  pluralDisplayName: "SOAP記録s",
  description: "A Subjective-Objective-Assessment-Plan clinical note authored or validated by the clinical-practice bot (cloud-itonami-isic-8620).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectiveSection: str(),
    objectiveSection: str(),
    assessmentSection: str(),
    planSection: str(),
    structureValid: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVitalSignRecord = defineObject({
  apiName: "VitalSignRecord",
  displayName: "バイタル記録",
  pluralDisplayName: "バイタル記録s",
  description: "A set of vital signs measured and recorded for a patient, validated by the clinical-practice bot for structural correctness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systolicBp: int(),
    diastolicBp: int(),
    heartRate: int(),
    bodyTemperature: dbl(),
    bloodGlucose: dbl(),
    spo2: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrescriptionOrder = defineObject({
  apiName: "PrescriptionOrder",
  displayName: "処方指示",
  pluralDisplayName: "処方指示s",
  description: "A prescription order composed via the RxComposer, representing medication or device instructions issued to a patient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drugCode: str(),
    drugName: str(),
    dosageForm: str(),
    quantity: int(),
    frequencyPerDay: int(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillingClaim = defineObject({
  apiName: "BillingClaim",
  displayName: "診療報酬請求",
  pluralDisplayName: "診療報酬請求s",
  description: "A medical billing claim (レセプト) drafted by the rezept bot, containing point calculations, drug fees, and copay arithmetic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimPeriodStart: ts(),
    claimPeriodEnd: ts(),
    totalPoints: int(),
    drugFee: dbl(),
    copayAmount: dbl(),
    highCostCap: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "ボットプロファイル",
  pluralDisplayName: "ボットプロファイルs",
  description: "A business bot profile definition used by Karute to route work to the appropriate Itonami bot (clinical-practice or rezept).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    botId: str(),
    displayName: str(),
    missionStatement: str(),
    statusEndpoint: str(),
    approvalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasSoapNote = defineLink({
  apiName: "hasSoapNote",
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

export const linkHasVitalSignRecord = defineLink({
  apiName: "hasVitalSignRecord",
  one: {
    object: objPatientRecord,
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
      apiName: "patientRecord",
      displayName: "patientRecord",
      pluralDisplayName: "patientRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasPrescriptionOrder = defineLink({
  apiName: "hasPrescriptionOrder",
  one: {
    object: objPatientRecord,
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
      apiName: "patientRecord",
      displayName: "patientRecord",
      pluralDisplayName: "patientRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratesBillingClaim = defineLink({
  apiName: "generatesBillingClaim",
  one: {
    object: objPrescriptionOrder,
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
      apiName: "prescriptionOrder",
      displayName: "prescriptionOrder",
      pluralDisplayName: "prescriptionOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesToBotProfile = defineLink({
  apiName: "routesToBotProfile",
  one: {
    object: objSoapNote,
    metadata: {
      apiName: "botProfiles",
      displayName: "botProfiles",
      pluralDisplayName: "botProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBotProfile,
    metadata: {
      apiName: "soapNote",
      displayName: "soapNote",
      pluralDisplayName: "soapNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateSoapStructure = defineCreateObjectAction({
  objectType: objSoapNote,
  apiName: "validate-soap-structure",
  displayName: "SOAP構造検証",
  description: "Validates the structural integrity of a SOAP note's S/O/A/P sections and sets the structureValid flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectiveSection: reqStr(),
    objectiveSection: reqStr(),
    assessmentSection: reqStr(),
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
  displayName: "レセプト請求ドラフト",
  description: "Initiates a draft billing claim by computing point totals, drug fees, copay amounts, and high-cost cap arithmetic.",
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

export const actionRecordVitalSigns = defineCreateObjectAction({
  objectType: objVitalSignRecord,
  apiName: "record-vital-signs",
  displayName: "バイタル記録",
  description: "Records a new set of vital signs for a patient and validates them against expected ranges.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    systolicBp: reqInt(),
    diastolicBp: reqInt(),
    heartRate: reqInt(),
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
  displayName: "処方指示発行",
  description: "Issues a prescription order by composing drug details, dosage, and frequency via the RxComposer workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drugCode: reqStr(),
    drugName: reqStr(),
    dosageForm: reqStr(),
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
  displayName: "ボット状態照会",
  description: "Queries the public status of a business bot profile once per approval cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    botId: reqStr(),
    displayName: reqStr(),
    missionStatement: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
