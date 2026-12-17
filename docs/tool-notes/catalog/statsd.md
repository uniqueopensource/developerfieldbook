# StatsD

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Monitoring

## When to use it

Aggregates counters, timings and gauges sent by applications.

## Try it on a local example

Send five local fixture events to a loopback listener and verify the flushed counter matches.

## Limits and tradeoffs

UDP deployments may drop events under load.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/statsd/statsd).
