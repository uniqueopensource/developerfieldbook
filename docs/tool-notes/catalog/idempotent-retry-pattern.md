# Idempotent Retry pattern

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Retry selected transient failures while protecting workloads from unbounded repeated attempts.

## Try it on a local example

Simulate one temporary failure in a local fixture and verify a bounded retry succeeds once without repeating a state-changing action.

## Limits and tradeoffs

Permanent failures and non-idempotent operations need different handling; use limits and backoff with care.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry).
