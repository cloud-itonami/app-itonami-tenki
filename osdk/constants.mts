export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tenki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tenki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tenkiweatherapp" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTenki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tenki Weather App Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami weather application covering forecast data, observation stations, and the ClojureScript/Tauri delivery pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tenki-weather-app-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TenkiForecast": "forecastId",
  "ObservationStation": "stationId",
  "AppBuildArtifact": "artifactId",
  "TenkiAppView": "viewId",
  "KotodamaRelease": "releaseId"
} as const;
export const ACTION_BINDINGS = {
  "publish-forecast": {
    "objectType": "TenkiForecast",
    "primaryKey": "forecastId"
  },
  "deactivate-station": {
    "objectType": "ObservationStation",
    "primaryKey": "stationId"
  },
  "trigger-build": {
    "objectType": "AppBuildArtifact",
    "primaryKey": "artifactId"
  },
  "mount-view": {
    "objectType": "TenkiAppView",
    "primaryKey": "viewId"
  },
  "promote-release": {
    "objectType": "KotodamaRelease",
    "primaryKey": "releaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
