# Saga pattern

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Coordinate a sequence of local transactions while exposing recovery actions for incomplete workflows.

## Try it on a local example

Model a fictional stock reservation and notification, inject a local second-step failure, and verify compensation returns the reservation to its original state.

## Limits and tradeoffs

Cross-service state coordination introduces ordering and observability complexity.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga).
