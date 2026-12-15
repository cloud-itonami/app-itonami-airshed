import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AirshedRegion } from './AirshedRegion.js';
import type { ExposureAssessment } from './ExposureAssessment.js';
import type { InterventionProposal } from './InterventionProposal.js';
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

export namespace EmissionSource {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'emissionRateTpy'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPrimary'
    | 'lastObserved'
    | 'provenanceLabel'
    | 'sourceCategory'
    | 'sourceCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly airshedRegion: $SingleLinkAccessor<AirshedRegion>;
    readonly exposureAssessments: ExposureAssessment.ObjectSet;
    readonly proposal: $SingleLinkAccessor<InterventionProposal>;
  }

  export interface Props {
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
     *   display name: 'EmissionRateTpy'
     */
    readonly emissionRateTpy: $PropType['double'] | undefined;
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
     *   display name: 'IsPrimary'
     */
    readonly isPrimary: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastObserved'
     */
    readonly lastObserved: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceLabel'
     */
    readonly provenanceLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCategory'
     */
    readonly sourceCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCode'
     */
    readonly sourceCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmissionSource, EmissionSource.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmissionSource.Props = keyof EmissionSource.Props,
  > = $Osdk.Instance<EmissionSource, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmissionSource.Props = keyof EmissionSource.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmissionSource extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmissionSource';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmissionSource.ObjectSet;
    props: EmissionSource.Props;
    linksType: EmissionSource.Links;
    strictProps: EmissionSource.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EmissionSource';
    description: 'A primary or secondary source of PM2.5 and its precursors within an airshed, with provenance-labelled observations.';
    displayName: 'Emission Source';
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
      airshedRegion: $ObjectMetadata.Link<AirshedRegion, false>;
      exposureAssessments: $ObjectMetadata.Link<ExposureAssessment, true>;
      proposal: $ObjectMetadata.Link<InterventionProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EmissionRateTpy'
       */
      emissionRateTpy: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsPrimary'
       */
      isPrimary: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastObserved'
       */
      lastObserved: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceLabel'
       */
      provenanceLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCategory'
       */
      sourceCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCode'
       */
      sourceCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmissionSource';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmissionSource = {
  type: 'object',
  apiName: 'EmissionSource',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmissionSource',
  },
} satisfies EmissionSource & { internalDoNotUseMetadata: { rid: string } } as EmissionSource;
