# Build a firmware example before choosing hardware

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../languages.md)

| Need | Tool | First check |
| --- | --- | --- |
| Manage board builds from an editor | [PlatformIO](https://docs.piolabs.com/guides/ide/vscode) | Compile one sample for a board you own without flashing it. Record the exact board identifier, framework, and compiler packages. |
| Try an RTOS application on a simulator | [Zephyr](https://docs.zephyrproject.org/latest/develop/getting_started/index.html) | Follow an official sample for a supported emulated board. Confirm the expected console output before adding drivers or hardware. |

A successful compile does not prove the firmware works on hardware. Verify the board revision and pin assignments before any real deployment.
