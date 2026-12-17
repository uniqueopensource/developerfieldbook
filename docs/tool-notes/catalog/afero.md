# Afero

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Go

## When to use it

Swap OS and in-memory file systems in Go when testing local file workflows.

## Try it on a local example

Write a fixture report to the memory-backed filesystem, read it back, and check no real file was created.

## Limits and tradeoffs

In-memory tests do not prove OS permissions or symlink behavior.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/spf13/afero).
