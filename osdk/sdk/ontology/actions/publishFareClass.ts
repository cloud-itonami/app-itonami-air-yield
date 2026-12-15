import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishFareClass {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingCode: {
      displayName: 'BookingCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cabin: {
      displayName: 'Cabin';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    fareAmount: {
      displayName: 'FareAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedAt: {
      displayName: 'PublishedAt';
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
   * Publishes a fare class to distribution channels, setting isPublished to true and recording the publication timestamp.
   */
  export interface Params {
    readonly bookingCode: ActionParam.PrimitiveType<'string'>;

    readonly cabin: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a fare class to distribution channels, setting isPublished to true and recording the publication timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishFareClass.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishFareClass.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a fare class to distribution channels, setting isPublished to true and recording the publication timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingCode
 * @param {ActionParam.PrimitiveType<"string">} cabin
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fareAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishFareClass extends ActionDefinition<publishFareClass.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishFareClass';
    description: 'Publishes a fare class to distribution channels, setting isPublished to true and recording the publication timestamp.';
    displayName: 'Publish Fare Class';
    modifiedEntities: {
      FareClass: {
        created: true;
        modified: false;
      };
    };
    parameters: publishFareClass.ParamsDefinition;
    rid: 'ri.action.publish-fare-class';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-fare-class';

    signatures: publishFareClass.Signatures;
  };
  apiName: 'publishFareClass';
  type: 'action';
  unsanitizedApiName: 'publish-fare-class';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishFareClass: publishFareClass = {
  apiName: 'publishFareClass',
  type: 'action',
  unsanitizedApiName: 'publish-fare-class',
  osdkMetadata: $osdkMetadata,
};
