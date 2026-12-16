# Bear

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Native Build

## When to use it

Record compiler invocations for projects that do not emit a compile database.

## Try it on a local example

Capture a two-file scratch Make build and check compile_commands.json names both files and their include flags.

## Limits and tradeoffs

Only records actual compiler calls; a no-op build may produce incomplete data.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/rizsotto/Bear).
