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
  description: "Common governed interface for cloud-itonami/app-itonami-tenki under ADR-2608130100 and ADR-0093.",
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

export const objTenkiForecast = defineObject({
  apiName: "TenkiForecast",
  displayName: "Weather Forecast",
  pluralDisplayName: "Weather Forecasts",
  description: "A weather forecast record for a specific region and time window, produced by the tenki.etzhayyim.com service.",
  primaryKeyPropertyApiName: "forecastId",
  titlePropertyApiName: "forecastId",
  implementsInterfaces: interfaceMapping,
  properties: {
    forecastId: str(),
    regionCode: str(),
    forecastDate: ts(),
    temperatureCelsius: dbl(),
    precipitationMm: dbl(),
    weatherCondition: str(),
    stationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationStation = defineObject({
  apiName: "ObservationStation",
  displayName: "Observation Station",
  pluralDisplayName: "Observation Stations",
  description: "A physical weather observation station that collects and reports meteorological data.",
  primaryKeyPropertyApiName: "stationId",
  titlePropertyApiName: "stationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stationId: str(),
    stationName: str(),
    latitude: dbl(),
    longitude: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppBuildArtifact = defineObject({
  apiName: "AppBuildArtifact",
  displayName: "Application Build Artifact",
  pluralDisplayName: "Application Build Artifacts",
  description: "A compiled build artifact produced by the shadow-cljs or Tauri build pipeline for distribution.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    buildTool: str(),
    buildTimestamp: ts(),
    targetPlatform: str(),
    isRelease: bool(),
    releaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenkiAppView = defineObject({
  apiName: "TenkiAppView",
  displayName: "App View Component",
  pluralDisplayName: "App View Components",
  description: "A ClojureScript reagent/re-frame view component rendered in the weather application UI.",
  primaryKeyPropertyApiName: "viewId",
  titlePropertyApiName: "viewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    viewId: str(),
    componentName: str(),
    entryPoint: str(),
    renderCount: int(),
    isMounted: bool(),
    artifactId: str(),
    forecastId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaRelease = defineObject({
  apiName: "KotodamaRelease",
  displayName: "Kotodama Release",
  pluralDisplayName: "Kotodama Releases",
  description: "A Kotoba S-form release record tracking versioned deployments of the application.",
  primaryKeyPropertyApiName: "releaseId",
  titlePropertyApiName: "releaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    releaseId: str(),
    releaseVersion: str(),
    releaseDate: ts(),
    releaseNotes: str(),
    isStable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkForecastFromStation = defineLink({
  apiName: "forecastFromStation",
  one: {
    object: objObservationStation,
    metadata: {
      apiName: "forecasts",
      displayName: "forecasts",
      pluralDisplayName: "forecasts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenkiForecast,
    metadata: {
      apiName: "sourceStation",
      displayName: "sourceStation",
      pluralDisplayName: "sourceStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stationId",
});

export const linkBuildForRelease = defineLink({
  apiName: "buildForRelease",
  one: {
    object: objKotodamaRelease,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppBuildArtifact,
    metadata: {
      apiName: "parentRelease",
      displayName: "parentRelease",
      pluralDisplayName: "parentRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "releaseId",
});

export const linkViewInBuild = defineLink({
  apiName: "viewInBuild",
  one: {
    object: objAppBuildArtifact,
    metadata: {
      apiName: "includedViews",
      displayName: "includedViews",
      pluralDisplayName: "includedViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenkiAppView,
    metadata: {
      apiName: "containingBuild",
      displayName: "containingBuild",
      pluralDisplayName: "containingBuild",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkForecastForView = defineLink({
  apiName: "forecastForView",
  one: {
    object: objTenkiForecast,
    metadata: {
      apiName: "displayedViews",
      displayName: "displayedViews",
      pluralDisplayName: "displayedViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenkiAppView,
    metadata: {
      apiName: "sourceForecast",
      displayName: "sourceForecast",
      pluralDisplayName: "sourceForecast",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "forecastId",
});

export const actionPublishForecast = defineCreateObjectAction({
  objectType: objTenkiForecast,
  apiName: "publish-forecast",
  displayName: "Publish Forecast",
  description: "Publishes a new weather forecast record for a given region and time window.",
  status: "active",
  parameterConfiguration: {
    forecastId: reqStr(),
    regionCode: reqStr(),
    forecastDate: reqTs(),
    temperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateStation = defineCreateObjectAction({
  objectType: objObservationStation,
  apiName: "deactivate-station",
  displayName: "Deactivate Station",
  description: "Marks an observation station as inactive, halting data collection.",
  status: "active",
  parameterConfiguration: {
    stationId: reqStr(),
    stationName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerBuild = defineCreateObjectAction({
  objectType: objAppBuildArtifact,
  apiName: "trigger-build",
  displayName: "Trigger Build",
  description: "Initiates a new build artifact generation for the specified target platform.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    buildTool: reqStr(),
    buildTimestamp: reqTs(),
    targetPlatform: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMountView = defineCreateObjectAction({
  objectType: objTenkiAppView,
  apiName: "mount-view",
  displayName: "Mount View",
  description: "Marks a view component as mounted and increments its render count.",
  status: "active",
  parameterConfiguration: {
    viewId: reqStr(),
    componentName: reqStr(),
    entryPoint: reqStr(),
    renderCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRelease = defineCreateObjectAction({
  objectType: objKotodamaRelease,
  apiName: "promote-release",
  displayName: "Promote Release",
  description: "Promotes a release to stable status, making it available for production deployment.",
  status: "active",
  parameterConfiguration: {
    releaseId: reqStr(),
    releaseVersion: reqStr(),
    releaseDate: reqTs(),
    releaseNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
