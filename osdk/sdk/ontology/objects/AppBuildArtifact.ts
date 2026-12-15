import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KotodamaRelease } from './KotodamaRelease.js';
import type { TenkiAppView } from './TenkiAppView.js';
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

export namespace AppBuildArtifact {
  export type PropertyKeys =
    | 'artifactId'
    | 'buildTimestamp'
    | 'buildTool'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRelease'
    | 'releaseId'
    | 'targetPlatform'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly includedViews: TenkiAppView.ObjectSet;
    readonly parentRelease: $SingleLinkAccessor<KotodamaRelease>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BuildTimestamp'
     */
    readonly buildTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildTool'
     */
    readonly buildTool: $PropType['string'] | undefined;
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
     *   display name: 'IsRelease'
     */
    readonly isRelease: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPlatform'
     */
    readonly targetPlatform: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AppBuildArtifact, AppBuildArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppBuildArtifact.Props = keyof AppBuildArtifact.Props,
  > = $Osdk.Instance<AppBuildArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppBuildArtifact.Props = keyof AppBuildArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppBuildArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppBuildArtifact';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppBuildArtifact.ObjectSet;
    props: AppBuildArtifact.Props;
    linksType: AppBuildArtifact.Links;
    strictProps: AppBuildArtifact.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'AppBuildArtifact';
    description: 'A compiled build artifact produced by the shadow-cljs or Tauri build pipeline for distribution.';
    displayName: 'Application Build Artifact';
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
      includedViews: $ObjectMetadata.Link<TenkiAppView, true>;
      parentRelease: $ObjectMetadata.Link<KotodamaRelease, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildTimestamp'
       */
      buildTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildTool'
       */
      buildTool: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsRelease'
       */
      isRelease: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPlatform'
       */
      targetPlatform: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AppBuildArtifact';
    status: 'ACTIVE';
    titleProperty: 'artifactId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppBuildArtifact = {
  type: 'object',
  apiName: 'AppBuildArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppBuildArtifact',
  },
} satisfies AppBuildArtifact & { internalDoNotUseMetadata: { rid: string } } as AppBuildArtifact;
