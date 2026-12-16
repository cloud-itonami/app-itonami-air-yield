import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileFare {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advancePurchaseDays: {
      displayName: 'AdvancePurchaseDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    fareClassCode: {
      displayName: 'FareClassCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    filingNumber: {
      displayName: 'FilingNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingStatus: {
      displayName: 'FilingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxStayDays: {
      displayName: 'MaxStayDays';
      multiplicity: false;
      nullable: true;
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
   * Submits a fare filing with routing rules and advance purchase requirements to the distribution system.
   */
  export interface Params {
    readonly advancePurchaseDays: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareClassCode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly filingNumber: ActionParam.PrimitiveType<'string'>;

    readonly filingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxStayDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a fare filing with routing rules and advance purchase requirements to the distribution system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileFare.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileFare.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a fare filing with routing rules and advance purchase requirements to the distribution system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} advancePurchaseDays
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fareClassCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} filingNumber
 * @param {ActionParam.PrimitiveType<"string">} [filingStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [maxStayDays]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileFare extends ActionDefinition<fileFare.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileFare';
    description: 'Submits a fare filing with routing rules and advance purchase requirements to the distribution system.';
    displayName: 'File Fare';
    modifiedEntities: {
      FareFiling: {
        created: true;
        modified: false;
      };
    };
    parameters: fileFare.ParamsDefinition;
    rid: 'ri.action.file-fare';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-fare';

    signatures: fileFare.Signatures;
  };
  apiName: 'fileFare';
  type: 'action';
  unsanitizedApiName: 'file-fare';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileFare: fileFare = {
  apiName: 'fileFare',
  type: 'action',
  unsanitizedApiName: 'file-fare',
  osdkMetadata: $osdkMetadata,
};
