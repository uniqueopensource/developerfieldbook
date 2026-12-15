# Pick configuration locations consistently across platforms

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../setup.md)

## Try it on a small project

[platformdirs](https://platformdirs.readthedocs.io/). Print the config and cache paths for a toy app on two operating systems. Test a disposable folder override without writing settings into the installation directory.

## Verify the result

Keep user settings separate from data that can be deleted and regenerated. In the test, remove only the temporary cache and confirm the app rebuilds it without losing the user's settings.
