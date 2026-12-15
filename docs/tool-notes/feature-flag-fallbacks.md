# Keep a feature switch reversible

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../deployment.md)

| Need | Tool | First check |
| --- | --- | --- |
| Evaluate flags through a common SDK interface | [OpenFeature](https://openfeature.dev/docs/reference/intro/) | Use a local test provider and verify that a missing flag returns the default you intended. |
| Manage feature flags and rollout rules centrally | [Unleash](https://docs.getunleash.io/) | Set one demo flag for a test group and confirm that two sample accounts see different states. Turn it off and verify they return to the previous behavior. |

Use a feature flag to choose behavior, not to authorize access. Give each temporary flag an owner and a date for removal.
