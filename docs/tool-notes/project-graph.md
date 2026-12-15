# Inspect affected packages before running CI

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../setup.md)

## Try it on a small project

[Nx](https://nx.dev/docs/getting-started/intro). Change a leaf package and check the affected graph before selecting tests. Compare it against a full run in a small repository to catch missing dependency edges.

## Verify the result

Try changing a shared utility as a second fixture. Both of its consumers should now be selected. If the graph misses a consumer, use the full test suite until you can declare that connection correctly.
