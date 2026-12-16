<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-yield — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-yield-v1`
- **Display Name**: Air Yield Revenue Management
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airYieldRevenueManagementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airYieldRevenueManagementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FareClass` (PK: `entityId`) — A published fare class representing a bookable seat inventory tier with associated pricing and booking rules.
- `InventoryRecord` (PK: `entityId`) — A seat inventory record tracking available, sold, and blocked seats for a specific flight and fare class.
- `FareFiling` (PK: `entityId`) — A fare filing record submitted to distribution systems containing fare rules, routing, and advance purchase requirements.
- `GroupBooking` (PK: `entityId`) — A group booking record for bulk seat reservations with negotiated pricing and cancellation terms.
- `DemandForecast` (PK: `entityId`) — A demand forecast record predicting future booking volumes for a flight and fare class combination.
- `RevenueReport` (PK: `entityId`) — A revenue report aggregating fare revenue, load factor, and ancillary income for a given reporting period.
