# Health endpoint monitoring

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Check a service’s ability to respond and distinguish basic process health from dependency readiness.

## Try it on a local example

Run a local service with a toy dependency, simulate that dependency being unavailable, and verify the intended readiness response changes.

## Limits and tradeoffs

Health responses should not expose sensitive platform or dependency details to untrusted viewers.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring).
