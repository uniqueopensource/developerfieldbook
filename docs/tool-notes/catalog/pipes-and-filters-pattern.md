# Pipes and filters pattern

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Compose processing stages with stable inputs and outputs so individual steps can be adapted independently.

## Try it on a local example

Run a fabricated report through parse, validate and summarize steps, and swap the summarizer without changing the first two test fixtures.

## Limits and tradeoffs

Pipeline flexibility can add communication and debugging overhead when stages are tiny or tightly coupled.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/pipes-and-filters).
