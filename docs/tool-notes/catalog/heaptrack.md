# Heaptrack

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Debugging

## When to use it

Collects native Linux heap allocation traces.

## Try it on a local example

Allocate and intentionally retain a synthetic local buffer, then identify its allocation call site.

## Limits and tradeoffs

Instrumentation changes runtime overhead and is not a leak detector in every workload.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/KDE/heaptrack).
