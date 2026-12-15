# Inspect a local SQLite export without another server

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../apps-data.md)

## First exercise

[sqlite-utils](https://sqlite-utils.datasette.io/): Import a small synthetic CSV into a throwaway database, then compare row counts and types.

## Verify what happened

Check values like 0007, nulls, and empty strings explicitly so import convenience doesn't hide data changes.
