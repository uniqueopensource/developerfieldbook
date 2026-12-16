# Polly

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** .NET

## When to use it

Compose bounded retry and resilience policies for .NET calls.

## Try it on a local example

Use an in-memory operation that fails once and then succeeds; verify exactly two calls under a configured retry policy.

## Limits and tradeoffs

Retries should not silently repeat irreversible actions.

For current setup instructions, supported versions, and terms, see the [official source](https://www.pollydocs.org/).
