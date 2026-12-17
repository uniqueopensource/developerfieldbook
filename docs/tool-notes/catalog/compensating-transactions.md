# Compensating transactions

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Reverse or offset selected completed steps when a later step of a distributed workflow fails.

## Try it on a local example

In a toy booking workflow, return a reserved slot after a fabricated confirmation failure and verify repeating compensation does not free it twice.

## Limits and tradeoffs

Some actions cannot be fully undone; design explicit human handling for residual effects.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction).
