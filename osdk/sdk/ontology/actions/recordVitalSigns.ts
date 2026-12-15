import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordVitalSigns {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bloodGlucose: {
      displayName: 'BloodGlucose';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    bodyTemperature: {
      displayName: 'BodyTemperature';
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
    diastolicBp: {
      displayName: 'DiastolicBp';
      multiplicity: false;
      nullable: false;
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
    heartRate: {
      displayName: 'HeartRate';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    spo2: {
      displayName: 'Spo2';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    systolicBp: {
      displayName: 'SystolicBp';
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
   * Records a new set of vital signs for a patient and validates them against expected ranges.
   */
  export interface Params {
    readonly bloodGlucose?: ActionParam.PrimitiveType<'double'> | null;

    readonly bodyTemperature?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diastolicBp: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heartRate: ActionParam.PrimitiveType<'integer'>;

    readonly spo2?: ActionParam.PrimitiveType<'integer'> | null;

    readonly systolicBp: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new set of vital signs for a patient and validates them against expected ranges.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordVitalSigns.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordVitalSigns.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new set of vital signs for a patient and validates them against expected ranges.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [bloodGlucose]
 * @param {ActionParam.PrimitiveType<"double">} [bodyTemperature]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} diastolicBp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} heartRate
 * @param {ActionParam.PrimitiveType<"integer">} [spo2]
 * @param {ActionParam.PrimitiveType<"integer">} systolicBp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordVitalSigns extends ActionDefinition<recordVitalSigns.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordVitalSigns';
    description: 'Records a new set of vital signs for a patient and validates them against expected ranges.';
    displayName: 'バイタル記録';
    modifiedEntities: {
      VitalSignRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordVitalSigns.ParamsDefinition;
    rid: 'ri.action.record-vital-signs';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-vital-signs';

    signatures: recordVitalSigns.Signatures;
  };
  apiName: 'recordVitalSigns';
  type: 'action';
  unsanitizedApiName: 'record-vital-signs';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordVitalSigns: recordVitalSigns = {
  apiName: 'recordVitalSigns',
  type: 'action',
  unsanitizedApiName: 'record-vital-signs',
  osdkMetadata: $osdkMetadata,
};
