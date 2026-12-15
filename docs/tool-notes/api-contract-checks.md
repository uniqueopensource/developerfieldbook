# Check both the API description and its consumers

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../web.md)

| If you want to catch... | Start with | Try this first |
| --- | --- | --- |
| Missing rules or documentation in an OpenAPI file | [Redocly CLI lint](https://redocly.com/docs/cli/commands/lint) | Run it against a sample specification with a rule requiring an operation ID; add the ID and rerun. Lint checks the description, not the live response. |
| A response change that breaks an actual client | [Pact](https://docs.pact.io/getting_started/how_pact_works) | Write a consumer test for a report response containing reportId and status. Verify the contract against the provider in CI. Remove a field the client relies on and confirm verification fails. |

Use both when they answer different questions. Avoid treating a clear example or a generated mock as proof that the deployed endpoint behaves the same way.
