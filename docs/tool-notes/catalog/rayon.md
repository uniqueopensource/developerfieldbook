# Rayon

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Rust

## When to use it

Parallelize independent work over Rust collections when measurement justifies it.

## Try it on a local example

Sum squares of deterministic fixture data with sequential and parallel iterators and check the same total before profiling.

## Limits and tradeoffs

Small jobs may be slower in parallel; avoid shared mutable work.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/rayon-rs/rayon).
