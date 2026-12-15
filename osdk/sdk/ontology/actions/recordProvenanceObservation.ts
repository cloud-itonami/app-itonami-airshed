import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProvenanceObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    emissionRateTpy: {
      displayName: 'EmissionRateTpy';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isPrimary: {
      displayName: 'IsPrimary';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastObserved: {
      displayName: 'LastObserved';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    provenanceLabel: {
      displayName: 'ProvenanceLabel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCategory: {
      displayName: 'SourceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCode: {
      displayName: 'SourceCode';
      multiplicity: false;
      nullable: false;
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
   * Attach a provenance-labelled observation to an emission source, updating the lastObserved timestamp and emission rate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionRateTpy?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrimary: ActionParam.PrimitiveType<'boolean'>;

    readonly lastObserved?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly provenanceLabel?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCategory: ActionParam.PrimitiveType<'string'>;

    readonly sourceCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach a provenance-labelled observation to an emission source, updating the lastObserved timestamp and emission rate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProvenanceObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProvenanceObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach a provenance-labelled observation to an emission source, updating the lastObserved timestamp and emission rate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [emissionRateTpy]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPrimary
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastObserved]
 * @param {ActionParam.PrimitiveType<"string">} [provenanceLabel]
 * @param {ActionParam.PrimitiveType<"string">} sourceCategory
 * @param {ActionParam.PrimitiveType<"string">} sourceCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProvenanceObservation extends ActionDefinition<recordProvenanceObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProvenanceObservation';
    description: 'Attach a provenance-labelled observation to an emission source, updating the lastObserved timestamp and emission rate.';
    displayName: 'Record Provenance Observation';
    modifiedEntities: {
      EmissionSource: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProvenanceObservation.ParamsDefinition;
    rid: 'ri.action.record-provenance-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-provenance-observation';

    signatures: recordProvenanceObservation.Signatures;
  };
  apiName: 'recordProvenanceObservation';
  type: 'action';
  unsanitizedApiName: 'record-provenance-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProvenanceObservation: recordProvenanceObservation = {
  apiName: 'recordProvenanceObservation',
  type: 'action',
  unsanitizedApiName: 'record-provenance-observation',
  osdkMetadata: $osdkMetadata,
};
