# Anti-corruption layer

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Translate between incompatible models without leaking legacy conventions through new code.

## Try it on a local example

Wrap a toy legacy record with an adapter, convert its unusual date string to the new representation, and check unexpected input is reported.

## Limits and tradeoffs

A layer introduces translation maintenance and should be justified by real model differences.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer).
