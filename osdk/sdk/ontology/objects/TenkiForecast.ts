import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ObservationStation } from './ObservationStation.js';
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

export namespace TenkiForecast {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'forecastDate'
    | 'forecastId'
    | 'governanceStatus'
    | 'precipitationMm'
    | 'regionCode'
    | 'stationId'
    | 'temperatureCelsius'
    | 'updatedAt'
    | 'validationDigest'
    | 'weatherCondition';

  export interface Links {
    readonly displayedViews: TenkiAppView.ObjectSet;
    readonly sourceStation: $SingleLinkAccessor<ObservationStation>;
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
     *   display name: 'ForecastDate'
     */
    readonly forecastDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ForecastId'
     */
    readonly forecastId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrecipitationMm'
     */
    readonly precipitationMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StationId'
     */
    readonly stationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureCelsius'
     */
    readonly temperatureCelsius: $PropType['double'] | undefined;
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
     *   display name: 'WeatherCondition'
     */
    readonly weatherCondition: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TenkiForecast, TenkiForecast.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenkiForecast.Props = keyof TenkiForecast.Props,
  > = $Osdk.Instance<TenkiForecast, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenkiForecast.Props = keyof TenkiForecast.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenkiForecast extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenkiForecast';
  primaryKeyApiName: 'forecastId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenkiForecast.ObjectSet;
    props: TenkiForecast.Props;
    linksType: TenkiForecast.Links;
    strictProps: TenkiForecast.StrictProps;
    requiredProps: 'forecastId';
    apiName: 'TenkiForecast';
    description: 'A weather forecast record for a specific region and time window, produced by the tenki.etzhayyim.com service.';
    displayName: 'Weather Forecast';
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
      displayedViews: $ObjectMetadata.Link<TenkiAppView, true>;
      sourceStation: $ObjectMetadata.Link<ObservationStation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'forecastId';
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
       *   display name: 'ForecastDate'
       */
      forecastDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ForecastId'
       */
      forecastId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrecipitationMm'
       */
      precipitationMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StationId'
       */
      stationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureCelsius'
       */
      temperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'WeatherCondition'
       */
      weatherCondition: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TenkiForecast';
    status: 'ACTIVE';
    titleProperty: 'forecastId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenkiForecast = {
  type: 'object',
  apiName: 'TenkiForecast',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'forecastId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenkiForecast',
  },
} satisfies TenkiForecast & { internalDoNotUseMetadata: { rid: string } } as TenkiForecast;
