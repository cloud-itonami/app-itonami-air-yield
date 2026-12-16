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
    bookingReference: {
      displayName: 'BookingReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cancellationPenaltyPercent: {
      displayName: 'CancellationPenaltyPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confirmedAt: {
      displayName: 'ConfirmedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    negotiatedFareAmount: {
      displayName: 'NegotiatedFareAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    numberOfPassengers: {
      displayName: 'NumberOfPassengers';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Confirms a group booking and reserves the required seats from inventory.
   */
  export interface Params {
    readonly bookingReference: ActionParam.PrimitiveType<'string'>;

    readonly cancellationPenaltyPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confirmedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly negotiatedFareAmount: ActionParam.PrimitiveType<'double'>;

    readonly numberOfPassengers: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a group booking and reserves the required seats from inventory.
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
 * Confirms a group booking and reserves the required seats from inventory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingReference
 * @param {ActionParam.PrimitiveType<"double">} [cancellationPenaltyPercent]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [confirmedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} negotiatedFareAmount
 * @param {ActionParam.PrimitiveType<"integer">} numberOfPassengers
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmGroupBooking extends ActionDefinition<confirmGroupBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmGroupBooking';
    description: 'Confirms a group booking and reserves the required seats from inventory.';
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
