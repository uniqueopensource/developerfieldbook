# Bazel

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Native Build

## When to use it

Build and test projects with explicit dependencies when reproducibility matters.

## Try it on a local example

Declare a tiny library and test target and verify a change to an unrelated file does not invalidate the test target.

## Limits and tradeoffs

Cache behavior depends on hermetic inputs and properly declared toolchains.

For current setup instructions, supported versions, and terms, see the [official source](https://bazel.build/).
