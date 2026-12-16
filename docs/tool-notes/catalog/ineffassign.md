# ineffassign

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Maintainability

## When to use it

Reports Go assignments whose values are overwritten without being read.

## Try it on a local example

Add an overwritten assignment to a toy counter and verify exactly one finding goes away after removing it.

## Limits and tradeoffs

It focuses on assignments and is not a general dead-code detector.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/gordonklaus/ineffassign).
