export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3521" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-352-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.broadcastmediasyndication" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3521" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3521 Broadcast & Media Syndication Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent broadcast and media syndication practice that produces commercial derivative media products from charter-bounded upstream news-mirror output." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/broadcast-media-syndication-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BroadcastProduction": "entityId",
  "UpstreamMirrorRecord": "entityId",
  "SyndicationSubscription": "entityId",
  "MediaPipelineStage": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernanceProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-mirror-record": {
    "objectType": "UpstreamMirrorRecord",
    "primaryKey": "entityId"
  },
  "render-broadcast-episode": {
    "objectType": "BroadcastProduction",
    "primaryKey": "entityId"
  },
  "activate-syndication-subscription": {
    "objectType": "SyndicationSubscription",
    "primaryKey": "entityId"
  },
  "flag-compliance-violation": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-governance-profile": {
    "objectType": "GovernanceProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
