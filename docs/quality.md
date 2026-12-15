# Testing, release checks and safe collaboration

[Fieldbook home](../README.md) · [All guides](README.md)

## Measure your own staging service under expected load

| Need | Tool | Small test |
| --- | --- | --- |
| Put latency and error thresholds in a scripted check | [Grafana k6](https://grafana.com/docs/k6/latest/) | Try one read-only workflow on your own staging service, with a small fixed load, and confirm a deliberately strict threshold fails. |
| Define user workflows in Python | [Locust](https://docs.locust.io/en/stable/what-is-locust.html) | Model a browsing session with pauses, then compare successful request rate and p95 latency before and after one service change. |

Keep the exercise bounded, use synthetic data and a staging address you control, and stop on rising errors. Local tools don't imply a subscription; hosted execution and capacity are separate decisions.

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

## Dependencies, permissions and publishing

- Record supported runtimes and commit lockfiles where appropriate. Read the upstream release notes before major upgrades and confirm licenses for dependencies and assets.
- Keep secrets out of source, screenshots and logs. Use separate dev/test accounts and [minimal workflow token permissions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication). Follow [OWASP’s Cheat Sheet Series](https://cheatsheetseries.owasp.org/) and [OpenSSF Scorecard](https://scorecard.dev/) for defensive project hygiene.
- Follow the repository’s contribution policy, mention related issues, and do not duplicate an open PR. Use a clear title and include before/after behavior, test output, and known limits. Let the maintainer choose if and when the change should merge.
