import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestMirrorRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalLink: {
      displayName: 'CanonicalLink';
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
    fairUseExcerpt: {
      displayName: 'FairUseExcerpt';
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
    headline: {
      displayName: 'Headline';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mirroredAt: {
      displayName: 'MirroredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceOutlet: {
      displayName: 'SourceOutlet';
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
   * Append a new charter-bounded record from the upstream news-mirror Datom log into the local store.
   */
  export interface Params {
    readonly canonicalLink: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairUseExcerpt: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headline: ActionParam.PrimitiveType<'string'>;

    readonly mirroredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceOutlet?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new charter-bounded record from the upstream news-mirror Datom log into the local store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestMirrorRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestMirrorRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new charter-bounded record from the upstream news-mirror Datom log into the local store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalLink
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fairUseExcerpt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headline
 * @param {ActionParam.PrimitiveType<"timestamp">} [mirroredAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceOutlet]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestMirrorRecord extends ActionDefinition<ingestMirrorRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestMirrorRecord';
    description: 'Append a new charter-bounded record from the upstream news-mirror Datom log into the local store.';
    displayName: 'Ingest Mirror Record';
    modifiedEntities: {
      UpstreamMirrorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestMirrorRecord.ParamsDefinition;
    rid: 'ri.action.ingest-mirror-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-mirror-record';

    signatures: ingestMirrorRecord.Signatures;
  };
  apiName: 'ingestMirrorRecord';
  type: 'action';
  unsanitizedApiName: 'ingest-mirror-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestMirrorRecord: ingestMirrorRecord = {
  apiName: 'ingestMirrorRecord',
  type: 'action',
  unsanitizedApiName: 'ingest-mirror-record',
  osdkMetadata: $osdkMetadata,
};
