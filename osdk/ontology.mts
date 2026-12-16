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

export const objFareClass = defineObject({
  apiName: "FareClass",
  displayName: "Fare Class",
  pluralDisplayName: "Fare Classes",
  description: "A published fare class representing a bookable seat inventory tier with associated pricing and booking rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fareClassCode: str(),
    cabinCode: str(),
    baseFareAmount: dbl(),
    refundable: bool(),
    publishedAt: ts(),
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

export const objInventoryRecord = defineObject({
  apiName: "InventoryRecord",
  displayName: "Inventory Record",
  pluralDisplayName: "Inventory Records",
  description: "A seat inventory record tracking available, sold, and blocked seats for a specific flight and fare class.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    departureAirportCode: str(),
    arrivalAirportCode: str(),
    seatsAvailable: int(),
    seatsSold: int(),
    seatsBlocked: int(),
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

export const objFareFiling = defineObject({
  apiName: "FareFiling",
  displayName: "Fare Filing",
  pluralDisplayName: "Fare Filings",
  description: "A fare filing record submitted to distribution systems containing fare rules, routing, and advance purchase requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingNumber: str(),
    fareClassCode: str(),
    advancePurchaseDays: int(),
    maxStayDays: int(),
    filedAt: ts(),
    filingStatus: str(),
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

export const objGroupBooking = defineObject({
  apiName: "GroupBooking",
  displayName: "Group Booking",
  pluralDisplayName: "Group Bookings",
  description: "A group booking record for bulk seat reservations with negotiated pricing and cancellation terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingReference: str(),
    numberOfPassengers: int(),
    negotiatedFareAmount: dbl(),
    cancellationPenaltyPercent: dbl(),
    confirmedAt: ts(),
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

export const objDemandForecast = defineObject({
  apiName: "DemandForecast",
  displayName: "Demand Forecast",
  pluralDisplayName: "Demand Forecasts",
  description: "A demand forecast record predicting future booking volumes for a flight and fare class combination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forecastHorizonDays: int(),
    predictedDemand: dbl(),
    confidenceIntervalLow: dbl(),
    confidenceIntervalHigh: dbl(),
    generatedAt: ts(),
    modelVersion: str(),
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

export const objRevenueReport = defineObject({
  apiName: "RevenueReport",
  displayName: "Revenue Report",
  pluralDisplayName: "Revenue Reports",
  description: "A revenue report aggregating fare revenue, load factor, and ancillary income for a given reporting period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportingPeriodStart: ts(),
    reportingPeriodEnd: ts(),
    totalRevenueAmount: dbl(),
    loadFactorPercent: dbl(),
    yieldPerSeat: dbl(),
    publishedAt: ts(),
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

export const linkFareClassHasFareFiling = defineLink({
  apiName: "fareClassHasFareFiling",
  one: {
    object: objFareClass,
    metadata: {
      apiName: "fareFilings",
      displayName: "fareFilings",
      pluralDisplayName: "fareFilings",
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

export const linkInventoryRecordHasDemandForecast = defineLink({
  apiName: "inventoryRecordHasDemandForecast",
  one: {
    object: objInventoryRecord,
    metadata: {
      apiName: "demandForecasts",
      displayName: "demandForecasts",
      pluralDisplayName: "demandForecasts",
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

export const linkGroupBookingUsesFareClass = defineLink({
  apiName: "groupBookingUsesFareClass",
  one: {
    object: objGroupBooking,
    metadata: {
      apiName: "groupBookings",
      displayName: "groupBookings",
      pluralDisplayName: "groupBookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareClass,
    metadata: {
      apiName: "fareClass",
      displayName: "fareClass",
      pluralDisplayName: "fareClass",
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
      apiName: "inventoryRecords",
      displayName: "inventoryRecords",
      pluralDisplayName: "inventoryRecords",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "airYieldRevenueManagementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airYieldRevenueManagementGovernedRecords",
      displayName: "airYieldRevenueManagementGovernedRecords",
      pluralDisplayName: "airYieldRevenueManagementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareClass,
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
  apiName: "airYieldRevenueManagementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airYieldRevenueManagementDomainItems",
      displayName: "airYieldRevenueManagementDomainItems",
      pluralDisplayName: "airYieldRevenueManagementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFareClass,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishFareClass = defineCreateObjectAction({
  objectType: objFareClass,
  apiName: "publish-fare-class",
  displayName: "Publish Fare Class",
  description: "Publishes a new fare class making it available for booking across distribution channels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fareClassCode: reqStr(),
    cabinCode: reqStr(),
    baseFareAmount: reqDbl(),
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
  description: "Adjusts the available seat count for a flight and fare class, accounting for overbooking or operational blocks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    departureAirportCode: reqStr(),
    arrivalAirportCode: reqStr(),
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
  description: "Submits a fare filing with routing rules and advance purchase requirements to the distribution system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingNumber: reqStr(),
    fareClassCode: reqStr(),
    advancePurchaseDays: reqInt(),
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
  description: "Confirms a group booking and reserves the required seats from inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingReference: reqStr(),
    numberOfPassengers: reqInt(),
    negotiatedFareAmount: reqDbl(),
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
  description: "Triggers generation of a demand forecast for a flight and fare class combination using the current forecasting model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    forecastHorizonDays: reqInt(),
    predictedDemand: reqDbl(),
    confidenceIntervalLow: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRevenueReport = defineCreateObjectAction({
  objectType: objRevenueReport,
  apiName: "publish-revenue-report",
  displayName: "Publish Revenue Report",
  description: "Finalizes and publishes a revenue report for the specified reporting period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportingPeriodStart: reqTs(),
    reportingPeriodEnd: reqTs(),
    totalRevenueAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
