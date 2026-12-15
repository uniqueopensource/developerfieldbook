# Review possible dead Python code conservatively

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../languages.md)

## First exercise

[Vulture](https://github.com/jendrikseipp/vulture): Run the tool on a sample module with one deliberately unused function and one callback invoked indirectly.

## Verify what happened

Verify candidates against tests and registrations before deleting anything. A static warning is not proof that a framework never calls the function.
