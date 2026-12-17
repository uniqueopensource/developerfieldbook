# Resilience4j

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** JVM

## When to use it

Add controlled retry, timeout, or circuit-breaker behavior to JVM service calls.

## Try it on a local example

Wrap an in-memory fake service that fails twice, then check that a bounded retry returns its third response.

## Limits and tradeoffs

Retries can amplify load; use limits and idempotent operations.

For current setup instructions, supported versions, and terms, see the [official source](https://resilience4j.readme.io/).
