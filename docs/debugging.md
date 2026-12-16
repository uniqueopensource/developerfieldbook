# Defensive debugging runbook

[Toolkit home](../README.md) · [All chapters](README.md)

Use this when your own application will not start, a release is slower, or a build works locally but fails in CI. Start with read-only checks on systems you operate or have permission to inspect. For a suspected security incident, preserve evidence and follow your incident process before restarting or changing anything.

## Verify log transformations with fixture events

[Vector](https://vector.dev/docs/). Send a small fixture with valid and malformed events through a local transform. Check which records survive and confirm personally identifying fields are removed before sending events to an external system.

## Measure one code path before changing it

| Language | Tool | Small test |
| --- | --- | --- |
| .NET | [BenchmarkDotNet](https://benchmarkdotnet.org/articles/overview.html) | Compare two implementations using the same representative input and release settings. Record timing spread and, when relevant, allocations. |
| Rust | [Criterion](https://docs.rs/criterion/latest/criterion/) | Benchmark a parser on the same small and larger fixtures. Separate fixture setup from the measured call and check variability before reporting a win. |

First verify that both versions return the same results. A microbenchmark isolates one operation; confirm the real workflow separately before claiming the whole app got faster.

## Measure which Python code allocates memory

[Memray](https://github.com/bloomberg/memray). Profile a small local process against a synthetic file. Compare two versions using the same input and runtime, then rerun without profiling to confirm the end-to-end effect.

## Record the first useful evidence

Capture affected versions and environments, first known failure and last known good time in UTC, exact symptom, release or commit ID, and a request/job ID if appropriate. Compare the code, runtime, dependencies, configuration, and infrastructure between the two runs. Redact credentials, private file names, and customer data before sharing logs.

| Symptom | First check | Useful signal |
| --- | --- | --- |
| Tests pass locally but CI fails | Find the first failed step in [GitHub Actions logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs). | Compare runtime, install command, working directory and lockfile before investigating later failures. |
| A Linux service will not start | Review its own [systemd journal](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html) on an approved host. | Missing config, working-directory mismatch, or a dependency not ready. Do not relax permissions to hide a startup error. |
| A Windows app cannot find a file | Use [Microsoft Process Monitor](https://learn.microsoft.com/en-us/sysinternals/downloads/procmon) on a test machine, filtered to your app. | Identify the attempted path and distinguish missing-file from access-denied errors. |
| A Docker container exits | Use [Docker logs](https://docs.docker.com/reference/cli/docker/container/logs/) scoped to your container and failure window. | Compare intended image and mounts; record variable names, not values. |
| A Kubernetes workload restarts | Read [pod events and container logs](https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/) in your namespace before deleting anything. | Separate startup, probes, out-of-memory, and image availability. |
| A release is slower | Compare equal traffic windows and representative [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/) for the same endpoint. | Identify the first slow component; track latency, volume and errors together. |

## Inspect media metadata before exporting

[MediaInfo](https://mediaarea.net/en/MediaInfo). Use two sample files with the same extension but different codecs. Compare streams, dimensions, and audio tracks before selecting export settings; verify playback on the target device separately.

## Verify one fix at a time

1. Recreate the normal failure in staging with synthetic data. If it only occurs in production, say so and use the approved change path.
2. Run the same check before and after one proposed change. Record expected and actual behavior. For example, correct a config path in staging and verify a normal export and a missing-config message.
3. Verify recovery using the approved deployment or rollback process. Check the original workflow and one nearby workflow that was already working. Monitor over a normal traffic window.
4. Record the symptom, last good release, useful evidence, fix or rollback, test results, and remaining follow-up. Add a test or alert that would catch a repeat.

The diagnostic topics in [The Book of Secret Knowledge](https://github.com/trimstray/the-book-of-secret-knowledge) informed this original runbook. Follow the first-party docs above for tool usage. See the [release checks](quality.md) for the steps to take before an incident.


## Inspect service logs without a full dashboard

[Dozzle](https://dozzle.dev/). Run a disposable container and verify the viewer shows an expected line while restricting access to the demo. Hosting a log viewer publicly can expose sensitive data.

## Narrow a regression to one change in history

| Need | Tool | Small test |
| --- | --- | --- |
| Locate the first commit with a reproducible failure | [Git bisect](https://git-scm.com/docs/git-bisect) | In a clean throwaway checkout, choose one known good and one known bad revision. Use the same deterministic test at each step, then inspect the reported commit. |
| Browse changes and stages in a terminal | [Lazygit](https://github.com/jesseduffield/lazygit) | Use a small practice repository to compare the working tree and staged diff, then confirm your view against Git before modifying shared history. |

Do not guess on a revision whose dependencies cannot run. A bisect identifies a boundary for investigation; it does not prove the exact line or root cause.

## Review output changes without blindly updating snapshots

| Need | Tool | First check |
| --- | --- | --- |
| Check stable outputs in Python tests | [Syrupy](https://github.com/syrupy-project/syrupy) | Snapshot a synthetic summary, introduce one intended field change, then review the diff before updating the stored expectation. |
| Compare a generated result with an approved example | [ApprovalTests](https://approvaltests.com/) | Use a small deterministic text report. Change one line and verify the test shows a readable difference. |

Normalize timestamps and machine-specific paths where they aren't part of the contract. Keep separate assertions for key behavior instead of accepting any new snapshot simply because the test asked for it.

## Optional tools for deeper debugging

The runbook above starts with built-in logs and simple checks. Add a specialized tool only if it answers a specific question. Use a test machine or a host you operate, and keep diagnostic output private unless it is safe to share.

| Question | Tool | What to collect | Cost or constraint |
| --- | --- | --- | --- |
| Which log event came first across local files? | [lnav](https://docs.lnav.org/en/latest/) | Open redacted copies of the relevant logs and narrow to the failure time before comparing events. | Open-source local viewer. Confirm it recognized the timestamps and time zone. |
| Which Windows process owns this handle? | [Process Explorer](https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer) | Inspect only the relevant process and note the expected vs. observed path or owner. | Free Microsoft Sysinternals utility. Some process details require elevated access; use approved access only. |
| Is a CLI change actually faster? | [Hyperfine](https://github.com/sharkdp/hyperfine) | Compare the same pinned command, input and warm-up settings; report the spread as well as the average. | Open-source benchmark tool. Local timing is not a guarantee about production. |
| Where does my Python process spend time? | [py-spy](https://github.com/benfred/py-spy) | Profile your own reproducible workload in development and compare samples from before and after a change. | Open-source sampler. OS permissions may limit attaching; prefer a test process that you start. |
| Which JavaScript functions use CPU during this task? | [Node’s built-in profiler](https://nodejs.org/en/learn/getting-started/profiling) | Profile the same input and runtime version twice before declaring a bottleneck. | No extra package needed; profiling alters timing, and profiles may contain environment details. |
| Is the slowdown tied to resource pressure? | [btop](https://github.com/aristocratos/btop) | Compare CPU, memory, disk and process activity over the problem window. | Open-source monitor. A screenshot is a clue, not proof of a root cause. |

Example: If a CSV export slows down, reproduce it on one synthetic file. Use a timing tool to establish the slowdown, then a profiler to locate the slow step. Run the timing again with profiling off after the change. Store the input size and tool versions so someone else can repeat the comparison.

### Sample a slow Python process with Austin

[Austin](https://github.com/P403n1x87/austin). An open-source sampler for CPython application profiling. Use it on a process you started with non-sensitive test inputs. Platform permission and process visibility can affect sampling.

**Try it:** Run a short local program that does both a busy loop and a blocking wait. Sample two runs under the same load, and record which functions show up. A sampled trace points to work worth investigating; it is not an exact count of calls.
