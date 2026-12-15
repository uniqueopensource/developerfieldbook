# Find missing or unused Python dependency declarations

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../package-choices.md)

## First exercise

[deptry](https://deptry.com/): Use a sample package with one import missing from its dependency metadata and one dependency declared but never imported.

## Verify what happened

Inspect diagnostics before removing packages. Dynamic imports and optional extras may need a narrow documented exception.
