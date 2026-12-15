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

## A first data project that catches real errors

Make two fake weekly stock CSVs. Read both, map SKU and Item Code to one ID field, treat IDs as text, reject duplicates, and show file and row on failures. Check totals on a clean batch and confirm a failing batch never overwrites the last good export. Compare row count and total before and after. Document how to run this on fake inputs, without a cloud service.

## A first app that survives install and update

Start with one flow: select a file, inspect results, then save a copy. Test cancel, an unreadable file, large text scale, a small window, and offline behavior. Report permission requirements in plain language. On mobile, test rotation/background-and-return and an older supported device. On desktop, try a fresh install and an update without overwriting user settings. Follow the [store release checklist](deployment.md#desktop-and-mobile-releases).

## Rehearse schema changes before using a shared database

| Need | Tool | First check |
| --- | --- | --- |
| Version handwritten SQL changes with explicit verification | [Sqitch](https://sqitch.org/docs/manual/sqitch-verify/) | On a disposable database, deploy a change adding a table, then verify that the expected columns exist. The verification script must assert what matters; a completed deploy alone is not enough. |
| Flag dangerous operations before they reach the deployment step | [Atlas migration lint](https://atlasgo.io/versioned/lint) | Use an isolated development database matching the target dialect. Try a proposed column drop on a toy schema and inspect the lint report. Check database and plan support for the analyzers you need. |

Use synthetic rows to rehearse a backup restore and an application rollback. A rollback script can recreate a dropped column, but it cannot recover the original values unless they were preserved.
