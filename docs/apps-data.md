# Data, mobile and desktop projects

[Fieldbook home](../README.md) · [All guides](README.md)

| Job | Start with | When to move up |
| --- | --- | --- |
| Read a CSV and write a report | Python csv or [pandas](https://pandas.pydata.org/docs/) | [DuckDB](https://duckdb.org/docs/) for SQL across local files; PostgreSQL if multiple users need durable shared data. |
| Make charts and dashboards | [Plotly](https://plotly.com/python/) or [Power BI](https://www.microsoft.com/power-platform/products/power-bi/pricing) | Desktop authoring, hosted sharing, scheduled refresh and collaboration are different costs. |
| Local database | [SQLite](https://sqlite.org/docs.html) | Choose managed or self-hosted [PostgreSQL](https://www.postgresql.org/docs/) when architecture calls for a server. |
| Native Android | [Android Studio](https://developer.android.com/studio), Kotlin, Compose | Test on a real device. Store testing and approval policies are separate. |
| Native iOS | [Xcode](https://developer.apple.com/xcode/), [SwiftUI](https://developer.apple.com/xcode/swiftui/) | A supported Mac and compatible SDK are needed; review account terms before release. |
| Cross-platform mobile | [Flutter](https://docs.flutter.dev/) or [React Native](https://reactnative.dev/docs/getting-started) | Platform-specific signing, accessibility and package support still apply. |
| Desktop utility | [.NET Windows desktop](https://learn.microsoft.com/en-us/dotnet/desktop/), [Tauri](https://v2.tauri.app/start/) or [Electron](https://www.electronjs.org/docs/latest/) | Compare installer size, target OS, updates and stability on smaller screens. |

## Check rerun behavior in a Python dashboard

[Streamlit](https://docs.streamlit.io/). Make a small synthetic CSV summary with a date filter and a download. Change the filter twice and confirm the export matches the visible result rather than a stale cached run. Use local test credentials and synthetic files.

## Exchange typed tables without relying on CSV inference

[Apache Arrow IPC](https://arrow.apache.org/docs/python/ipc.html) can preserve an explicit table schema for a handoff between compatible programs. Use it when an intermediate file is losing types on import, not merely because it is newer than CSV.

Try a fixture with identifier `0007` stored as text, one null quantity, and a timezone-aware timestamp. Write and read it with the consumers you support, then compare schema and values. If another team only has a spreadsheet, keep a separate CSV export and document its import types.

## Build a data report from a synthetic dataset

[Observable Framework](https://observablehq.github.io/framework/). Create one chart with a small fixture, build the static output, and open the result without the dev server. Inspect the published files to ensure all embedded data is intentionally public.

## A first data project that catches real errors

Make two fake weekly stock CSVs. Read both, map SKU and Item Code to one ID field, treat IDs as text, reject duplicates, and show file and row on failures. Check totals on a clean batch and confirm a failing batch never overwrites the last good export. Compare row count and total before and after. Document how to run this on fake inputs, without a cloud service.

## A first app that survives install and update

Start with one flow: select a file, inspect results, then save a copy. Test cancel, an unreadable file, large text scale, a small window, and offline behavior. Report permission requirements in plain language. On mobile, test rotation/background-and-return and an older supported device. On desktop, try a fresh install and an update without overwriting user settings. Follow the [store release checklist](deployment.md#desktop-and-mobile-releases).


## Add embedded search to a local application

[SQLite FTS5](https://www.sqlite.org/fts5.html). Index a dozen synthetic notes. Verify a phrase match, no match, then deletion and update. Confirm the SQLite library that ships with your app supports the extension.

## Choose a chart tool you can share with another developer

| Need | Tool | Small test |
| --- | --- | --- |
| A declarative chart specification that another app can render | [Vega-Lite](https://vega.github.io/vega-lite/) | Make a JSON bar-chart spec for monthly counts with one missing value. Check missing and zero values are presented differently. |
| Build a chart inside a JavaScript notebook or page | [Observable Plot](https://observablehq.github.io/plot/) | Chart the same fixture with axis units and a readable measure label, then resize the output to see whether labels overlap. |

Before adding animation, make the chart understandable in a static screenshot and provide a table or summary for readers who cannot interact with it.

## Catch coordinate and data problems before publishing a map

| Need | Tool | First check |
| --- | --- | --- |
| Inspect or convert geographic data through a repeatable command | [GDAL](https://gdal.org/en/stable/) | Convert a tiny public test layer into a supported output format, then compare feature count and coordinate reference metadata. |
| Examine map layers and rows visually | [QGIS](https://docs.qgis.org/latest/en/docs/user_manual/) | Overlay two public layers and verify a known landmark lines up. Check both the stored and display projections before editing geometry. |

Use synthetic or public coordinates for practice. Comparing points without a consistent reference system can produce an apparently plausible but wrong map.

## Data quality and publishing tools

| Need | Tool | First useful check |
| --- | --- | --- |
| Inspect a CSV before loading SQL | [csvkit](https://csvkit.readthedocs.io/en/latest/) | Review column names, row counts and blank values. Treat product or account IDs as text and verify leading zeros survive. |
| Share a browsable dataset | [Datasette](https://docs.datasette.io/en/stable/) | Open a small synthetic SQLite file locally. Check which tables, rows and metadata are visible before hosting or sharing anything. |
| Apply reusable data rules | [Great Expectations Core](https://docs.greatexpectations.io/docs/home/) | Start with one required-field and one uniqueness check. Fail the pipeline on a known bad fixture and confirm error output does not expose private values. |
| Transform data with versioned SQL | [dbt](https://docs.getdbt.com/) | Build one staging model plus one report against a supported database. Add a not-null or unique test and compare totals to the raw data. Hosted plans and warehouse use may cost extra. |

Start with one weekly report. Save a deliberately broken input and make sure it is rejected before the last successful export gets replaced.

## Describe tabular data before handing it over

[Frictionless](https://framework.frictionlessdata.io/). Define a small table schema with a required field and a type. Validate clean and broken CSV fixtures and confirm the report points to the relevant row.

### Practical tool notes

- [Process small datasets locally](tool-notes/local-data-toolkit.md)
