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
    forecastDate: {
      displayName: 'ForecastDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    forecastRegion: {
      displayName: 'ForecastRegion';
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
    precipitationProbability: {
      displayName: 'PrecipitationProbability';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    windSpeedKph: {
      displayName: 'WindSpeedKph';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Sets isPublished to true, making the forecast available for display in app views.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly forecastRegion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly precipitationProbability?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weatherCondition?: ActionParam.PrimitiveType<'string'> | null;

    readonly windSpeedKph?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isPublished to true, making the forecast available for display in app views.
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
 * Sets isPublished to true, making the forecast available for display in app views.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} forecastDate
 * @param {ActionParam.PrimitiveType<"string">} forecastRegion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [precipitationProbability]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [weatherCondition]
 * @param {ActionParam.PrimitiveType<"double">} [windSpeedKph]
 */
export interface publishForecast extends ActionDefinition<publishForecast.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishForecast';
    description: 'Sets isPublished to true, making the forecast available for display in app views.';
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
