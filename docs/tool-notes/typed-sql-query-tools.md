# Keep SQL visible while checking query types

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../apps-data.md)

| Need | Tool | First check |
| --- | --- | --- |
| Build queries in TypeScript | [Kysely](https://kysely.dev/docs/intro) | Create a typed schema for a demo orders table. Verify the type check rejects a wrong column name, then run the correct query against a disposable database. |
| Use Java with database-aware query construction | [jOOQ](https://www.jooq.org/doc/latest/manual/) | Generate or define the table model for a small schema and compare generated SQL with the expected join. Check edition and dialect coverage before adoption. |

A type-safe query can still return the wrong rows. Test empty results and duplicate keys in a real database fixture and check null behavior.
