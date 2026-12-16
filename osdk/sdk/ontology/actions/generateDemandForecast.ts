import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateDemandForecast {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceIntervalHigh: {
      displayName: 'ConfidenceIntervalHigh';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    confidenceIntervalLow: {
      displayName: 'ConfidenceIntervalLow';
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
    forecastHorizonDays: {
      displayName: 'ForecastHorizonDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelVersion: {
      displayName: 'ModelVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    predictedDemand: {
      displayName: 'PredictedDemand';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Triggers generation of a demand forecast for a flight and fare class combination using the current forecasting model.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceIntervalHigh?: ActionParam.PrimitiveType<'double'> | null;

    readonly confidenceIntervalLow: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastHorizonDays: ActionParam.PrimitiveType<'integer'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly modelVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly predictedDemand: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers generation of a demand forecast for a flight and fare class combination using the current forecasting model.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateDemandForecast.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateDemandForecast.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers generation of a demand forecast for a flight and fare class combination using the current forecasting model.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceIntervalHigh]
 * @param {ActionParam.PrimitiveType<"double">} confidenceIntervalLow
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} forecastHorizonDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [modelVersion]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} predictedDemand
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateDemandForecast extends ActionDefinition<generateDemandForecast.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateDemandForecast';
    description: 'Triggers generation of a demand forecast for a flight and fare class combination using the current forecasting model.';
    displayName: 'Generate Demand Forecast';
    modifiedEntities: {
      DemandForecast: {
        created: true;
        modified: false;
      };
    };
    parameters: generateDemandForecast.ParamsDefinition;
    rid: 'ri.action.generate-demand-forecast';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-demand-forecast';

    signatures: generateDemandForecast.Signatures;
  };
  apiName: 'generateDemandForecast';
  type: 'action';
  unsanitizedApiName: 'generate-demand-forecast';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateDemandForecast: generateDemandForecast = {
  apiName: 'generateDemandForecast',
  type: 'action',
  unsanitizedApiName: 'generate-demand-forecast',
  osdkMetadata: $osdkMetadata,
};
