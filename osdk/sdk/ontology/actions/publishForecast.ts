import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishForecast {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    forecastDate: {
      displayName: 'ForecastDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    forecastId: {
      displayName: 'ForecastId';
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
    precipitationMm: {
      displayName: 'PrecipitationMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stationId: {
      displayName: 'StationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    weatherCondition: {
      displayName: 'WeatherCondition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Publishes a new weather forecast record for a given region and time window.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly forecastId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly precipitationMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly stationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weatherCondition?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new weather forecast record for a given region and time window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishForecast.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishForecast.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new weather forecast record for a given region and time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} forecastDate
 * @param {ActionParam.PrimitiveType<"string">} forecastId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [precipitationMm]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"string">} [stationId]
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [weatherCondition]
 */
export interface publishForecast extends ActionDefinition<publishForecast.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishForecast';
    description: 'Publishes a new weather forecast record for a given region and time window.';
    displayName: 'Publish Forecast';
    modifiedEntities: {
      TenkiForecast: {
        created: true;
        modified: false;
      };
    };
    parameters: publishForecast.ParamsDefinition;
    rid: 'ri.action.publish-forecast';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-forecast';

    signatures: publishForecast.Signatures;
  };
  apiName: 'publishForecast';
  type: 'action';
  unsanitizedApiName: 'publish-forecast';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishForecast: publishForecast = {
  apiName: 'publishForecast',
  type: 'action',
  unsanitizedApiName: 'publish-forecast',
  osdkMetadata: $osdkMetadata,
};
