import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PatientRecord } from './PatientRecord.js';
import type { PrescriptionOrder } from './PrescriptionOrder.js';
import type { VitalSignRecord } from './VitalSignRecord.js';
import type { BotProfile } from './BotProfile.js';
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

export namespace SoapNote {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'chiefComplaint'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'familyHistory'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'pastHistory'
    | 'physicalExamFindings'
    | 'presentIllnessHistory'
    | 'repositoryAnchorId'
    | 'socialHistory'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly botProfile: $SingleLinkAccessor<BotProfile>;
    readonly patientRecord: $SingleLinkAccessor<PatientRecord>;
    readonly prescriptionOrders: PrescriptionOrder.ObjectSet;
    readonly vitalSignRecords: VitalSignRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChiefComplaint'
     */
    readonly chiefComplaint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FamilyHistory'
     */
    readonly familyHistory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PastHistory'
     */
    readonly pastHistory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhysicalExamFindings'
     */
    readonly physicalExamFindings: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresentIllnessHistory'
     */
    readonly presentIllnessHistory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SocialHistory'
     */
    readonly socialHistory: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SoapNote, SoapNote.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SoapNote.Props = keyof SoapNote.Props,
  > = $Osdk.Instance<SoapNote, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SoapNote.Props = keyof SoapNote.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SoapNote extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SoapNote';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SoapNote.ObjectSet;
    props: SoapNote.Props;
    linksType: SoapNote.Links;
    strictProps: SoapNote.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SoapNote';
    description: 'A structured SOAP-format clinical note (主訴, 現病歴, 既往歴, 生活歴, 家族歴, 身体所見, 検査所見, 診断, 処置計画) authored or validated by the clinical-practice bot.';
    displayName: 'SOAP Note';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      botProfile: $ObjectMetadata.Link<BotProfile, false>;
      patientRecord: $ObjectMetadata.Link<PatientRecord, false>;
      prescriptionOrders: $ObjectMetadata.Link<PrescriptionOrder, true>;
      vitalSignRecords: $ObjectMetadata.Link<VitalSignRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChiefComplaint'
       */
      chiefComplaint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FamilyHistory'
       */
      familyHistory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PastHistory'
       */
      pastHistory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhysicalExamFindings'
       */
      physicalExamFindings: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresentIllnessHistory'
       */
      presentIllnessHistory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SocialHistory'
       */
      socialHistory: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SoapNote';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SoapNote = {
  type: 'object',
  apiName: 'SoapNote',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SoapNote',
  },
} satisfies SoapNote & { internalDoNotUseMetadata: { rid: string } } as SoapNote;
