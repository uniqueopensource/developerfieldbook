# Strangler Fig migration

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Replace a legacy system in increments rather than rewriting it in one cutover.

## Try it on a local example

In a toy app, route one safe report path to a new module and leave two unchanged paths using the old code; verify all three outputs.

## Limits and tradeoffs

Running both versions introduces temporary complexity; plan the point at which the old implementation is retired.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig).
