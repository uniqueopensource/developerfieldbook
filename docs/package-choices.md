# Choosing Python and Node.js packages

[Toolkit home](../README.md) · [All chapters](README.md)

Use this after [language setup](languages.md) when you are deciding whether to add a dependency. Look first for a built-in option, then compare the smallest package that covers a real gap.

| I need… | Python | Node.js |
| --- | --- | --- |
| HTTP requests | [urllib.request](https://docs.python.org/3/library/urllib.request.html) for a small script; [HTTPX](https://www.python-httpx.org/) for the same interface across sync and async clients. | [Built-in fetch](https://nodejs.org/api/globals.html#fetch); add a client only for a specific requirement. |
| An API | [FastAPI](https://fastapi.tiangolo.com/) for a typed API, [Django](https://docs.djangoproject.com/) for a framework with ORM and admin tools. | [Express](https://expressjs.com/) for routing and middleware, [Fastify](https://fastify.dev/docs/latest/) when schema-driven request checking and serialization matter. |
| Input validation | [csv](https://docs.python.org/3/library/csv.html) for basic CSV, [pandas](https://pandas.pydata.org/docs/) for joins, [Pydantic](https://docs.pydantic.dev/) for structured inputs. | JSON.parse checks syntax; [Zod](https://zod.dev/) can check the resulting data shape. |
| A CLI | [argparse](https://docs.python.org/3/library/argparse.html) or [Click](https://click.palletsprojects.com/) for a growing command tree. | [util.parseArgs](https://nodejs.org/api/util.html#utilparseargsconfig) or [Commander](https://github.com/tj/commander.js) for subcommands and help. |
| Tests | [unittest](https://docs.python.org/3/library/unittest.html) or [pytest](https://docs.pytest.org/) when fixtures and parametrized tests help. | [node:test](https://nodejs.org/api/test.html), or [Vitest](https://vitest.dev/guide/) when tests should share Vite configuration. |

## Parse Markdown without hand-written regular expressions

[markdown-it](https://github.com/markdown-it/markdown-it). Parse a small guide with links, fenced examples, and inline code. Verify the token list distinguishes real links from code text and keep raw HTML disabled unless there is a reviewed need.

## Make the dependency earn its place

1. Write one observable requirement: “Keep SKU 00974 unchanged and identify an invalid row.” Use made-up input.
2. Shortlist at most two candidates from [PyPI](https://pypi.org/) or [npm](https://www.npmjs.com/). Check the actual upstream license, runtime support, releases, and whether a native build is required. A free package can call a paid API.
3. Test the same normal case and error case against each option. Look at setup effort, output and what happens with malformed input.
4. Reproduce the install. For a [uv project](https://docs.astral.sh/uv/concepts/projects/sync/) commit uv.lock and use uv sync --locked; for an npm project commit package-lock.json and use [npm ci](https://docs.npmjs.com/cli/commands/npm-ci). Run the same tests after the clean install.
5. Write one reason you chose it and one condition that would make you switch. Example: “Use csv for single-file validation; reconsider when we need joins across many files.”

Explore more: [Awesome Python](https://github.com/vinta/awesome-python) covers package categories such as data, media and tooling; [Awesome Node.js](https://github.com/sindresorhus/awesome-nodejs) adds ecosystem categories such as streams, logging and profiling. This is an original decision guide, not a copy or endorsement of the complete catalogs.


## More packages, by job

These fill gaps in the short comparison above. Try them on a small project before adding both alternatives to one stack. Local use has no hosted plan fee for these packages; check their licenses and the terms of any connected service separately.

| Job | Python option | Node.js option | First check before adopting |
| --- | --- | --- | --- |
| Build a command-line experience | [Typer](https://typer.tiangolo.com/) for commands based on type hints; [Rich](https://rich.readthedocs.io/) for readable terminal output. | Use the CLI tools in the table above. | Try help output, one invalid option, and plain output redirected to a file. |
| Add lint and format checks | [Ruff](https://docs.astral.sh/ruff/) for linting and formatting. | [ESLint](https://eslint.org/docs/latest/) for rules; [Prettier](https://prettier.io/docs/) for formatting. | Pin versions, document one check command, and run it without changing files in CI. |
| Work with large tabular data or ordered records | [Polars](https://docs.pola.rs/) for typed, expression-based data processing. | [Node streams](https://nodejs.org/api/stream.html) and [csv-parse](https://csv.js.org/parse/) for reading a stream of CSV data. | Test malformed rows, numeric precision and memory usage. Preserve identifier strings with leading zeros. |
| Make server logs useful | [structlog](https://www.structlog.org/) for structured event fields. | [Pino](https://github.com/pinojs/pino) for JSON logging. | Verify request identifiers survive errors and private payloads never appear in logs. |
| Add typing or run typed source | [mypy](https://mypy.readthedocs.io/) checks Python types without running the app. | [tsx](https://tsx.is/) runs TypeScript during development; keep a separate type check. | Start with one module, then check that CI can catch a real type mismatch. |
| Access a database with typed building blocks | [SQLAlchemy](https://docs.sqlalchemy.org/) for mapping and queries. | [Drizzle ORM](https://orm.drizzle.team/docs/overview) for TypeScript SQL access. | Inspect generated SQL, rehearse migrations on a disposable database and test rollback. |
| Test real-looking edge cases | [Hypothesis](https://hypothesis.readthedocs.io/) for generated test inputs. | [fast-check](https://fast-check.dev/) for generated inputs in JavaScript or TypeScript. | Start with a simple property, such as preserving the same IDs after a round trip. |

If a built-in feature already meets the requirement, keep it. This table is for choosing a candidate, not a benchmark ranking.


## Regenerate one client without overwriting handwritten code

| Need | Tool | First check |
| --- | --- | --- |
| Generate TypeScript clients from an API description | [Orval](https://github.com/orval-labs/orval) | Generate a client for one endpoint, compile a small call site, and confirm a shape change is reflected after regeneration. |
| Generate code for multiple target languages | [OpenAPI Generator](https://openapi-generator.tech/docs/usage/) | Select and pin one generator, run it twice on the same API sample, and check whether the resulting diffs are stable. |

Separate generated code from custom adapters. Use one integration fixture for success and errors so that a compiling client does not hide a mismatch at runtime.

## Packaging and publishing Python tools

| Need | Option | How to check it |
| --- | --- | --- |
| Define a package and build backend | [Hatch](https://hatch.pypa.io/latest/) | Define the project in pyproject.toml. Install the built wheel into a fresh virtual environment away from the source tree. |
| Produce wheels with native code | [cibuildwheel](https://cibuildwheel.pypa.io/) | Start with one supported Python version and architecture. Run an import test against the wheel on each platform you advertise. |
| Check release files and registry metadata | [Twine](https://twine.readthedocs.io/) | Check package metadata and the long description before publishing. Use TestPyPI for rehearsal and avoid mixing untrusted test dependencies with production installs. |
| Publish from an approved workflow | [PyPI Trusted Publishing](https://docs.pypi.org/trusted-publishers/) | Limit which repository, workflow and environment can publish. Test the distribution separately and keep publication rights away from untrusted PR runs. |

A source checkout running successfully is not proof the package works. From a fresh environment, install the intended wheel, import it or run its CLI, and verify the version. Keep release instructions next to the package metadata.

### Practical tool notes

- [Build a friendlier command-line tool](tool-notes/cli-tools.md)
