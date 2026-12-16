# Canary release analysis

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Reliability

## When to use it

Expose a small part of traffic to a new version and compare it to a control before promotion.

## Try it on a local example

Route fictional requests to baseline and candidate versions, calculate per-group error rates, and write a measured rollback condition.

## Limits and tradeoffs

Small samples, skewed traffic and immature metrics can hide real regression.

For current setup instructions, supported versions, and terms, see the [official source](https://sre.google/workbook/canarying-releases/).
