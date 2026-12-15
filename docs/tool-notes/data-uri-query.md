# Read a small local dataset using a SQL engine

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../apps-data.md)

## Try it on a small project

[DataFusion](https://datafusion.apache.org/). Query a tiny Parquet fixture and verify the same totals, missing values, and data types through two queries. Separate file reading and query performance when recording results.

## Verify the result

Try a cross-check using a CSV that contains the same rows. Compare values and column types before timing either format. Use enough input to distinguish setup overhead from query execution, and report both timing and the fixture size.
