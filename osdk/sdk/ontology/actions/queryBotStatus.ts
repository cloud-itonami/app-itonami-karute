import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace queryBotStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalRequired: {
      displayName: 'ApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    botId: {
      displayName: 'BotId';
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
    displayName: {
      displayName: 'DisplayName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missionStatement: {
      displayName: 'MissionStatement';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statusEndpoint: {
      displayName: 'StatusEndpoint';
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
   * Queries the public status of a business bot profile once per approval cycle.
   */
  export interface Params {
    readonly approvalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly botId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missionStatement: ActionParam.PrimitiveType<'string'>;

    readonly statusEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Queries the public status of a business bot profile once per approval cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: queryBotStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<queryBotStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Queries the public status of a business bot profile once per approval cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalRequired]
 * @param {ActionParam.PrimitiveType<"string">} botId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} missionStatement
 * @param {ActionParam.PrimitiveType<"string">} [statusEndpoint]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface queryBotStatus extends ActionDefinition<queryBotStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'queryBotStatus';
    description: 'Queries the public status of a business bot profile once per approval cycle.';
    displayName: 'ボット状態照会';
    modifiedEntities: {
      BotProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: queryBotStatus.ParamsDefinition;
    rid: 'ri.action.query-bot-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'query-bot-status';

    signatures: queryBotStatus.Signatures;
  };
  apiName: 'queryBotStatus';
  type: 'action';
  unsanitizedApiName: 'query-bot-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const queryBotStatus: queryBotStatus = {
  apiName: 'queryBotStatus',
  type: 'action',
  unsanitizedApiName: 'query-bot-status',
  osdkMetadata: $osdkMetadata,
};
