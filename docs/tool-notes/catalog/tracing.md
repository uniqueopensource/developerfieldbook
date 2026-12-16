# tracing

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Rust

## When to use it

Add structured events and spans when running Rust tasks needs contextual logs.

## Try it on a local example

Wrap two fixture operations in named spans and assert the local subscriber records the expected operation labels.

## Limits and tradeoffs

Avoid sensitive span fields; subscriber setup determines what is recorded.

For current setup instructions, supported versions, and terms, see the [official source](https://docs.rs/tracing/).
