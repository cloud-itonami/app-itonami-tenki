import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AppBuildArtifact } from './AppBuildArtifact.js';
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

export namespace KotodamaRelease {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isStable'
    | 'releaseDate'
    | 'releaseId'
    | 'releaseNotes'
    | 'releaseVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly buildArtifacts: AppBuildArtifact.ObjectSet;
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
     *   display name: 'IsStable'
     */
    readonly isStable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseDate'
     */
    readonly releaseDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReleaseNotes'
     */
    readonly releaseNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseVersion'
     */
    readonly releaseVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KotodamaRelease, KotodamaRelease.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotodamaRelease.Props = keyof KotodamaRelease.Props,
  > = $Osdk.Instance<KotodamaRelease, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotodamaRelease.Props = keyof KotodamaRelease.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KotodamaRelease extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KotodamaRelease';
  primaryKeyApiName: 'releaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KotodamaRelease.ObjectSet;
    props: KotodamaRelease.Props;
    linksType: KotodamaRelease.Links;
    strictProps: KotodamaRelease.StrictProps;
    requiredProps: 'releaseId';
    apiName: 'KotodamaRelease';
    description: 'A Kotoba S-form release record tracking versioned deployments of the application.';
    displayName: 'Kotodama Release';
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
      buildArtifacts: $ObjectMetadata.Link<AppBuildArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'releaseId';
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
       *   display name: 'IsStable'
       */
      isStable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseDate'
       */
      releaseDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseNotes'
       */
      releaseNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseVersion'
       */
      releaseVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KotodamaRelease';
    status: 'ACTIVE';
    titleProperty: 'releaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const KotodamaRelease = {
  type: 'object',
  apiName: 'KotodamaRelease',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'releaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KotodamaRelease',
  },
} satisfies KotodamaRelease & { internalDoNotUseMetadata: { rid: string } } as KotodamaRelease;
