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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dosageForm: {
      displayName: 'DosageForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    frequencyPerDay: {
      displayName: 'FrequencyPerDay';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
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
   * Issues a prescription order by composing drug details, dosage, and frequency via the RxComposer workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageForm: ActionParam.PrimitiveType<'string'>;

    readonly drugCode: ActionParam.PrimitiveType<'string'>;

    readonly drugName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frequencyPerDay?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a prescription order by composing drug details, dosage, and frequency via the RxComposer workflow.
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
 * Issues a prescription order by composing drug details, dosage, and frequency via the RxComposer workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dosageForm
 * @param {ActionParam.PrimitiveType<"string">} drugCode
 * @param {ActionParam.PrimitiveType<"string">} drugName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [frequencyPerDay]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [quantity]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issuePrescription extends ActionDefinition<issuePrescription.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issuePrescription';
    description: 'Issues a prescription order by composing drug details, dosage, and frequency via the RxComposer workflow.';
    displayName: '処方指示発行';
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
