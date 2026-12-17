# Circuit breaker pattern

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Stop repeated calls to a failing dependency so it has time to recover and callers fail predictably.

## Try it on a local example

Use a disposable local mock that fails three requests, then verify the next calls are skipped until the simulated recovery interval.

## Limits and tradeoffs

Do not use it instead of clear timeouts, monitoring and safe retry behavior.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker).
