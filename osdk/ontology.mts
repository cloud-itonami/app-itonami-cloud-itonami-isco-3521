import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3521 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBroadcastProduction = defineObject({
  apiName: "BroadcastProduction",
  displayName: "Broadcast Production",
  pluralDisplayName: "Broadcast Productions",
  description: "A commercial derivative media product (video news-digest, podcast, or syndication feed) produced downstream of upstream news-mirror output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productionTitle: str(),
    format: str(),
    durationSeconds: int(),
    syndicationTier: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUpstreamMirrorRecord = defineObject({
  apiName: "UpstreamMirrorRecord",
  displayName: "Upstream Mirror Record",
  pluralDisplayName: "Upstream Mirror Records",
  description: "A charter-bounded record from the upstream news-mirror actor containing headline, canonical link, and bounded fair-use excerpt only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    canonicalLink: str(),
    fairUseExcerpt: str(),
    sourceOutlet: str(),
    mirroredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSyndicationSubscription = defineObject({
  apiName: "SyndicationSubscription",
  displayName: "Syndication Subscription",
  pluralDisplayName: "Syndication Subscriptions",
  description: "A commercial subscription agreement for downstream businesses consuming the world-news-ticker syndication API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subscriberOrg: str(),
    apiQuotaPerDay: int(),
    monthlyFee: dbl(),
    isActive: bool(),
    renewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaPipelineStage = defineObject({
  apiName: "MediaPipelineStage",
  displayName: "Media Pipeline Stage",
  pluralDisplayName: "Media Pipeline Stages",
  description: "A discrete processing stage in the broadcast production pipeline (ingestion, scripting, rendering, QA, distribution).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageName: str(),
    sequenceOrder: int(),
    automationLevel: str(),
    isBlocking: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record documenting provenance, fair-use compliance, and governance decisions for a production artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    complianceStatus: str(),
    ledgerHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceProfile = defineObject({
  apiName: "GovernanceProfile",
  displayName: "Governance Profile",
  pluralDisplayName: "Governance Profiles",
  description: "A configuration profile governing the broadcast governor's policy decisions on fair-use bounds, syndication rules, and social-impact targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    fairUseMaxChars: int(),
    socialImpactTargets: str(),
    enforcementEnabled: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedFromMirrorRecord = defineLink({
  apiName: "producedFromMirrorRecord",
  one: {
    object: objBroadcastProduction,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUpstreamMirrorRecord,
    metadata: {
      apiName: "derivedProductions",
      displayName: "derivedProductions",
      pluralDisplayName: "derivedProductions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubscribedToSyndication = defineLink({
  apiName: "subscribedToSyndication",
  one: {
    object: objSyndicationSubscription,
    metadata: {
      apiName: "coveredProductions",
      displayName: "coveredProductions",
      pluralDisplayName: "coveredProductions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastProduction,
    metadata: {
      apiName: "subscribingAgreement",
      displayName: "subscribingAgreement",
      pluralDisplayName: "subscribingAgreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedInPipeline = defineLink({
  apiName: "executedInPipeline",
  one: {
    object: objBroadcastProduction,
    metadata: {
      apiName: "pipelineStages",
      displayName: "pipelineStages",
      pluralDisplayName: "pipelineStages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaPipelineStage,
    metadata: {
      apiName: "producedByStage",
      displayName: "producedByStage",
      pluralDisplayName: "producedByStage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditedByLedger = defineLink({
  apiName: "auditedByLedger",
  one: {
    object: objBroadcastProduction,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedProduction",
      displayName: "auditedProduction",
      pluralDisplayName: "auditedProduction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByProfile = defineLink({
  apiName: "governedByProfile",
  one: {
    object: objMediaPipelineStage,
    metadata: {
      apiName: "governanceProfiles",
      displayName: "governanceProfiles",
      pluralDisplayName: "governanceProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceProfile,
    metadata: {
      apiName: "governedStages",
      displayName: "governedStages",
      pluralDisplayName: "governedStages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestMirrorRecord = defineCreateObjectAction({
  objectType: objUpstreamMirrorRecord,
  apiName: "ingest-mirror-record",
  displayName: "Ingest Mirror Record",
  description: "Append a new charter-bounded record from the upstream news-mirror Datom log into the local store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    headline: reqStr(),
    canonicalLink: reqStr(),
    fairUseExcerpt: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderBroadcastEpisode = defineCreateObjectAction({
  objectType: objBroadcastProduction,
  apiName: "render-broadcast-episode",
  displayName: "Render Broadcast Episode",
  description: "Trigger the rendering pipeline to produce a video or audio episode from ingested mirror records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productionTitle: reqStr(),
    format: reqStr(),
    durationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSyndicationSubscription = defineCreateObjectAction({
  objectType: objSyndicationSubscription,
  apiName: "activate-syndication-subscription",
  displayName: "Activate Syndication Subscription",
  description: "Activate or renew a commercial subscription for a downstream business consuming the syndication API.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subscriberOrg: reqStr(),
    apiQuotaPerDay: reqInt(),
    monthlyFee: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceViolation = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "flag-compliance-violation",
  displayName: "Flag Compliance Violation",
  description: "Record a fair-use compliance flag against an audit ledger entry for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernanceProfile = defineCreateObjectAction({
  objectType: objGovernanceProfile,
  apiName: "update-governance-profile",
  displayName: "Update Governance Profile",
  description: "Modify fair-use bounds, social-impact targets, or enforcement settings on a governance profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    fairUseMaxChars: reqInt(),
    socialImpactTargets: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
