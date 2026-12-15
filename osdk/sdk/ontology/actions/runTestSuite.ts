import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runTestSuite {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPortable: {
      displayName: 'IsPortable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    suiteName: {
      displayName: 'SuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCount: {
      displayName: 'TestCount';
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
  };

  /**
   * Triggers execution of a test suite and updates pass rate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPortable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly passRate: ActionParam.PrimitiveType<'double'>;

    readonly suiteName: ActionParam.PrimitiveType<'string'>;

    readonly testCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers execution of a test suite and updates pass rate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runTestSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runTestSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers execution of a test suite and updates pass rate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPortable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"double">} passRate
 * @param {ActionParam.PrimitiveType<"string">} suiteName
 * @param {ActionParam.PrimitiveType<"integer">} testCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runTestSuite extends ActionDefinition<runTestSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runTestSuite';
    description: 'Triggers execution of a test suite and updates pass rate.';
    displayName: 'Run Test Suite';
    modifiedEntities: {
      TestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runTestSuite.ParamsDefinition;
    rid: 'ri.action.run-test-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-test-suite';

    signatures: runTestSuite.Signatures;
  };
  apiName: 'runTestSuite';
  type: 'action';
  unsanitizedApiName: 'run-test-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const runTestSuite: runTestSuite = {
  apiName: 'runTestSuite',
  type: 'action',
  unsanitizedApiName: 'run-test-suite',
  osdkMetadata: $osdkMetadata,
};
