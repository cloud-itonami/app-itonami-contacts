import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-contacts under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objContactRecord = defineObject({
  apiName: "ContactRecord",
  displayName: "Contact Record",
  pluralDisplayName: "Contact Records",
  description: "A single contact entry managed by the itonami contacts application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    emailAddress: str(),
    phoneNumber: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A rule defining how contact fields should be validated per src/contacts/validate.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    targetField: str(),
    ruleType: str(),
    isEnabled: bool(),
    severity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelDefinition = defineObject({
  apiName: "ModelDefinition",
  displayName: "Model Definition",
  pluralDisplayName: "Model Definitions",
  description: "A schema or model definition as declared in src/contacts/model.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    schemaVersion: str(),
    fieldCount: int(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestSuite = defineObject({
  apiName: "TestSuite",
  displayName: "Test Suite",
  pluralDisplayName: "Test Suites",
  description: "A collection of test cases from the test/contacts directory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    isPortable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyPin = defineObject({
  apiName: "DependencyPin",
  displayName: "Dependency Pin",
  pluralDisplayName: "Dependency Pins",
  description: "A pinned dependency declaration from deps.edn with explicit SHA floor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    gitSha: str(),
    depsRoot: str(),
    isFloor: bool(),
    pinnedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContactHasValidationRule = defineLink({
  apiName: "contactHasValidationRule",
  one: {
    object: objContactRecord,
    metadata: {
      apiName: "validationRules",
      displayName: "validationRules",
      pluralDisplayName: "validationRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "appliedToContact",
      displayName: "appliedToContact",
      pluralDisplayName: "appliedToContact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelDefinesValidationRule = defineLink({
  apiName: "modelDefinesValidationRule",
  one: {
    object: objModelDefinition,
    metadata: {
      apiName: "definedRules",
      displayName: "definedRules",
      pluralDisplayName: "definedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "definingModel",
      displayName: "definingModel",
      pluralDisplayName: "definingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestSuiteCoversModel = defineLink({
  apiName: "testSuiteCoversModel",
  one: {
    object: objTestSuite,
    metadata: {
      apiName: "coveredModels",
      displayName: "coveredModels",
      pluralDisplayName: "coveredModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelDefinition,
    metadata: {
      apiName: "coveringSuite",
      displayName: "coveringSuite",
      pluralDisplayName: "coveringSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyPinSupportsModel = defineLink({
  apiName: "dependencyPinSupportsModel",
  one: {
    object: objDependencyPin,
    metadata: {
      apiName: "supportedModels",
      displayName: "supportedModels",
      pluralDisplayName: "supportedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelDefinition,
    metadata: {
      apiName: "supportingPin",
      displayName: "supportingPin",
      pluralDisplayName: "supportingPin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContactRecordBelongsToModel = defineLink({
  apiName: "contactRecordBelongsToModel",
  one: {
    object: objContactRecord,
    metadata: {
      apiName: "definedByModels",
      displayName: "definedByModels",
      pluralDisplayName: "definedByModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelDefinition,
    metadata: {
      apiName: "belongsToModel",
      displayName: "belongsToModel",
      pluralDisplayName: "belongsToModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateContactRecord = defineCreateObjectAction({
  objectType: objContactRecord,
  apiName: "create-contact-record",
  displayName: "Create Contact Record",
  description: "Creates a new contact record with validated fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    emailAddress: reqStr(),
    phoneNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "toggle-validation-rule",
  displayName: "Toggle Validation Rule",
  description: "Enables or disables a validation rule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    targetField: reqStr(),
    ruleType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBumpModelSchemaVersion = defineCreateObjectAction({
  objectType: objModelDefinition,
  apiName: "bump-model-schema-version",
  displayName: "Bump Model Schema Version",
  description: "Increments the schema version of a model definition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    schemaVersion: reqStr(),
    fieldCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTestSuite = defineCreateObjectAction({
  objectType: objTestSuite,
  apiName: "run-test-suite",
  displayName: "Run Test Suite",
  description: "Triggers execution of a test suite and updates pass rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinDependencySha = defineCreateObjectAction({
  objectType: objDependencyPin,
  apiName: "pin-dependency-sha",
  displayName: "Pin Dependency SHA",
  description: "Updates the pinned git SHA for a dependency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    gitSha: reqStr(),
    depsRoot: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
