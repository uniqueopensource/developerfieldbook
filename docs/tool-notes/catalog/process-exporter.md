# Process Exporter

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Monitoring

## When to use it

Exports Prometheus metrics grouped by process identity.

## Try it on a local example

Create a fixture process group and check its local process-count metric returns to baseline after exit.

## Limits and tradeoffs

Careful grouping is needed to avoid combining unrelated programs.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/ncabatoff/process-exporter).
