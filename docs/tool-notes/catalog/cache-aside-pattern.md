# Cache-aside pattern

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Load application data into a cache on demand while keeping an authoritative store.

## Try it on a local example

Simulate two reads of the same fixture, verify only the first fetches from storage, and show when an updated source becomes visible.

## Limits and tradeoffs

A stale cache may be unacceptable for some business decisions; define consistency and invalidation needs.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside).
