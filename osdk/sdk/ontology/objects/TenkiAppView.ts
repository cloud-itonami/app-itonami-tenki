import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AppBuildArtifact } from './AppBuildArtifact.js';
import type { TenkiForecast } from './TenkiForecast.js';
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

export namespace TenkiAppView {
  export type PropertyKeys =
    | 'artifactId'
    | 'componentName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryPoint'
    | 'executionMode'
    | 'forecastId'
    | 'governanceStatus'
    | 'isMounted'
    | 'renderCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'viewId';

  export interface Links {
    readonly containingBuild: $SingleLinkAccessor<AppBuildArtifact>;
    readonly sourceForecast: $SingleLinkAccessor<TenkiForecast>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComponentName'
     */
    readonly componentName: $PropType['string'] | undefined;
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
     *   display name: 'EntryPoint'
     */
    readonly entryPoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ForecastId'
     */
    readonly forecastId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMounted'
     */
    readonly isMounted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenderCount'
     */
    readonly renderCount: $PropType['integer'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ViewId'
     */
    readonly viewId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TenkiAppView, TenkiAppView.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenkiAppView.Props = keyof TenkiAppView.Props,
  > = $Osdk.Instance<TenkiAppView, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenkiAppView.Props = keyof TenkiAppView.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenkiAppView extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenkiAppView';
  primaryKeyApiName: 'viewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenkiAppView.ObjectSet;
    props: TenkiAppView.Props;
    linksType: TenkiAppView.Links;
    strictProps: TenkiAppView.StrictProps;
    requiredProps: 'viewId';
    apiName: 'TenkiAppView';
    description: 'A ClojureScript reagent/re-frame view component rendered in the weather application UI.';
    displayName: 'App View Component';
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
      containingBuild: $ObjectMetadata.Link<AppBuildArtifact, false>;
      sourceForecast: $ObjectMetadata.Link<TenkiForecast, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'viewId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentName'
       */
      componentName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryPoint'
       */
      entryPoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ForecastId'
       */
      forecastId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMounted'
       */
      isMounted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenderCount'
       */
      renderCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ViewId'
       */
      viewId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.TenkiAppView';
    status: 'ACTIVE';
    titleProperty: 'viewId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenkiAppView = {
  type: 'object',
  apiName: 'TenkiAppView',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'viewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenkiAppView',
  },
} satisfies TenkiAppView & { internalDoNotUseMetadata: { rid: string } } as TenkiAppView;
