# Prometheus Alertmanager

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Monitoring

## When to use it

Groups, inhibits and routes alerts after they are evaluated.

## Try it on a local example

Use a loopback-only test receiver and send two synthetic alerts with the same group label, then confirm one group.

## Limits and tradeoffs

Routing changes should always be tested to avoid missing notifications.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/prometheus/alertmanager).
