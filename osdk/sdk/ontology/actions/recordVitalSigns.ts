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
    bodyTemperature: {
      displayName: 'BodyTemperature';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bodyWeight: {
      displayName: 'BodyWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    diastolicBloodPressure: {
      displayName: 'DiastolicBloodPressure';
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
    pulseRate: {
      displayName: 'PulseRate';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    respiratoryRate: {
      displayName: 'RespiratoryRate';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    systolicBloodPressure: {
      displayName: 'SystolicBloodPressure';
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
   * Records a new set of vital signs for a patient encounter, validating ranges and linking to the active SOAP note.
   */
  export interface Params {
    readonly bodyTemperature: ActionParam.PrimitiveType<'double'>;

    readonly bodyWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diastolicBloodPressure?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pulseRate: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly respiratoryRate?: ActionParam.PrimitiveType<'integer'> | null;

    readonly systolicBloodPressure: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new set of vital signs for a patient encounter, validating ranges and linking to the active SOAP note.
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
 * Records a new set of vital signs for a patient encounter, validating ranges and linking to the active SOAP note.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bodyTemperature
 * @param {ActionParam.PrimitiveType<"double">} [bodyWeight]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [diastolicBloodPressure]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} pulseRate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [respiratoryRate]
 * @param {ActionParam.PrimitiveType<"integer">} systolicBloodPressure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordVitalSigns extends ActionDefinition<recordVitalSigns.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordVitalSigns';
    description: 'Records a new set of vital signs for a patient encounter, validating ranges and linking to the active SOAP note.';
    displayName: 'Record Vital Signs';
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
