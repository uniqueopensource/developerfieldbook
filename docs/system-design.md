# System design and computer science foundations

[Toolkit home](../README.md) · [All chapters](README.md)

Design a campus club reporting service. An organizer uploads a CSV, gets a report ID, and checks its status. A repeated request with the same idempotency key must not create a second job. If a new upload fails validation, the last successful report stays available.

Start with one API, a database, and a worker in the same codebase. Keep metadata and job state in the database and keep sample CSVs and reports on disk. Add infrastructure when a measured constraint justifies it.

## Keep architecture diagrams diffable

[D2](https://d2lang.com/tour/intro/). Draw a small request flow, then rename one component and review the source diff. Store editable source alongside exports and verify labels agree with the architecture docs.

## Test the UI before a dependency is ready

| Need | Tool | Small test |
| --- | --- | --- |
| Match requests and return known HTTP fixtures | [WireMock](https://wiremock.org/docs/stubbing/) | Run a stub locally and return separate success and missing-report responses. Verify the client renders both outcomes. |
| Design sample endpoints in a desktop interface | [Mockoon](https://mockoon.com/docs/latest/about/) | Create a report endpoint in a sample environment. Export the definition and ask another developer to run the same fixture. |

Use synthetic payloads and bind the mock for local use. Keep a separate integration check against the real service: a stub proves how the client handles the responses you supplied, not what the service actually returns.

## Check whether parallel Python work is actually faster

[Ray](https://www.ray.io/). Run an independent synthetic batch both serially and locally through a worker pool. Include setup time and memory use; a distributed framework is not automatically faster for small jobs.

## Estimate before building

These are exercise assumptions, not benchmark results. MB and GB use decimal units.

| Assumption | Estimate | What to check |
| --- | --- | --- |
| 2,400 uploads over 8 hours | 0.083 uploads/sec on average | A daily average hides a deadline rush. |
| 600 uploads in the busiest 10 min | 1 upload/sec during that window | Test at peak, not average. |
| 2 MB per upload, kept for 30 days | 144 GB of raw inputs | Add output, backups and overhead separately. |
| A worker takes 2 seconds per report | 0.5 reports/sec; roughly 300 jobs queued during the peak | Roughly 10 minutes to drain after arrivals stop, assuming steady processing. |

Three workers would nominally process 1.5 reports/sec. Measure before relying on that number: disk, CPU, and database access can limit scaling. If report age exceeds its target, consider adding capacity, limiting intake, or changing the promise.

## Put the fundamentals to work

| Foundation | Exercise |
| --- | --- |
| Data structures | Compare all-pairs duplicate detection with a hash set. Double the input and measure time and memory. The first grows quadratically; the set scan takes expected linear time with extra space. |
| Transactions and concurrency | Add a [database unique constraint](https://www.postgresql.org/docs/current/ddl-constraints.html) for account ID plus idempotency key. Write metadata and a job in the same transaction. Same key plus same input gets the existing report ID; reject reuse with different input. |
| HTTP and retries | Queue work and return 202 with a status URL. Keep GET read-only. A response can be lost after the server accepts work; check [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) and [bounded retries](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/). |
| Measurement | Record error rate, oldest queued job age, saturation and completion p95. An upload response can be fast while reports are late. See [Google’s monitoring guide](https://sre.google/sre-book/monitoring-distributed-systems/). |

## Choose a message broker for a job that must finish

| When you need... | Tool | Small test |
| --- | --- | --- |
| A worker queue with explicit acknowledgments | [RabbitMQ](https://www.rabbitmq.com/tutorials/tutorial-two-python) | Start two workers on a disposable queue. Stop one before it acknowledges a job, then verify the other receives it and only one final output exists. |
| Persisted messages with replay on NATS | [NATS JetStream](https://docs.nats.io/concepts/jetstream) | Publish three synthetic events and create a new consumer. Check the replay policy returns the events you expect before setting retention. |

Plan for duplicate deliveries in both exercises. Track an application job ID and check that repeating one job does not replace a valid result.

## Prove the promise locally

- Send two identical submissions at once with one key. Both return the same ID and only one job exists.
- Stop the worker during a synthetic report job and restart it. Verify the queue recovers or marks the job failed after bounded attempts; no partial output replaces the last successful report.
- Submit a file missing a required column. Identify the column without deleting the previous report.
- Feed one synthetic job per second for ten minutes. Compare one worker with three, record queue age and completion p95, and explain the next bottleneck.

Upstream references: [System Design Primer](https://github.com/donnemartin/system-design-primer) for design study and interview examples, and [Every Programmer Should Know](https://github.com/mtdvio/every-programmer-should-know) for a broader foundations reading map. The example, estimates and acceptance cases are original.

## Test a message schema with two client versions

[Protocol Buffers](https://protobuf.dev/getting-started/csharptutorial/) gives teams a shared schema and generated bindings. Use [Buf breaking checks](https://buf.build/docs/breaking/) to compare a proposed schema with a pinned baseline before updating those bindings.

| Mini exercise | Expected result |
| --- | --- |
| Read a message with an added optional field using the old client | Existing fields still read as expected. |
| Propose reusing the field number of a removed field | The compatibility check flags the proposed change under the selected rule set. |

Use both the static check and an old/new client fixture. A successful parse does not guarantee that a changed field still means the same thing to the consumer.

## Pick a diagram that answers one question

| Question | Tool | First exercise |
| --- | --- | --- |
| Who uses the system, and what runs inside it? | [Structurizr DSL](https://docs.structurizr.com/dsl) | Define the organizer and report system once. Draw a context view for the organizer, then a container view with the API, worker, and database. Keep the model in version control rather than copying the same boxes into separate sources. |
| What happens when the same upload arrives twice? | [PlantUML](https://plantuml.com/sequence-diagram) | Draw the organizer, API, database, and worker as participants. Show the first submission creating a job and the second reading its existing ID. Mark the two outcomes so the reviewer can follow the repeated request. |

A structural diagram shows responsibilities; a sequence diagram shows order. Use both only if they answer different questions. Review the labels against the implementation, and keep examples free of private hostnames, credentials, and customer data.

### Render architecture diagrams with Mermaid CLI

[Mermaid CLI](https://github.com/mermaid-js/mermaid-cli). An open-source command-line renderer for Mermaid sources. Keep the source beside architecture notes if your team needs both a reviewable text diff and a static SVG export.

**Try it:** Draw a client, service and database with directional arrows. Render the SVG twice, change one dependency, then compare output and source. Verify important labels are also described in prose so critical information survives outside the image.
