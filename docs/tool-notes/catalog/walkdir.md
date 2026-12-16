# walkdir

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Rust

## When to use it

Traverse directory trees when a Rust utility needs to process local files.

## Try it on a local example

Build a temporary folder tree and verify filtering returns exactly two fixture text files without following symlinks.

## Limits and tradeoffs

Handle traversal errors and symlinks explicitly.

For current setup instructions, supported versions, and terms, see the [official source](https://docs.rs/walkdir/).
