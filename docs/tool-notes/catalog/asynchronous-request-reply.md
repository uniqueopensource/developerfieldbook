# Asynchronous request-reply

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Architecture

## When to use it

Support long work without blocking the caller’s initial request for the full time.

## Try it on a local example

Start a toy report task, model a request identifier, then poll a local status endpoint until the fabricated result is ready.

## Limits and tradeoffs

Polling adds traffic and needs cancellation, retention, and visibility choices.

For current setup instructions, supported versions, and terms, see the [official source](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply).
