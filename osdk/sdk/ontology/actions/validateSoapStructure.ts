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
    assessmentSection: {
      displayName: 'AssessmentSection';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectiveSection: {
      displayName: 'ObjectiveSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planSection: {
      displayName: 'PlanSection';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    structureValid: {
      displayName: 'StructureValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    subjectiveSection: {
      displayName: 'SubjectiveSection';
      multiplicity: false;
      nullable: false;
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
   * Validates the structural integrity of a SOAP note's S/O/A/P sections and sets the structureValid flag.
   */
  export interface Params {
    readonly assessmentSection: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectiveSection: ActionParam.PrimitiveType<'string'>;

    readonly planSection?: ActionParam.PrimitiveType<'string'> | null;

    readonly structureValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly subjectiveSection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates the structural integrity of a SOAP note's S/O/A/P sections and sets the structureValid flag.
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
 * Validates the structural integrity of a SOAP note's S/O/A/P sections and sets the structureValid flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentSection
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} objectiveSection
 * @param {ActionParam.PrimitiveType<"string">} [planSection]
 * @param {ActionParam.PrimitiveType<"boolean">} [structureValid]
 * @param {ActionParam.PrimitiveType<"string">} subjectiveSection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSoapStructure extends ActionDefinition<validateSoapStructure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSoapStructure';
    description: "Validates the structural integrity of a SOAP note's S/O/A/P sections and sets the structureValid flag.";
    displayName: 'SOAP構造検証';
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
