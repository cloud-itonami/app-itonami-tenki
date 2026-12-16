<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tenki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tenki-v1`
- **Display Name**: Tenki Weather Forecast Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tenkiWeatherForecastToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tenkiWeatherForecastToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ObservationStation` (PK: `entityId`) — A physical weather observation station that records environmental measurements and feeds data into the forecast pipeline.
- `TenkiForecast` (PK: `entityId`) — A generated weather forecast record produced from observation station data, covering a specific geographic region and time window.
- `TenkiAppView` (PK: `entityId`) — A rendered view of the weather application displaying forecast data, station information, and UI state for a specific deployment target.
- `AppBuildArtifact` (PK: `entityId`) — A compiled build artifact produced by the shadow-cljs pipeline, representing a deployable version of the weather application.
- `KotodamaRelease` (PK: `entityId`) — A governed release record in the Kotodama system that tracks the lifecycle of a software release from draft through validation to deployment.
- `ForecastSourceStation` (PK: `entityId`) — A record linking a specific observation station to a forecast, indicating which station's data was used as input for forecast generation.
