export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-yield" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-yield-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airyieldrevenuemanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirYield" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Yield Revenue Management" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline seat revenue management covering fare class publication, inventory control, fare filing, group bookings, demand forecasting, and revenue reporting." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "airYieldRevenueManagementToRepositoryAnchor",
    "fromObject": "FareClass",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "airYieldRevenueManagementToCanonicalParent",
    "fromObject": "FareClass",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/air-yield-revenue-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FareClass": "entityId",
  "InventoryRecord": "entityId",
  "FareFiling": "entityId",
  "GroupBooking": "entityId",
  "DemandForecast": "entityId",
  "RevenueReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-fare-class": {
    "objectType": "FareClass",
    "primaryKey": "entityId"
  },
  "adjust-inventory": {
    "objectType": "InventoryRecord",
    "primaryKey": "entityId"
  },
  "file-fare": {
    "objectType": "FareFiling",
    "primaryKey": "entityId"
  },
  "confirm-group-booking": {
    "objectType": "GroupBooking",
    "primaryKey": "entityId"
  },
  "generate-demand-forecast": {
    "objectType": "DemandForecast",
    "primaryKey": "entityId"
  },
  "publish-revenue-report": {
    "objectType": "RevenueReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
