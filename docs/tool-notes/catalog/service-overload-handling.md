# Service overload handling

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Reliability

## When to use it

Keep a service useful when demand exceeds what it can handle.

## Try it on a local example

In a disposable simulation, increase synthetic load past a fixed limit and verify the service fails predictably instead of building an unlimited queue.

## Limits and tradeoffs

Any shedding policy needs decisions about fairness and critical work.

For current setup instructions, supported versions, and terms, see the [official source](https://sre.google/sre-book/handling-overload/).
