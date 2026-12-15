import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mountView {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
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
    entryPoint: {
      displayName: 'EntryPoint';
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
    forecastId: {
      displayName: 'ForecastId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMounted: {
      displayName: 'IsMounted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderCount: {
      displayName: 'RenderCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    viewId: {
      displayName: 'ViewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a view component as mounted and increments its render count.
   */
  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryPoint: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMounted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a view component as mounted and increments its render count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mountView.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mountView.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a view component as mounted and increments its render count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryPoint
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [forecastId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMounted]
 * @param {ActionParam.PrimitiveType<"integer">} renderCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} viewId
 */
export interface mountView extends ActionDefinition<mountView.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mountView';
    description: 'Marks a view component as mounted and increments its render count.';
    displayName: 'Mount View';
    modifiedEntities: {
      TenkiAppView: {
        created: true;
        modified: false;
      };
    };
    parameters: mountView.ParamsDefinition;
    rid: 'ri.action.mount-view';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mount-view';

    signatures: mountView.Signatures;
  };
  apiName: 'mountView';
  type: 'action';
  unsanitizedApiName: 'mount-view';
  osdkMetadata: typeof $osdkMetadata;
}

export const mountView: mountView = {
  apiName: 'mountView',
  type: 'action',
  unsanitizedApiName: 'mount-view',
  osdkMetadata: $osdkMetadata,
};
