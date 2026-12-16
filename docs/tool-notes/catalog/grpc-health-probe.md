# gRPC Health Probe

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Monitoring

## When to use it

Checks the standard gRPC health endpoint from a command line.

## Try it on a local example

Toggle a local fixture service between serving and not serving, then verify the returned exit code.

## Limits and tradeoffs

Only services implementing the expected health API can be checked.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/grpc-ecosystem/grpc-health-probe).
