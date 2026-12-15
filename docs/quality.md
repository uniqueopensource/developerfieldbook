# Testing, release checks and safe collaboration

[Fieldbook home](../README.md) · [All guides](README.md)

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


## Check one mobile workflow on an emulator and a phone

| Need | Tool | Small test |
| --- | --- | --- |
| Describe a mobile user journey as a readable flow | [Maestro](https://docs.maestro.dev/) | In a demo build, open one screen, select a predictable element, and assert the result after a reload. Choose labels or IDs that are stable across minor layout updates. |
| Exercise a Flutter app as an integrated build | [Flutter integration tests](https://docs.flutter.dev/testing/integration-tests) | Test a form and its success state using a fake account, then spot-check the same flow on a physical phone. |

Cover a permission denial and a slow transition as separate cases. Clear test state between runs and never rely on a production account.

## Tools for testing Windows installers and distribution

| Need | Tool | First check |
| --- | --- | --- |
| Create a standalone Windows setup executable | [Inno Setup](https://jrsoftware.org/inno-setup) | Review current licensing for your intended use. Test install, update and uninstall under a normal account on a clean VM. |
| Build an MSI or installer bundle | [WiX Toolset](https://docs.firegiant.com/wix/) | Verify the upgrade path and whether package or support terms apply. Keep install logs from a clean VM so failures can be diagnosed. |
| Package a compatible app as MSIX | [Microsoft MSIX Packaging Tool](https://learn.microsoft.com/en-us/windows/msix/packaging-tool/tool-overview) | Test files and settings paths after packaging. For local test installs, use an approved signing certificate; Store and organizational distribution have their own signing requirements. |
| Prepare a WinGet manifest | [Windows Package Manager Manifest Creator](https://github.com/microsoft/winget-create) | Use the actual release installer URL, review package identifier and supported architecture, and verify the installer hash. Manifest generation is not approval or publication. |

Use a snapshot of a clean VM. Test the previous release before installing the new one, verify user data survives the update, and check that uninstall leaves user data and unrelated settings alone.
