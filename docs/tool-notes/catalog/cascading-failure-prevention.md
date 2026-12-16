# Cascading failure prevention

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Reliability

## When to use it

Understand how retries, dependencies and overload can amplify a local failure.

## Try it on a local example

Simulate a local dependency timeout and compare request counts before and after adding a retry limit; the bounded version should stop amplification.

## Limits and tradeoffs

Do not run deliberate fault exercises against production without explicit governance.

For current setup instructions, supported versions, and terms, see the [official source](https://sre.google/sre-book/addressing-cascading-failures/).
