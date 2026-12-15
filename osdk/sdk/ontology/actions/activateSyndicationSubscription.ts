import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSyndicationSubscription {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apiQuotaPerDay: {
      displayName: 'ApiQuotaPerDay';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyFee: {
      displayName: 'MonthlyFee';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    renewedAt: {
      displayName: 'RenewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subscriberOrg: {
      displayName: 'SubscriberOrg';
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
   * Activate or renew a commercial subscription for a downstream business consuming the syndication API.
   */
  export interface Params {
    readonly apiQuotaPerDay: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyFee: ActionParam.PrimitiveType<'double'>;

    readonly renewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subscriberOrg: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or renew a commercial subscription for a downstream business consuming the syndication API.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSyndicationSubscription.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSyndicationSubscription.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate or renew a commercial subscription for a downstream business consuming the syndication API.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} apiQuotaPerDay
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} monthlyFee
 * @param {ActionParam.PrimitiveType<"timestamp">} [renewedAt]
 * @param {ActionParam.PrimitiveType<"string">} subscriberOrg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSyndicationSubscription extends ActionDefinition<activateSyndicationSubscription.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSyndicationSubscription';
    description: 'Activate or renew a commercial subscription for a downstream business consuming the syndication API.';
    displayName: 'Activate Syndication Subscription';
    modifiedEntities: {
      SyndicationSubscription: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSyndicationSubscription.ParamsDefinition;
    rid: 'ri.action.activate-syndication-subscription';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-syndication-subscription';

    signatures: activateSyndicationSubscription.Signatures;
  };
  apiName: 'activateSyndicationSubscription';
  type: 'action';
  unsanitizedApiName: 'activate-syndication-subscription';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSyndicationSubscription: activateSyndicationSubscription = {
  apiName: 'activateSyndicationSubscription',
  type: 'action',
  unsanitizedApiName: 'activate-syndication-subscription',
  osdkMetadata: $osdkMetadata,
};
