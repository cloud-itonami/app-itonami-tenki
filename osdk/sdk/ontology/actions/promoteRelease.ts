import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteRelease {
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
    isStable: {
      displayName: 'IsStable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseDate: {
      displayName: 'ReleaseDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseNotes: {
      displayName: 'ReleaseNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseVersion: {
      displayName: 'ReleaseVersion';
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
   * Promotes a release to stable status, making it available for production deployment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly releaseNotes: ActionParam.PrimitiveType<'string'>;

    readonly releaseVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a release to stable status, making it available for production deployment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a release to stable status, making it available for production deployment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStable]
 * @param {ActionParam.PrimitiveType<"timestamp">} releaseDate
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"string">} releaseNotes
 * @param {ActionParam.PrimitiveType<"string">} releaseVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteRelease extends ActionDefinition<promoteRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteRelease';
    description: 'Promotes a release to stable status, making it available for production deployment.';
    displayName: 'Promote Release';
    modifiedEntities: {
      KotodamaRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteRelease.ParamsDefinition;
    rid: 'ri.action.promote-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-release';

    signatures: promoteRelease.Signatures;
  };
  apiName: 'promoteRelease';
  type: 'action';
  unsanitizedApiName: 'promote-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteRelease: promoteRelease = {
  apiName: 'promoteRelease',
  type: 'action',
  unsanitizedApiName: 'promote-release',
  osdkMetadata: $osdkMetadata,
};
