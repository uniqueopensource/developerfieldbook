# Developer tools directory

[Toolkit home](../README.md) · [All chapters](README.md)

Start with the problem, not the longest list. Pick a local tool for a one-person workflow, an account-based service when you need sharing or managed infrastructure, and a paid plan only once you know the limit you are replacing. Prices, terms and limits can change; links point to maintainers or vendors.

## Build and work locally

| Need | Tools | First thing to try | Cost or trade-off |
| --- | --- | --- | --- |
| Write and navigate code | [VS Code](https://code.visualstudio.com/docs), [Zed](https://zed.dev/docs/), [Neovim](https://neovim.io/doc/), [JetBrains IDEs](https://www.jetbrains.com/store/) | Open the same sample repository and run its tests from the editor. | Local editors and paid IDE subscriptions differ; check extensions and separate AI charges. |
| Find files and text | [ripgrep](https://github.com/BurntSushi/ripgrep), [fd](https://github.com/sharkdp/fd), [fzf](https://github.com/junegunn/fzf) | Locate a config file, then narrow matches to tests. | Free CLI tools; learn their ignore and hidden-file behavior. |
| Inspect structured text | [jq](https://jqlang.org/manual/), [yq](https://github.com/mikefarah/yq) | Extract one key from a sample JSON or YAML file. | Local processing avoids sending private data to a web formatter. |
| Reproduce your workflow | [mise](https://mise.jdx.dev/), [just](https://just.systems/man/en/), [Dev Containers](https://containers.dev/) | Specify one runtime version and document a single test command. | Container images add downloads; pin versions and confirm compatibility. |
| Review changes | [Git](https://git-scm.com/book/en/v2), [delta](https://github.com/dandavison/delta), [GitHub CLI](https://cli.github.com/manual/) | Review a diff before staging. | Git is local; hosted pull requests require account access. |
| Inspect an API | [Bruno](https://docs.usebruno.com/), [HTTPie](https://httpie.io/docs/cli), [Postman](https://www.postman.com/pricing/) | Save one GET and one expected error using test data. | Compare local collections with paid collaboration; never commit live tokens. |
| Design and document an API | [OpenAPI](https://www.openapis.org/), [Swagger Editor](https://swagger.io/tools/swagger-editor/), [Scalar](https://guides.scalar.com/) | Describe one endpoint and validate a sample response against its schema. | Separately check hosted plans and access controls. |

## Protect and operate a release

| Need | Tools | Decide using |
| --- | --- | --- |
| Keep database changes repeatable | [Flyway](https://documentation.red-gate.com/flyway), [Liquibase](https://www.liquibase.com/), [Alembic](https://alembic.sqlalchemy.org/) | Language and database support, rollback strategy, and whether team features are paid. Rehearse on a copy. |
| Test before merging | [Playwright](https://playwright.dev/docs/intro), [Vitest](https://vitest.dev/), [Testcontainers](https://testcontainers.com/) | Choose a test layer that catches the failure; compare local and hosted runner costs. |
| Check package updates | [Dependabot](https://docs.github.com/en/code-security/dependabot), [Renovate](https://docs.renovatebot.com/) | Review safe patch updates before merging; avoid granting update bots unnecessary write permissions. |
| Define infrastructure | [OpenTofu](https://opentofu.org/docs/), [Pulumi](https://www.pulumi.com/docs/), [Ansible](https://docs.ansible.com/) | Compare provider support, state storage, secrets handling, team controls and cloud billing. |
| Monitor applications | [OpenTelemetry](https://opentelemetry.io/docs/), [Grafana](https://grafana.com/pricing/), [Sentry](https://sentry.io/pricing/) | Separate instrumentation from storage; compare retention, ingest and alert limits. |
| Measure site usage | [Plausible](https://plausible.io/), [Umami](https://umami.is/docs), [Matomo](https://matomo.org/) | Test one meaningful event. Review what user data is collected and what hosted plans cost. |
| Write living docs | [MkDocs](https://www.mkdocs.org/), [Docusaurus](https://docusaurus.io/docs), [Mermaid](https://mermaid.js.org/) | Build one chapter and diagram; managed hosting and editing collaboration cost separately. |
| Debug front-end problems | [Chrome DevTools](https://developer.chrome.com/docs/devtools/), [React Developer Tools](https://react.dev/learn/react-developer-tools), [axe-core](https://github.com/dequelabs/axe-core) | Start with built-in DevTools and test accessibility manually too. Review each extension’s permissions. |
| Compare hosted builds | [Vercel](https://vercel.com/pricing), [Netlify](https://www.netlify.com/pricing/), [DigitalOcean](https://www.digitalocean.com/pricing), [Cloudflare](https://developers.cloudflare.com/pages/platform/limits/) | Compare commercial eligibility, builds, server support, data transfer, and cost after included usage. |
| Add coding AI | [GitHub Copilot](https://github.com/features/copilot/plans), [Cursor](https://cursor.com/pricing), [Aider](https://aider.chat/), [Ollama](https://ollama.com/) | Distinguish client, local runtime, hosted subscription and API billing. Try a test repo first. |

## Shortlists by project

- **Solo web app:** Git, one editor, DevTools, an API client, one browser test, and a host that supports your app’s build output.
- **Small Python data tool:** Git, Python virtual environment, pytest, jq for sample JSON, local SQLite or DuckDB, then a clear README. Skip a cloud database until users need shared data.
- **Small team service:** shared schema, migration history, CI, traces without customer data, and an owner for alerts and rollback.

See the [AI pricing chapter](ai.md), [shipping guide](deployment.md) and [self-hosted guide](self-hosted.md) for deeper comparisons. Category coverage was informed by [Awesome DevTools](https://github.com/devtoolsd/awesome-devtools); this table uses original selection notes and first-party links.


## Documentation sites and writing checks

| Need | Option | First test |
| --- | --- | --- |
| A site for a product handbook | [Astro Starlight](https://starlight.astro.build/) | Build a getting-started page with a sidebar, a code sample, and a link to a nested page. Verify the deployed path and mobile navigation. |
| Generated Python API docs | [Sphinx](https://www.sphinx-doc.org/en/master/) | Generate a page for one module in a clean build. Check docstring output, API cross-references, and any import-time dependencies. |
| A versioned technical book | [mdBook](https://rust-lang.github.io/mdBook/) | Create two chapters, set their reading order, and check deep links and code fences after building. |
| Consistent language and terminology | [Vale](https://vale.sh/docs/) | Start with a short project vocabulary. Check for useful warnings without enforcing style rules inside code examples. |

Pick one publishing framework and start with one build command. Keep the README as the entry point, and confirm that a direct link to a guide works on the deployed site. A passing build does not tell you whether people can follow the instructions; ask a new reader to try one tutorial.

### Practical tool notes

- [Publish small documentation sites](tool-notes/docs-publishing.md)
