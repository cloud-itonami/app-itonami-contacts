import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bumpModelSchemaVersion {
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
    modelId: {
      displayName: 'ModelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelName: {
      displayName: 'ModelName';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    statusLabel: {
      displayName: 'StatusLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: true;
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
   * Increments the schema version of a model definition and recomputes the validation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly modelId: ActionParam.PrimitiveType<'string'>;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly schemaVersion: ActionParam.PrimitiveType<'integer'>;

    readonly statusLabel: ActionParam.PrimitiveType<'string'>;

    readonly suiteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increments the schema version of a model definition and recomputes the validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bumpModelSchemaVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bumpModelSchemaVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increments the schema version of a model definition and recomputes the validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} modelId
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} schemaVersion
 * @param {ActionParam.PrimitiveType<"string">} statusLabel
 * @param {ActionParam.PrimitiveType<"string">} [suiteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bumpModelSchemaVersion extends ActionDefinition<bumpModelSchemaVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bumpModelSchemaVersion';
    description: 'Increments the schema version of a model definition and recomputes the validation digest.';
    displayName: 'Bump Model Schema Version';
    modifiedEntities: {
      ModelDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: bumpModelSchemaVersion.ParamsDefinition;
    rid: 'ri.action.bump-model-schema-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bump-model-schema-version';

    signatures: bumpModelSchemaVersion.Signatures;
  };
  apiName: 'bumpModelSchemaVersion';
  type: 'action';
  unsanitizedApiName: 'bump-model-schema-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const bumpModelSchemaVersion: bumpModelSchemaVersion = {
  apiName: 'bumpModelSchemaVersion',
  type: 'action',
  unsanitizedApiName: 'bump-model-schema-version',
  osdkMetadata: $osdkMetadata,
};
