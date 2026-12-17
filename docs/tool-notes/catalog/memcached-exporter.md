# Memcached Exporter

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Monitoring

## When to use it

Exposes Prometheus metrics for Memcached status counters.

## Try it on a local example

Populate a local fixture cache with one hit and one miss and confirm both counters increment.

## Limits and tradeoffs

The metrics describe cache behavior, not the underlying durable datastore.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/prometheus/memcached_exporter).
