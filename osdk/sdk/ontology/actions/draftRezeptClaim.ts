import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftRezeptClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimPeriodEnd: {
      displayName: 'ClaimPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    claimPeriodStart: {
      displayName: 'ClaimPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    copayAmount: {
      displayName: 'CopayAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drugFee: {
      displayName: 'DrugFee';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    highCostCap: {
      displayName: 'HighCostCap';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalPoints: {
      displayName: 'TotalPoints';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Initiates a draft billing claim by computing point totals, drug fees, copay amounts, and high-cost cap arithmetic.
   */
  export interface Params {
    readonly claimPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly claimPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly copayAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drugFee?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly highCostCap?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalPoints: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a draft billing claim by computing point totals, drug fees, copay amounts, and high-cost cap arithmetic.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftRezeptClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftRezeptClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a draft billing claim by computing point totals, drug fees, copay amounts, and high-cost cap arithmetic.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} claimPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} claimPeriodStart
 * @param {ActionParam.PrimitiveType<"double">} [copayAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [drugFee]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [highCostCap]
 * @param {ActionParam.PrimitiveType<"integer">} totalPoints
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftRezeptClaim extends ActionDefinition<draftRezeptClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftRezeptClaim';
    description: 'Initiates a draft billing claim by computing point totals, drug fees, copay amounts, and high-cost cap arithmetic.';
    displayName: 'レセプト請求ドラフト';
    modifiedEntities: {
      BillingClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: draftRezeptClaim.ParamsDefinition;
    rid: 'ri.action.draft-rezept-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-rezept-claim';

    signatures: draftRezeptClaim.Signatures;
  };
  apiName: 'draftRezeptClaim';
  type: 'action';
  unsanitizedApiName: 'draft-rezept-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftRezeptClaim: draftRezeptClaim = {
  apiName: 'draftRezeptClaim',
  type: 'action',
  unsanitizedApiName: 'draft-rezept-claim',
  osdkMetadata: $osdkMetadata,
};
