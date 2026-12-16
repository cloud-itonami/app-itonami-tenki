export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tenki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tenki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tenkiweatherforecast" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTenki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tenki Weather Forecast Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Itonami weather application covering observation stations, forecast generation, app view rendering, build artifacts, and Kotodama release governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tenkiWeatherForecastToRepositoryAnchor",
    "fromObject": "ObservationStation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tenkiWeatherForecastToCanonicalParent",
    "fromObject": "ObservationStation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/tenki-weather-forecast-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ObservationStation": "entityId",
  "TenkiForecast": "entityId",
  "TenkiAppView": "entityId",
  "AppBuildArtifact": "entityId",
  "KotodamaRelease": "entityId",
  "ForecastSourceStation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deactivate-station": {
    "objectType": "ObservationStation",
    "primaryKey": "entityId"
  },
  "publish-forecast": {
    "objectType": "TenkiForecast",
    "primaryKey": "entityId"
  },
  "mount-view": {
    "objectType": "TenkiAppView",
    "primaryKey": "entityId"
  },
  "trigger-build": {
    "objectType": "AppBuildArtifact",
    "primaryKey": "entityId"
  },
  "promote-release": {
    "objectType": "KotodamaRelease",
    "primaryKey": "entityId"
  },
  "archive-release": {
    "objectType": "KotodamaRelease",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
