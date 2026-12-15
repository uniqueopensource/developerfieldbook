# Record what actually shipped

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../quality.md)

| Need | Tool | First check |
| --- | --- | --- |
| Generate an inventory from a built artifact | [Syft](https://github.com/anchore/syft) | Scan a small artifact you own with known dependencies. Compare the generated inventory to what was packaged, not just what is declared in the source manifest. |
| Share inventory using a documented interchange format | [CycloneDX tools](https://cyclonedx.org/tool-center/) | Confirm your inventory imports into the consumer that needs it. Check package identifiers and the version field on a known dependency. |

An inventory helps people identify dependencies and their versions; it does not prove that an artifact is secure or that every bundled component was found.
