export const REPO_FULL_NAME = "cloud-itonami/app-itonami-contacts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-contacts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicontacts" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiContacts" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Contacts Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing contact records, validation rules, and model definitions within the kotoba-lang contacts portable CLJC application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-contacts-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ContactRecord": "entityId",
  "ValidationRule": "entityId",
  "ModelDefinition": "entityId",
  "TestSuite": "entityId",
  "DependencyPin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-contact-record": {
    "objectType": "ContactRecord",
    "primaryKey": "entityId"
  },
  "toggle-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  },
  "bump-model-schema-version": {
    "objectType": "ModelDefinition",
    "primaryKey": "entityId"
  },
  "run-test-suite": {
    "objectType": "TestSuite",
    "primaryKey": "entityId"
  },
  "pin-dependency-sha": {
    "objectType": "DependencyPin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
