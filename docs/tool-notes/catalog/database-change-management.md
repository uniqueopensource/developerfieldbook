# Database change management

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Delivery

## When to use it

Review and test versioned database changes alongside code.

## Try it on a local example

Add an optional column to a toy database and check that the old and new sample readers work before removing any data.

## Limits and tradeoffs

Rollback is not always possible for destructive migrations; backup and forward fixes may be needed.

For current setup instructions, supported versions, and terms, see the [official source](https://dora.dev/capabilities/database-change-management/).
