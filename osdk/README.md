<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-contacts — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-contacts-v1`
- **Display Name**: Itonami Contacts Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appItonamiContactsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appItonamiContactsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ContactRecord` (PK: `entityId`) — A governed contact record within the Itonami contacts model, representing a single entity entry with validation and dependency tracking.
- `DependencyPin` (PK: `pinId`) — A pinned dependency reference used to lock external library or module versions within the Itonami contacts model.
- `ModelDefinition` (PK: `modelId`) — A Kotoba CLJC model definition governing the structure and behavior of contact records within the Itonami domain.
- `TestSuite` (PK: `suiteId`) — A Kotoba test suite definition used to validate contact model behavior and dependency integrity.
- `ValidationRule` (PK: `ruleId`) — A governed validation rule that constrains contact records, model definitions, or dependency pins within the Itonami ontology.
