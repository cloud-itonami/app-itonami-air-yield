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
  description: "Common governed interface for cloud-itonami/app-itonami-air-yield under ADR-2608130100 and ADR-0093.",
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

export const objFareClass = defineObject({
  apiName: "FareClass",
  displayName: "Fare Class",
  pluralDisplayName: "Fare Classes",
  description: "A published fare class (e.g. Y, J, Q) with its booking code, cabin, and current availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingCode: str(),
    cabin: str(),
    fareAmount: dbl(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryRecord = defineObject({
  apiName: "InventoryRecord",
  displayName: "Inventory Record",
  pluralDisplayName: "Inventory Records",
  description: "A seat inventory record for a specific flight and fare class combination, tracking available and sold seats.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    departureDate: ts(),
    seatsAvailable: int(),
    seatsSold: int(),
    overbookingLimit: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFareFiling = defineObject({
  apiName: "FareFiling",
  displayName: "Fare Filing",
  pluralDisplayName: "Fare Filings",
  description: "A fare filing record submitted to distribution systems (GDS) for a specific fare class and route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCode: str(),
    destinationCode: str(),
    filingStatus: str(),
    submittedAt: ts(),
    isEffective: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevenueReport = defineObject({
  apiName: "RevenueReport",
  displayName: "Revenue Report",
  pluralDisplayName: "Revenue Reports",
  description: "A periodic revenue report aggregating fare revenue, load factor, and ancillary income for a given period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportPeriodStart: ts(),
    reportPeriodEnd: ts(),
    totalRevenue: dbl(),
    loadFactor: dbl(),
    ancillaryRevenue: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDemandForecast = defineObject({
  apiName: "DemandForecast",
  displayName: "Demand Forecast",
  pluralDisplayName: "Demand Forecasts",
  description: "A demand forecasting record predicting future booking volumes for a route and time horizon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    forecastHorizon: int(),
    predictedDemand: int(),
    confidenceLevel: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroupBooking = defineObject({
  apiName: "GroupBooking",
  displayName: "Group Booking",
  pluralDisplayName: "Group Bookings",
  description: "A group booking record for a block of seats negotiated at a contracted fare.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupSize: int(),
    contractedFare: dbl(),
    bookingStatus: str(),
    travelDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFareClassHasInventory = defineLink({
  apiName: "fareClassHasInventory",
  one: {
    object: objFareClass,
    metadata: {
      apiName: "inventoryRecords",
      displayName: "inventoryRecords",
      pluralDisplayName: "inventoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryRecord,
    metadata: {
      apiName: "fareClass",
      displayName: "fareClass",
      pluralDisplayName: "fareClass",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFareClassFiledAs = defineLink({
  apiName: "fareClassFiledAs",
  one: {
    object: objFareClass,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareFiling,
    metadata: {
      apiName: "fareClass",
      displayName: "fareClass",
      pluralDisplayName: "fareClass",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryRecordFeedsForecast = defineLink({
  apiName: "inventoryRecordFeedsForecast",
  one: {
    object: objInventoryRecord,
    metadata: {
      apiName: "forecasts",
      displayName: "forecasts",
      pluralDisplayName: "forecasts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDemandForecast,
    metadata: {
      apiName: "inventoryRecord",
      displayName: "inventoryRecord",
      pluralDisplayName: "inventoryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevenueReportCoversInventory = defineLink({
  apiName: "revenueReportCoversInventory",
  one: {
    object: objRevenueReport,
    metadata: {
      apiName: "coveredInventoryRecords",
      displayName: "coveredInventoryRecords",
      pluralDisplayName: "coveredInventoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryRecord,
    metadata: {
      apiName: "revenueReport",
      displayName: "revenueReport",
      pluralDisplayName: "revenueReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGroupBookingUsesFareClass = defineLink({
  apiName: "groupBookingUsesFareClass",
  one: {
    object: objGroupBooking,
    metadata: {
      apiName: "fareClasses",
      displayName: "fareClasses",
      pluralDisplayName: "fareClasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareClass,
    metadata: {
      apiName: "groupBookings",
      displayName: "groupBookings",
      pluralDisplayName: "groupBookings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishFareClass = defineCreateObjectAction({
  objectType: objFareClass,
  apiName: "publish-fare-class",
  displayName: "Publish Fare Class",
  description: "Publishes a fare class to distribution channels, setting isPublished to true and recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingCode: reqStr(),
    cabin: reqStr(),
    fareAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdjustInventory = defineCreateObjectAction({
  objectType: objInventoryRecord,
  apiName: "adjust-inventory",
  displayName: "Adjust Inventory",
  description: "Adjusts the available seat count for an inventory record, respecting the overbooking limit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    departureDate: reqTs(),
    seatsAvailable: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileFare = defineCreateObjectAction({
  objectType: objFareFiling,
  apiName: "file-fare",
  displayName: "File Fare",
  description: "Submits a fare filing to the upstream MCP router for distribution, transitioning filingStatus to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originCode: reqStr(),
    destinationCode: reqStr(),
    filingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateDemandForecast = defineCreateObjectAction({
  objectType: objDemandForecast,
  apiName: "generate-demand-forecast",
  displayName: "Generate Demand Forecast",
  description: "Triggers generation of a new demand forecast for a route and horizon based on current inventory data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    forecastHorizon: reqInt(),
    predictedDemand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmGroupBooking = defineCreateObjectAction({
  objectType: objGroupBooking,
  apiName: "confirm-group-booking",
  displayName: "Confirm Group Booking",
  description: "Confirms a pending group booking, decrementing inventory for the associated fare class.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    groupSize: reqInt(),
    contractedFare: reqDbl(),
    bookingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
