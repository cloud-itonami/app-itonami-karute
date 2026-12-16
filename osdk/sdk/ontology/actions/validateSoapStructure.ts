import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSoapStructure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chiefComplaint: {
      displayName: 'ChiefComplaint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    familyHistory: {
      displayName: 'FamilyHistory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pastHistory: {
      displayName: 'PastHistory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    physicalExamFindings: {
      displayName: 'PhysicalExamFindings';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    presentIllnessHistory: {
      displayName: 'PresentIllnessHistory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    socialHistory: {
      displayName: 'SocialHistory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Checks a SOAP note's structural completeness (all required sections present) and computes the validation digest. Sets executionMode to VALIDATE_ONLY or VALIDATE_AND_EXECUTE.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chiefComplaint: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly familyHistory?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pastHistory: ActionParam.PrimitiveType<'string'>;

    readonly physicalExamFindings?: ActionParam.PrimitiveType<'string'> | null;

    readonly presentIllnessHistory: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly socialHistory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks a SOAP note's structural completeness (all required sections present) and computes the validation digest. Sets executionMode to VALIDATE_ONLY or VALIDATE_AND_EXECUTE.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSoapStructure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSoapStructure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks a SOAP note's structural completeness (all required sections present) and computes the validation digest. Sets executionMode to VALIDATE_ONLY or VALIDATE_AND_EXECUTE.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chiefComplaint
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [familyHistory]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pastHistory
 * @param {ActionParam.PrimitiveType<"string">} [physicalExamFindings]
 * @param {ActionParam.PrimitiveType<"string">} presentIllnessHistory
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [socialHistory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSoapStructure extends ActionDefinition<validateSoapStructure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSoapStructure';
    description: "Checks a SOAP note's structural completeness (all required sections present) and computes the validation digest. Sets executionMode to VALIDATE_ONLY or VALIDATE_AND_EXECUTE.";
    displayName: 'Validate SOAP Structure';
    modifiedEntities: {
      SoapNote: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSoapStructure.ParamsDefinition;
    rid: 'ri.action.validate-soap-structure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-soap-structure';

    signatures: validateSoapStructure.Signatures;
  };
  apiName: 'validateSoapStructure';
  type: 'action';
  unsanitizedApiName: 'validate-soap-structure';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSoapStructure: validateSoapStructure = {
  apiName: 'validateSoapStructure',
  type: 'action',
  unsanitizedApiName: 'validate-soap-structure',
  osdkMetadata: $osdkMetadata,
};
