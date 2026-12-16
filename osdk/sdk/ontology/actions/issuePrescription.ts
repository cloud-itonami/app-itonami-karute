import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issuePrescription {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dailyDose: {
      displayName: 'DailyDose';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dispensingInstructions: {
      displayName: 'DispensingInstructions';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dosageQuantity: {
      displayName: 'DosageQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    drugCode: {
      displayName: 'DrugCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    drugName: {
      displayName: 'DrugName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    durationDays: {
      displayName: 'DurationDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Transitions a prescription order from draft to issued status, applying governance checks and egress policy.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dailyDose?: ActionParam.PrimitiveType<'double'> | null;

    readonly dispensingInstructions?: ActionParam.PrimitiveType<'string'> | null;

    readonly dosageQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly drugCode: ActionParam.PrimitiveType<'string'>;

    readonly drugName: ActionParam.PrimitiveType<'string'>;

    readonly durationDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a prescription order from draft to issued status, applying governance checks and egress policy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issuePrescription.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issuePrescription.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a prescription order from draft to issued status, applying governance checks and egress policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dailyDose]
 * @param {ActionParam.PrimitiveType<"string">} [dispensingInstructions]
 * @param {ActionParam.PrimitiveType<"integer">} dosageQuantity
 * @param {ActionParam.PrimitiveType<"string">} drugCode
 * @param {ActionParam.PrimitiveType<"string">} drugName
 * @param {ActionParam.PrimitiveType<"integer">} [durationDays]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issuePrescription extends ActionDefinition<issuePrescription.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issuePrescription';
    description: 'Transitions a prescription order from draft to issued status, applying governance checks and egress policy.';
    displayName: 'Issue Prescription';
    modifiedEntities: {
      PrescriptionOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: issuePrescription.ParamsDefinition;
    rid: 'ri.action.issue-prescription';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-prescription';

    signatures: issuePrescription.Signatures;
  };
  apiName: 'issuePrescription';
  type: 'action';
  unsanitizedApiName: 'issue-prescription';
  osdkMetadata: typeof $osdkMetadata;
}

export const issuePrescription: issuePrescription = {
  apiName: 'issuePrescription',
  type: 'action',
  unsanitizedApiName: 'issue-prescription',
  osdkMetadata: $osdkMetadata,
};
