import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCouncilDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionStatus: {
      displayName: 'DecisionStatus';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    meetingDate: {
      displayName: 'MeetingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    relatedProposalIds: {
      displayName: 'RelatedProposalIds';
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
   * Mark a council decision as approved and signed, enabling associated policy commitments or publications.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned: ActionParam.PrimitiveType<'boolean'>;

    readonly meetingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly relatedProposalIds?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a council decision as approved and signed, enabling associated policy commitments or publications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCouncilDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCouncilDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a council decision as approved and signed, enabling associated policy commitments or publications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSigned
 * @param {ActionParam.PrimitiveType<"timestamp">} [meetingDate]
 * @param {ActionParam.PrimitiveType<"string">} [relatedProposalIds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCouncilDecision extends ActionDefinition<approveCouncilDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCouncilDecision';
    description: 'Mark a council decision as approved and signed, enabling associated policy commitments or publications.';
    displayName: 'Approve Council Decision';
    modifiedEntities: {
      CouncilDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCouncilDecision.ParamsDefinition;
    rid: 'ri.action.approve-council-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-council-decision';

    signatures: approveCouncilDecision.Signatures;
  };
  apiName: 'approveCouncilDecision';
  type: 'action';
  unsanitizedApiName: 'approve-council-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCouncilDecision: approveCouncilDecision = {
  apiName: 'approveCouncilDecision',
  type: 'action',
  unsanitizedApiName: 'approve-council-decision',
  osdkMetadata: $osdkMetadata,
};
