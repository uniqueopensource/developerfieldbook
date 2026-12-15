# Move an expensive task off the page's main thread

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../web.md)

## Try it on a small project

[Comlink](https://github.com/GoogleChromeLabs/comlink). Pass a synthetic dataset to a worker and check the UI remains responsive while it processes. Verify error delivery when the task fails and compare the overhead on small inputs.

## Verify the result

Try a cancellation or error case as well as a successful result. Return only the result the UI needs, and compare a small payload with a larger one before making a worker the default.
