import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmGroupBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingStatus: {
      displayName: 'BookingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractedFare: {
      displayName: 'ContractedFare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    groupSize: {
      displayName: 'GroupSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    travelDate: {
      displayName: 'TravelDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Confirms a pending group booking, decrementing inventory for the associated fare class.
   */
  export interface Params {
    readonly bookingStatus: ActionParam.PrimitiveType<'string'>;

    readonly contractedFare: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupSize: ActionParam.PrimitiveType<'integer'>;

    readonly travelDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a pending group booking, decrementing inventory for the associated fare class.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmGroupBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmGroupBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms a pending group booking, decrementing inventory for the associated fare class.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingStatus
 * @param {ActionParam.PrimitiveType<"double">} contractedFare
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} groupSize
 * @param {ActionParam.PrimitiveType<"timestamp">} [travelDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmGroupBooking extends ActionDefinition<confirmGroupBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmGroupBooking';
    description: 'Confirms a pending group booking, decrementing inventory for the associated fare class.';
    displayName: 'Confirm Group Booking';
    modifiedEntities: {
      GroupBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmGroupBooking.ParamsDefinition;
    rid: 'ri.action.confirm-group-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-group-booking';

    signatures: confirmGroupBooking.Signatures;
  };
  apiName: 'confirmGroupBooking';
  type: 'action';
  unsanitizedApiName: 'confirm-group-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmGroupBooking: confirmGroupBooking = {
  apiName: 'confirmGroupBooking',
  type: 'action',
  unsanitizedApiName: 'confirm-group-booking',
  osdkMetadata: $osdkMetadata,
};
