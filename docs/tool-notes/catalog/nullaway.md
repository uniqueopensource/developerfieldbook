# NullAway

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** JVM

## When to use it

Enforce nullability assumptions during Java compilation when integrating Error Prone.

## Try it on a local example

Compile a tiny method that dereferences a nullable fixture, add an explicit guard, and confirm the warning disappears.

## Limits and tradeoffs

Requires Error Prone and configuration for the chosen Java packages.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/apache/nullaway).
