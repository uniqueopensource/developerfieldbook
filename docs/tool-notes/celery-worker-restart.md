# Verify background jobs across a worker restart

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../deployment.md)

[Celery](https://docs.celeryq.dev/en/stable/). Send a synthetic job to a disposable broker and make it fail once. Confirm the retry budget is respected and the final output is recorded only once. Do not run the exercise with production credentials.
