import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommunitySession {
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
    engagementStatus: {
      displayName: 'EngagementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    institutionCode: {
      displayName: 'InstitutionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    institutionName: {
      displayName: 'InstitutionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionLevel: {
      displayName: 'JurisdictionLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCommunitySession: {
      displayName: 'LastCommunitySession';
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
   * Log a community engagement session against an accountable institution, updating engagement status and session timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionCode: ActionParam.PrimitiveType<'string'>;

    readonly institutionName: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionLevel: ActionParam.PrimitiveType<'string'>;

    readonly lastCommunitySession?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a community engagement session against an accountable institution, updating engagement status and session timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommunitySession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommunitySession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a community engagement session against an accountable institution, updating engagement status and session timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [engagementStatus]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} institutionCode
 * @param {ActionParam.PrimitiveType<"string">} institutionName
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCommunitySession]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommunitySession extends ActionDefinition<registerCommunitySession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommunitySession';
    description: 'Log a community engagement session against an accountable institution, updating engagement status and session timestamp.';
    displayName: 'Register Community Session';
    modifiedEntities: {
      AccountableInstitution: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommunitySession.ParamsDefinition;
    rid: 'ri.action.register-community-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-community-session';

    signatures: registerCommunitySession.Signatures;
  };
  apiName: 'registerCommunitySession';
  type: 'action';
  unsanitizedApiName: 'register-community-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommunitySession: registerCommunitySession = {
  apiName: 'registerCommunitySession',
  type: 'action',
  unsanitizedApiName: 'register-community-session',
  osdkMetadata: $osdkMetadata,
};
