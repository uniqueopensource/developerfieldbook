# Choose how a background workflow should survive interruption

[Toolkit home](../../README.md) · [All chapters](../README.md) · [Related guide](../system-design.md)

| Need | Tool | First check |
| --- | --- | --- |
| Publish application events behind a component API | [Dapr pub/sub](https://docs.dapr.io/developing-applications/building-blocks/pubsub/pubsub-overview/) | Send a synthetic report-ready event, restart the consumer, then verify repeat deliveries do not repeat the user-visible effect. |
| Keep workflow state across worker restarts | [Temporal](https://temporal.io/blog/what-is-durable-execution) | Start a short test workflow that has two steps. Restart the worker between them and confirm the final state is reached once. |

A broker interface and a durable workflow solve different problems. Write down when a side effect is safe to retry, even with workflow tracking.
