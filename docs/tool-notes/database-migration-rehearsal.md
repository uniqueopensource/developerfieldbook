# Rehearse schema changes before using a shared database

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../apps-data.md)

| Need | Tool | First check |
| --- | --- | --- |
| Version handwritten SQL changes with explicit verification | [Sqitch](https://sqitch.org/docs/manual/sqitch-verify/) | On a disposable database, deploy a change adding a table, then verify that the expected columns exist. The verification script must assert what matters; a completed deploy alone is not enough. |
| Flag dangerous operations before they reach the deployment step | [Atlas migration lint](https://atlasgo.io/versioned/lint) | Use an isolated development database matching the target dialect. Try a proposed column drop on a toy schema and inspect the lint report. Check database and plan support for the analyzers you need. |

Use synthetic rows to rehearse a backup restore and an application rollback. A rollback script can recreate a dropped column, but it cannot recover the original values unless they were preserved.
