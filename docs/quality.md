# Testing, release checks and safe collaboration

[Fieldbook home](../README.md) · [All guides](README.md)

## Run Rust tests with explicit retries and isolation

[cargo-nextest](https://nexte.st/). Try one suite with several independent tests and one deliberate failure. Verify the nonzero status reaches CI and keep Cargo's separate doctest path where needed.

## Measure your own staging service under expected load

| Need | Tool | Small test |
| --- | --- | --- |
| Put latency and error thresholds in a scripted check | [Grafana k6](https://grafana.com/docs/k6/latest/) | Try one read-only workflow on your own staging service, with a small fixed load, and confirm a deliberately strict threshold fails. |
| Define user workflows in Python | [Locust](https://docs.locust.io/en/stable/what-is-locust.html) | Model a browsing session with pauses, then compare successful request rate and p95 latency before and after one service change. |

Keep the exercise bounded, use synthetic data and a staging address you control, and stop on rising errors. Local tools don't imply a subscription; hosted execution and capacity are separate decisions.

## Check SQL style without rewriting queries silently

[SQLFluff](https://docs.sqlfluff.com/). Set the SQL dialect and lint a sample query that has one style error and one syntax problem. Inspect any suggested rewrite rather than treating formatting as validation of query results.

## Test the behavior users depend on

| Layer | What to prove | Tools |
| --- | --- | --- |
| Unit | A calculation, parser or state update handles normal and edge cases | [pytest](https://docs.pytest.org/), [Vitest](https://vitest.dev/), [JUnit](https://junit.org/), built-in Go and Rust runners |
| Integration | Components work together with realistic test data and a disposable database | [Testcontainers](https://testcontainers.com/) or a local SQLite fixture |
| End-to-end | A user can complete the workflow in a real browser or installed app | [Playwright](https://playwright.dev/docs/intro), real devices, screen reader and keyboard checks |
| Release smoke test | A clean install opens, reads sample input, writes expected output and can update | Fresh install/clone, tagged release, checksum or signature if provided |

Write the failing test first when practical. Use this table in a PR:

| Case | Before | After | Command or evidence |
| --- | --- | --- | --- |
| Missing CSV column | Example: no explanation | Example: identifies file and column | Add the real command and actual test result |

Report tests you actually ran and label what remains unverified. A passing unit test does not prove an app works on a different OS or browser. Before a release, try fresh setup with a sample user account, test rollback, and ensure documentation agrees with what shipped.

## Replay a local integration failure

[TwinFork](https://uniqueoss.com/docs/twinfork) is a free, MIT-licensed CLI for branching disposable test environments, comparing behavior and replaying failures. Use it alongside your tests when a failing run depends on several services or on seeded data.

**Try it:** Run the guide’s checkout demo with synthetic data. Confirm that the payment failure reproduces, that the reduced case still fails, and that the final check passes after reset. Run on Linux or macOS; on Windows use WSL2. Keep production credentials and customer data out of replays.

## Dependencies, permissions and publishing

- Record supported runtimes and commit lockfiles where appropriate. Read the upstream release notes before major upgrades and confirm licenses for dependencies and assets.
- Keep secrets out of source, screenshots and logs. Use separate dev/test accounts and [minimal workflow token permissions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication). Follow [OWASP’s Cheat Sheet Series](https://cheatsheetseries.owasp.org/) and [OpenSSF Scorecard](https://scorecard.dev/) for defensive project hygiene.
- Follow the repository’s contribution policy, mention related issues, and do not duplicate an open PR. Use a clear title and include before/after behavior, test output, and known limits. Let the maintainer choose if and when the change should merge.


## Check one mobile workflow on an emulator and a phone

| Need | Tool | Small test |
| --- | --- | --- |
| Describe a mobile user journey as a readable flow | [Maestro](https://docs.maestro.dev/) | In a demo build, open one screen, select a predictable element, and assert the result after a reload. Choose labels or IDs that are stable across minor layout updates. |
| Exercise a Flutter app as an integrated build | [Flutter integration tests](https://docs.flutter.dev/testing/integration-tests) | Test a form and its success state using a fake account, then spot-check the same flow on a physical phone. |

Cover a permission denial and a slow transition as separate cases. Clear test state between runs and never rely on a production account.

## Check the same JSON fixture in two runtimes

| Need | Tool | First check |
| --- | --- | --- |
| Validate incoming objects in a JavaScript application | [Ajv](https://ajv.js.org/guide/getting-started.html) | Set the schema dialect explicitly and submit one valid fixture, one missing a required field, and one with the wrong type. |
| Validate the same schema in a Python tool | [python-jsonschema](https://python-jsonschema.readthedocs.io/en/stable/) | Use the same fixtures and verify both validators agree on acceptance. Print field paths, not entire payloads, in validation errors. |

Keep the schema with the application and version it. Schema validation checks shape, not whether the underlying business data is correct.

## Tools for testing Windows installers and distribution

| Need | Tool | First check |
| --- | --- | --- |
| Create a standalone Windows setup executable | [Inno Setup](https://jrsoftware.org/inno-setup) | Review current licensing for your intended use. Test install, update and uninstall under a normal account on a clean VM. |
| Build an MSI or installer bundle | [WiX Toolset](https://docs.firegiant.com/wix/) | Verify the upgrade path and whether package or support terms apply. Keep install logs from a clean VM so failures can be diagnosed. |
| Package a compatible app as MSIX | [Microsoft MSIX Packaging Tool](https://learn.microsoft.com/en-us/windows/msix/packaging-tool/tool-overview) | Test files and settings paths after packaging. For local test installs, use an approved signing certificate; Store and organizational distribution have their own signing requirements. |
| Prepare a WinGet manifest | [Windows Package Manager Manifest Creator](https://github.com/microsoft/winget-create) | Use the actual release installer URL, review package identifier and supported architecture, and verify the installer hash. Manifest generation is not approval or publication. |

Use a snapshot of a clean VM. Test the previous release before installing the new one, verify user data survives the update, and check that uninstall leaves user data and unrelated settings alone.

### Check HTTP contracts with Hurl

[Hurl](https://hurl.dev/docs/). An open-source command-line runner for text-based HTTP tests. It is useful for a few repeatable requests without needing a graphical client.

**Try it:** Start a local test app and write checks for a normal response and a missing resource. Assert both the status and one stable body value. Use only local or authorized fixtures; keep private endpoints and authorization values out of saved examples.
