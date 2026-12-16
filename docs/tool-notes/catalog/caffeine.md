# Caffeine

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** JVM

## When to use it

Cache repeated local computations with bounded size and expiration.

## Try it on a local example

Read the same fixture key twice and assert your supplier runs only once before invalidation.

## Limits and tradeoffs

Caches are process-local; choose bounds and invalidation explicitly.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/ben-manes/caffeine).
