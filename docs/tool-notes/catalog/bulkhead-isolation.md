# Bulkhead isolation

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Contain faults by separating resource pools for different workloads.

## Try it on a local example

Give two simulated queues independent worker limits and fill one queue; verify the other still completes its sample work.

## Limits and tradeoffs

Isolation adds capacity overhead and may leave some resource pools idle.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead).
