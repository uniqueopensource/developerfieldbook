# Event sourcing pattern

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Store state changes as events and reconstruct state from them when history is central to the design.

## Try it on a local example

Replay three synthetic inventory-change events to calculate final quantity and compare it against an independently calculated expected result.

## Limits and tradeoffs

Schema evolution, replay cost and retention rules make this a poor default for simple mutable settings.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing).
