import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateStation {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stationId: {
      displayName: 'StationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stationName: {
      displayName: 'StationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks an observation station as inactive, halting data collection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly stationId: ActionParam.PrimitiveType<'string'>;

    readonly stationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an observation station as inactive, halting data collection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateStation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateStation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an observation station as inactive, halting data collection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"string">} stationId
 * @param {ActionParam.PrimitiveType<"string">} stationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateStation extends ActionDefinition<deactivateStation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateStation';
    description: 'Marks an observation station as inactive, halting data collection.';
    displayName: 'Deactivate Station';
    modifiedEntities: {
      ObservationStation: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateStation.ParamsDefinition;
    rid: 'ri.action.deactivate-station';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-station';

    signatures: deactivateStation.Signatures;
  };
  apiName: 'deactivateStation';
  type: 'action';
  unsanitizedApiName: 'deactivate-station';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateStation: deactivateStation = {
  apiName: 'deactivateStation',
  type: 'action',
  unsanitizedApiName: 'deactivate-station',
  osdkMetadata: $osdkMetadata,
};
