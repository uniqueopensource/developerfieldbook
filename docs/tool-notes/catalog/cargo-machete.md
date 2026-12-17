# cargo-machete

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Rust

## When to use it

Find potentially unused dependencies in Rust projects before trimming manifests.

## Try it on a local example

Add one intentionally unreferenced dependency to a disposable crate, inspect the report, and verify tests pass after removal.

## Limits and tradeoffs

Custom build and macro usage can require false-positive exceptions.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/bnjbvr/cargo-machete).
