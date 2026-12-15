import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGovernanceProfile {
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
    enforcementEnabled: {
      displayName: 'EnforcementEnabled';
      multiplicity: false;
      nullable: true;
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
    fairUseMaxChars: {
      displayName: 'FairUseMaxChars';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileName: {
      displayName: 'ProfileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    socialImpactTargets: {
      displayName: 'SocialImpactTargets';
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
   * Modify fair-use bounds, social-impact targets, or enforcement settings on a governance profile.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairUseMaxChars: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileName: ActionParam.PrimitiveType<'string'>;

    readonly socialImpactTargets: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify fair-use bounds, social-impact targets, or enforcement settings on a governance profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGovernanceProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGovernanceProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify fair-use bounds, social-impact targets, or enforcement settings on a governance profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enforcementEnabled]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fairUseMaxChars
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} profileName
 * @param {ActionParam.PrimitiveType<"string">} socialImpactTargets
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGovernanceProfile extends ActionDefinition<updateGovernanceProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGovernanceProfile';
    description: 'Modify fair-use bounds, social-impact targets, or enforcement settings on a governance profile.';
    displayName: 'Update Governance Profile';
    modifiedEntities: {
      GovernanceProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGovernanceProfile.ParamsDefinition;
    rid: 'ri.action.update-governance-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-governance-profile';

    signatures: updateGovernanceProfile.Signatures;
  };
  apiName: 'updateGovernanceProfile';
  type: 'action';
  unsanitizedApiName: 'update-governance-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGovernanceProfile: updateGovernanceProfile = {
  apiName: 'updateGovernanceProfile',
  type: 'action',
  unsanitizedApiName: 'update-governance-profile',
  osdkMetadata: $osdkMetadata,
};
