# Workstation setup, Git and everyday tools

[Fieldbook home](../README.md) · [All guides](README.md)

## Run the same build steps locally and in CI

[Dagger](https://docs.dagger.io/). Encode one build and one test as repeatable pipeline functions. Compare the artifacts from a clean local run with those from CI, and verify a failing test propagates a nonzero result. Check engine access and caching assumptions separately.

## Set up a clean workstation

1. Install [Git](https://git-scm.com/downloads) and an editor: [VS Code](https://code.visualstudio.com/docs/setup/setup-overview) is a good default; [Neovim](https://neovim.io/doc/) is a keyboard-first alternative. Paid [JetBrains](https://www.jetbrains.com/store/) IDEs make sense when language-specific refactoring saves time.
2. Open PowerShell (Windows) or Terminal (macOS/Linux). Check git --version. Install only the runtime your first project needs from the [language guide](languages.md). Reopen the terminal after installing tools.
3. Put practice projects in a normal writable folder. Use a repository per project. Keep passwords, .env, private data and generated output out of Git.

~~~sh
git init
git status
git add README.md
git diff --cached
git commit -m "Start project"
~~~

Create README.md before staging. If Git asks for author info, follow [GitHub’s identity guide](https://docs.github.com/en/get-started/git-basics/setting-your-username-in-git). Name a branch for your change; commit small patches you can explain. See [Pro Git](https://git-scm.com/book/en/v2).

| Job | Start with | Upgrade when |
| --- | --- | --- |
| Debug browser code | [Chrome DevTools](https://developer.chrome.com/docs/devtools/) | You need cross-browser automation; use [Playwright](https://playwright.dev/docs/intro). |
| Inspect your API | [curl](https://curl.se/docs/) or [Bruno](https://www.usebruno.com/) | You need shared teams, mock servers or managed collections; compare [Postman plans](https://www.postman.com/pricing/). |
| Read or format JSON | [jq](https://jqlang.org/manual/) or python -m json.tool | Stay local for private input; remove credentials from examples. |
| Containerize a project | [Podman](https://podman.io/docs) or [Docker](https://docs.docker.com/) | Check [Docker Desktop license terms](https://www.docker.com/pricing/) for workplace use. |
| Draw a flow or write docs | [Mermaid](https://mermaid.js.org/) and [MkDocs](https://www.mkdocs.org/) | Hosted access control or team editing is required. |
| Choose code hosting | [GitHub](https://github.com/pricing), [GitLab](https://about.gitlab.com/pricing/), [Codeberg](https://codeberg.org/) | Look at privacy, storage, CI minutes and host policies. |

## Start a .NET app and its dependencies together

[Aspire](https://aspire.dev/). Run a small local API and data dependency, then stop the dependency and inspect the resulting failure. Keep the development dashboard private and check separately what your deployment platform supports.

## Troubleshoot in five minutes

Check the tool version, working folder, exact command, first useful error line, and whether the problem reproduces in a fresh folder. For a web request, check the URL, status, and response in the Network tab. For shared bug reports, include a small sample without personal data or secrets. When a CI job differs from your laptop, compare runtime version, environment variables and filesystem paths first.


## Restore a small workstation config on a clean machine

| Need | Tool | First check |
| --- | --- | --- |
| Apply machine-specific templates from a central source | [chezmoi](https://github.com/twpayne/chezmoi) | Start with one harmless alias in a disposable home directory, preview the change and confirm a machine-specific setting is preserved. |
| Manage dotfiles with a familiar Git model | [yadm](https://yadm.io/docs/getting_started) | Add a single known configuration file and inspect the diff before committing anything. Restore it in a disposable home directory. |

Never start by adding your entire home directory. Keep passwords, tokens and machine-specific files out of the repository unless you have a separate, appropriate way to manage them.

## Separate shell formatting from correctness

| Need | Tool | Small test |
| --- | --- | --- |
| Assert script behavior and exit codes | [Bats](https://bats-core.readthedocs.io/en/stable/) | Test a successful call with a filename containing spaces and a rejected call with a missing filename. Check the exit code as well as the message. |
| Format shell code consistently | [shfmt](https://github.com/mvdan/sh) | Run the formatter in diff mode and inspect the result. Select the dialect your scripts use rather than assuming Bash and POSIX shell are interchangeable. |

These tools apply to supported shell dialects, not PowerShell. Keep a test for actual behavior even when lint and format are clean.

## Pin native dependencies in a local project environment

[Pixi](https://pixi.prefix.dev/latest/). Create an environment with one native dependency and a test command. Recreate it from a clean clone and compare resolved versions on supported platforms before committing the lockfile.

## Make team setup consistent before the first commit

| Job | Choose | Verify before rolling it out |
| --- | --- | --- |
| Share basic editor settings | [EditorConfig](https://editorconfig.org/) | Open the same file in two supported editors and check indentation and line endings. This complements a formatter; it does not replace one. |
| Run repository hooks across ecosystems | [pre-commit](https://pre-commit.com/) | Pin hook versions. Start with a harmless formatter and document the one command that runs all checks locally. Keep the same checks in CI. |
| Use Git hooks in a mixed-language monorepo | [Lefthook](https://lefthook.dev/) | Try two small independent checks and decide which can run in parallel. Do not require all developers to install both hook systems. |
| Share a project command across shells | [Task](https://taskfile.dev/) | Put one existing test command in a Taskfile and try it from a fresh checkout on the OSes your team supports. Keep command dependencies explicit. |

Choose one hook runner at most. Review hook commands like any other dependency, prefer non-modifying checks in CI, and avoid executing unreviewed hook configurations from repositories you do not trust.

## Measure caching in a JavaScript monorepo

[Turborepo](https://turborepo.dev/docs). Run one task twice, change an input file, and verify only dependent tasks rerun. Check that outputs and environment inputs are declared correctly before sharing any cache.

### Try zoxide for switching project folders

[zoxide](https://github.com/ajeetdsouza/zoxide). A local command-line utility that remembers directories you visit so you can jump back by short names. Add it when several checkouts have similar paths; skip it on shared shells if you do not want a history of visited paths.

**Try it:** In a personal test shell, visit two project folders with different names and jump back using the shorter label. Confirm the resolved path with your shell's working-directory command before running a build or Git command. Keep plain cd available if a match is ambiguous.
