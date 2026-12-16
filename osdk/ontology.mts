import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objContactRecord = defineObject({
  apiName: "ContactRecord",
  displayName: "Contact Record",
  pluralDisplayName: "Contact Records",
  description: "A governed contact record within the Itonami contacts model, representing a single entity entry with validation and dependency tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    schemaVersion: int(),
    lastModified: ts(),
    recordWeight: dbl(),
    modelId: str(),
    ruleId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyPin = defineObject({
  apiName: "DependencyPin",
  displayName: "Dependency Pin",
  pluralDisplayName: "Dependency Pins",
  description: "A pinned dependency reference used to lock external library or module versions within the Itonami contacts model.",
  primaryKeyPropertyApiName: "pinId",
  titlePropertyApiName: "pinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pinId: str(),
    sourceRepo: str(),
    pinnedSha: str(),
    pinTimestamp: ts(),
    isLocked: bool(),
    entityId: str(),
    ruleId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelDefinition = defineObject({
  apiName: "ModelDefinition",
  displayName: "Model Definition",
  pluralDisplayName: "Model Definitions",
  description: "A Kotoba CLJC model definition governing the structure and behavior of contact records within the Itonami domain.",
  primaryKeyPropertyApiName: "modelId",
  titlePropertyApiName: "modelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    modelId: str(),
    modelName: str(),
    schemaVersion: int(),
    statusLabel: str(),
    suiteId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestSuite = defineObject({
  apiName: "TestSuite",
  displayName: "Test Suite",
  pluralDisplayName: "Test Suites",
  description: "A Kotoba test suite definition used to validate contact model behavior and dependency integrity.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    passRate: dbl(),
    totalTests: int(),
    lastRun: ts(),
    isBlocking: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A governed validation rule that constrains contact records, model definitions, or dependency pins within the Itonami ontology.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    ruleExpression: str(),
    isEnabled: bool(),
    severity: int(),
    lastToggled: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContactRecordHasDependencyPin = defineLink({
  apiName: "contactRecordHasDependencyPin",
  one: {
    object: objContactRecord,
    metadata: {
      apiName: "dependencyPins",
      displayName: "dependencyPins",
      pluralDisplayName: "dependencyPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyPin,
    metadata: {
      apiName: "contactRecords",
      displayName: "contactRecords",
      pluralDisplayName: "contactRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelDefinitionContainsContactRecord = defineLink({
  apiName: "modelDefinitionContainsContactRecord",
  one: {
    object: objModelDefinition,
    metadata: {
      apiName: "contactRecords",
      displayName: "contactRecords",
      pluralDisplayName: "contactRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContactRecord,
    metadata: {
      apiName: "modelDefinition",
      displayName: "modelDefinition",
      pluralDisplayName: "modelDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "modelId",
});

export const linkTestSuiteValidatesModelDefinition = defineLink({
  apiName: "testSuiteValidatesModelDefinition",
  one: {
    object: objTestSuite,
    metadata: {
      apiName: "validatedModelDefinitions",
      displayName: "validatedModelDefinitions",
      pluralDisplayName: "validatedModelDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelDefinition,
    metadata: {
      apiName: "testSuite",
      displayName: "testSuite",
      pluralDisplayName: "testSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suiteId",
});

export const linkValidationRuleAppliesToContactRecord = defineLink({
  apiName: "validationRuleAppliesToContactRecord",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "appliedContactRecords",
      displayName: "appliedContactRecords",
      pluralDisplayName: "appliedContactRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContactRecord,
    metadata: {
      apiName: "validationRule",
      displayName: "validationRule",
      pluralDisplayName: "validationRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkValidationRuleConstrainsDependencyPin = defineLink({
  apiName: "validationRuleConstrainsDependencyPin",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "constrainedDependencyPins",
      displayName: "constrainedDependencyPins",
      pluralDisplayName: "constrainedDependencyPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyPin,
    metadata: {
      apiName: "validationRule",
      displayName: "validationRule",
      pluralDisplayName: "validationRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appItonamiContactsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appItonamiContactsGovernedRecords",
      displayName: "appItonamiContactsGovernedRecords",
      pluralDisplayName: "appItonamiContactsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContactRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "appItonamiContactsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appItonamiContactsDomainItems",
      displayName: "appItonamiContactsDomainItems",
      pluralDisplayName: "appItonamiContactsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContactRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateContactRecord = defineCreateObjectAction({
  objectType: objContactRecord,
  apiName: "create-contact-record",
  displayName: "Create Contact Record",
  description: "Creates a new governed contact record with initial validation digest and execution mode assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    schemaVersion: reqInt(),
    lastModified: reqTs(),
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
  description: "Pins a dependency to a specific commit SHA, locking the version for reproducible builds.",
  status: "active",
  parameterConfiguration: {
    pinId: reqStr(),
    sourceRepo: reqStr(),
    pinnedSha: reqStr(),
    pinTimestamp: reqTs(),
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
  description: "Executes the test suite against the current model definition and updates pass rate and last run timestamp.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    passRate: reqDbl(),
    totalTests: reqInt(),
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
  description: "Enables or disables a validation rule, recording the toggle timestamp and updating the enabled state.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleName: reqStr(),
    ruleExpression: reqStr(),
    isEnabled: reqBool(),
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
  description: "Increments the schema version of a model definition and recomputes the validation digest.",
  status: "active",
  parameterConfiguration: {
    modelId: reqStr(),
    modelName: reqStr(),
    schemaVersion: reqInt(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
