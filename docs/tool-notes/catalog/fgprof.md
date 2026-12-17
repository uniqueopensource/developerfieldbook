# fgprof

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Debugging

## When to use it

Profiles elapsed time spent running or waiting in Go applications.

## Try it on a local example

Run a local workload with a short sleep and verify the profile shows the waiting function.

## Limits and tradeoffs

Short runs or coarse sampling can obscure where time is actually spent.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/felixge/fgprof).
