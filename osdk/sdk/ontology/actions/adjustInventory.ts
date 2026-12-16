import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adjustInventory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalAirportCode: {
      displayName: 'ArrivalAirportCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureAirportCode: {
      displayName: 'DepartureAirportCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    flightNumber: {
      displayName: 'FlightNumber';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seatsAvailable: {
      displayName: 'SeatsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    seatsBlocked: {
      displayName: 'SeatsBlocked';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    seatsSold: {
      displayName: 'SeatsSold';
      multiplicity: false;
      nullable: true;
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
   * Adjusts the available seat count for a flight and fare class, accounting for overbooking or operational blocks.
   */
  export interface Params {
    readonly arrivalAirportCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureAirportCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seatsAvailable?: ActionParam.PrimitiveType<'integer'> | null;

    readonly seatsBlocked?: ActionParam.PrimitiveType<'integer'> | null;

    readonly seatsSold?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adjusts the available seat count for a flight and fare class, accounting for overbooking or operational blocks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adjustInventory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adjustInventory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adjusts the available seat count for a flight and fare class, accounting for overbooking or operational blocks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrivalAirportCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departureAirportCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [seatsAvailable]
 * @param {ActionParam.PrimitiveType<"integer">} [seatsBlocked]
 * @param {ActionParam.PrimitiveType<"integer">} [seatsSold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adjustInventory extends ActionDefinition<adjustInventory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adjustInventory';
    description: 'Adjusts the available seat count for a flight and fare class, accounting for overbooking or operational blocks.';
    displayName: 'Adjust Inventory';
    modifiedEntities: {
      InventoryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: adjustInventory.ParamsDefinition;
    rid: 'ri.action.adjust-inventory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adjust-inventory';

    signatures: adjustInventory.Signatures;
  };
  apiName: 'adjustInventory';
  type: 'action';
  unsanitizedApiName: 'adjust-inventory';
  osdkMetadata: typeof $osdkMetadata;
}

export const adjustInventory: adjustInventory = {
  apiName: 'adjustInventory',
  type: 'action',
  unsanitizedApiName: 'adjust-inventory',
  osdkMetadata: $osdkMetadata,
};
