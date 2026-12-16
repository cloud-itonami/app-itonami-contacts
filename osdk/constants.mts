export const REPO_FULL_NAME = "cloud-itonami/app-itonami-contacts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-contacts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.appitonamicontacts" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiContacts" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Contacts Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami contacts model, covering contact records, dependency pins, model definitions, test suites, and validation rules with Kotoba S-form OaC constraints." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appItonamiContactsToRepositoryAnchor",
    "fromObject": "ContactRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appItonamiContactsToCanonicalParent",
    "fromObject": "ContactRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-itonami-contacts-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ContactRecord": "entityId",
  "DependencyPin": "pinId",
  "ModelDefinition": "modelId",
  "TestSuite": "suiteId",
  "ValidationRule": "ruleId"
} as const;
export const ACTION_BINDINGS = {
  "create-contact-record": {
    "objectType": "ContactRecord",
    "primaryKey": "entityId"
  },
  "pin-dependency-sha": {
    "objectType": "DependencyPin",
    "primaryKey": "pinId"
  },
  "run-test-suite": {
    "objectType": "TestSuite",
    "primaryKey": "suiteId"
  },
  "toggle-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "ruleId"
  },
  "bump-model-schema-version": {
    "objectType": "ModelDefinition",
    "primaryKey": "modelId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
