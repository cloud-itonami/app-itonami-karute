import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PatientRecord } from './PatientRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VitalSignRecord {
  export type PropertyKeys =
    | 'bloodGlucose'
    | 'bodyTemperature'
    | 'createdAt'
    | 'diastolicBp'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'heartRate'
    | 'spo2'
    | 'systolicBp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly patientRecord: $SingleLinkAccessor<PatientRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BloodGlucose'
     */
    readonly bloodGlucose: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BodyTemperature'
     */
    readonly bodyTemperature: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiastolicBp'
     */
    readonly diastolicBp: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeartRate'
     */
    readonly heartRate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Spo2'
     */
    readonly spo2: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SystolicBp'
     */
    readonly systolicBp: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VitalSignRecord, VitalSignRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VitalSignRecord.Props = keyof VitalSignRecord.Props,
  > = $Osdk.Instance<VitalSignRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VitalSignRecord.Props = keyof VitalSignRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VitalSignRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VitalSignRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VitalSignRecord.ObjectSet;
    props: VitalSignRecord.Props;
    linksType: VitalSignRecord.Links;
    strictProps: VitalSignRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'VitalSignRecord';
    description: 'A set of vital signs measured and recorded for a patient, validated by the clinical-practice bot for structural correctness.';
    displayName: 'バイタル記録';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      patientRecord: $ObjectMetadata.Link<PatientRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BloodGlucose'
       */
      bloodGlucose: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BodyTemperature'
       */
      bodyTemperature: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiastolicBp'
       */
      diastolicBp: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeartRate'
       */
      heartRate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Spo2'
       */
      spo2: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystolicBp'
       */
      systolicBp: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VitalSignRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const VitalSignRecord = {
  type: 'object',
  apiName: 'VitalSignRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VitalSignRecord',
  },
} satisfies VitalSignRecord & { internalDoNotUseMetadata: { rid: string } } as VitalSignRecord;
