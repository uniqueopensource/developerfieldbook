# Golden paths for safe change

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Reliability

## When to use it

Choose configuration shapes that make ordinary changes easy to check and reverse.

## Try it on a local example

Create a toy configuration fixture with an invalid field and show that local validation catches it before the sample change is applied.

## Limits and tradeoffs

A configuration interface can become harder to understand if it exposes every possible outcome.

For current setup instructions, supported versions, and terms, see the [official source](https://sre.google/workbook/configuration-design/).
