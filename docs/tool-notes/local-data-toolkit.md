# Process small datasets locally

[Tool notes](README.md) · [Related guide](../apps-data.md)

Pick a tool based on whether the data fits in memory, must be queried repeatedly, or needs to be validated before analysis.

| Tool | Platform | Try it for | Cost or practical limit |
| --- | --- | --- | --- |
| [Miller](https://miller.readthedocs.io/) | Command line, CSV and JSON | Filter and group records without writing an application. | Open-source executable; test quoted fields and line breaks. |
| [qsv](https://github.com/dathere/qsv) | Command line, CSV | Profile field names and produce frequency counts on a local file. | Open-source executable; verify optional features in the installed build. |
| [ibis](https://ibis-project.org/) | Python with supported data backends | Express a group-by once and compare results across two backends. | Open-source library; backend infrastructure can have separate costs. |
| [ConnectorX](https://github.com/sfu-db/connector-x) | Python and Rust | Load a controlled query result into a dataframe in a local test. | Open-source library; supported databases and partitioning differ. |
| [Data Wrangler](https://code.visualstudio.com/docs/datascience/data-wrangler) | VS Code, Python workflow | Preview a cleanup and review the generated Python code before running it. | Check extension terms; keep private datasets local and review sharing settings. |
| [Vaex](https://vaex.io/docs/) | Python, dataframe library | Explore a converted local dataset without loading every row eagerly. | Open-source library; check support for your Python version and file formats. |
| [OpenRefine](https://openrefine.org/docs) | Local desktop workflow with browser UI | Cluster spelling variations, then inspect changes before applying them. | Open-source project; external reconciliation services have independent terms. |

## First exercise

Use a synthetic CSV with one blank amount, one bad date and one duplicate ID. Keep the original file untouched. Confirm that your documented cleaning rule produces the same row count and totals on a clean rerun.

Official links checked: 2026-12-16. Verify licenses, platform support, and hosted terms before committing to a tool.
