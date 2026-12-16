import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objObservationStation = defineObject({
  apiName: "ObservationStation",
  displayName: "Observation Station",
  pluralDisplayName: "Observation Stations",
  description: "A physical weather observation station that records environmental measurements and feeds data into the forecast pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    stationName: str(),
    latitude: dbl(),
    longitude: dbl(),
    elevationMeters: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenkiForecast = defineObject({
  apiName: "TenkiForecast",
  displayName: "Weather Forecast",
  pluralDisplayName: "Weather Forecasts",
  description: "A generated weather forecast record produced from observation station data, covering a specific geographic region and time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forecastRegion: str(),
    forecastDate: ts(),
    temperatureCelsius: dbl(),
    precipitationProbability: dbl(),
    windSpeedKph: dbl(),
    weatherCondition: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenkiAppView = defineObject({
  apiName: "TenkiAppView",
  displayName: "App View",
  pluralDisplayName: "App Views",
  description: "A rendered view of the weather application displaying forecast data, station information, and UI state for a specific deployment target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewName: str(),
    targetPlatform: str(),
    isMounted: bool(),
    mountedAt: ts(),
    componentPath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppBuildArtifact = defineObject({
  apiName: "AppBuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "A compiled build artifact produced by the shadow-cljs pipeline, representing a deployable version of the weather application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildVersion: str(),
    buildStatus: str(),
    triggeredBy: str(),
    artifactSizeBytes: int(),
    builtAt: ts(),
    isPromoted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaRelease = defineObject({
  apiName: "KotodamaRelease",
  displayName: "Kotodama Release",
  pluralDisplayName: "Kotodama Releases",
  description: "A governed release record in the Kotodama system that tracks the lifecycle of a software release from draft through validation to deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseVersion: str(),
    releaseStatus: str(),
    approvedAt: ts(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForecastSourceStation = defineObject({
  apiName: "ForecastSourceStation",
  displayName: "Forecast Source Station",
  pluralDisplayName: "Forecast Source Stations",
  description: "A record linking a specific observation station to a forecast, indicating which station's data was used as input for forecast generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dataWeight: dbl(),
    dataFreshnessHours: int(),
    isPrimarySource: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationProvidesForecast = defineLink({
  apiName: "stationProvidesForecast",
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
      apiName: "sourceStations",
      displayName: "sourceStations",
      pluralDisplayName: "sourceStations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkForecastDisplayedIn = defineLink({
  apiName: "forecastDisplayedIn",
  one: {
    object: objTenkiForecast,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenkiAppView,
    metadata: {
      apiName: "forecast",
      displayName: "forecast",
      pluralDisplayName: "forecast",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildPromotesRelease = defineLink({
  apiName: "buildPromotesRelease",
  one: {
    object: objAppBuildArtifact,
    metadata: {
      apiName: "releases",
      displayName: "releases",
      pluralDisplayName: "releases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaRelease,
    metadata: {
      apiName: "buildArtifact",
      displayName: "buildArtifact",
      pluralDisplayName: "buildArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseDeploysView = defineLink({
  apiName: "releaseDeploysView",
  one: {
    object: objKotodamaRelease,
    metadata: {
      apiName: "deployedViews",
      displayName: "deployedViews",
      pluralDisplayName: "deployedViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenkiAppView,
    metadata: {
      apiName: "release",
      displayName: "release",
      pluralDisplayName: "release",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceStationFeedsForecast = defineLink({
  apiName: "sourceStationFeedsForecast",
  one: {
    object: objForecastSourceStation,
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
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tenkiWeatherForecastToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tenkiWeatherForecastGovernedRecords",
      displayName: "tenkiWeatherForecastGovernedRecords",
      pluralDisplayName: "tenkiWeatherForecastGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationStation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tenkiWeatherForecastToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tenkiWeatherForecastDomainItems",
      displayName: "tenkiWeatherForecastDomainItems",
      pluralDisplayName: "tenkiWeatherForecastDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationStation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeactivateStation = defineCreateObjectAction({
  objectType: objObservationStation,
  apiName: "deactivate-station",
  displayName: "Deactivate Station",
  description: "Sets the isActive property to false, removing the station from active forecast data collection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    stationName: reqStr(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishForecast = defineCreateObjectAction({
  objectType: objTenkiForecast,
  apiName: "publish-forecast",
  displayName: "Publish Forecast",
  description: "Sets isPublished to true, making the forecast available for display in app views.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    forecastRegion: reqStr(),
    forecastDate: reqTs(),
    temperatureCelsius: reqDbl(),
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
  displayName: "Mount App View",
  description: "Sets isMounted to true and records the mountedAt timestamp, activating the view for users.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewName: reqStr(),
    targetPlatform: reqStr(),
    isMounted: reqBool(),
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
  description: "Creates a new build artifact record with buildStatus set to building and records the triggering entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildVersion: reqStr(),
    buildStatus: reqStr(),
    triggeredBy: reqStr(),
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
  description: "Advances the releaseStatus from approved to deployed and records the deployedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    releaseStatus: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveRelease = defineCreateObjectAction({
  objectType: objKotodamaRelease,
  apiName: "archive-release",
  displayName: "Archive Release",
  description: "Sets the releaseStatus to archived, removing the release from active deployment pipelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    releaseStatus: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
