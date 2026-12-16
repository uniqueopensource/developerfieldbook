# thiserror

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Rust

## When to use it

Derive readable Rust error types for libraries with several named failure modes.

## Try it on a local example

Define an invalid-input error in a toy crate and compare its formatted message with a fixed expectation.

## Limits and tradeoffs

Design errors deliberately; deriving the display implementation does not handle failures.

For current setup instructions, supported versions, and terms, see the [official source](https://docs.rs/thiserror/).
