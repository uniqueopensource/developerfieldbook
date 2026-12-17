# Periodic pipeline design

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Reliability

## When to use it

Plan reliable processing for recurring or continuously delivered data.

## Try it on a local example

Give a toy daily import two days of test CSVs and a duplicate batch; verify a replay does not double-count rows.

## Limits and tradeoffs

Batch and streaming models have different delay and cost tradeoffs; select the simplest model matching the need.

For current setup instructions, supported versions, and terms, see the [official source](https://sre.google/sre-book/data-processing-pipelines/).
