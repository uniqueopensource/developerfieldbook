# Workstation setup, Git and everyday tools

[Fieldbook home](../README.md) · [All guides](README.md)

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

## Troubleshoot in five minutes

Check the tool version, working folder, exact command, first useful error line, and whether the problem reproduces in a fresh folder. For a web request, check the URL, status, and response in the Network tab. For shared bug reports, include a small sample without personal data or secrets. When a CI job differs from your laptop, compare runtime version, environment variables and filesystem paths first.

## Keep project settings out of your global shell

| Need | Tool | First check |
| --- | --- | --- |
| Load non-secret project settings on entry and remove them on exit | [direnv](https://direnv.net/) | Add a harmless demo variable in a reviewed .envrc. Confirm it appears inside the project and disappears when you leave. Review the file before allowing it because it can run shell code. |
| Share a shell with pinned packages and local development services | [devenv](https://devenv.sh/getting-started/) | Start with one runtime, commit the lockfile, and compare version output from two fresh checkouts. Check Nix and platform setup before recommending it to the whole team. |

Choose the simpler option if your only need is a variable or two. Don't commit real secrets as examples or load them into an untrusted checkout.
