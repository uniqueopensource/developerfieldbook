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

## Make the dependency earn its place

1. Write one observable requirement: “Keep SKU 00974 unchanged and identify an invalid row.” Use made-up input.
2. Shortlist at most two candidates from [PyPI](https://pypi.org/) or [npm](https://www.npmjs.com/). Check the actual upstream license, runtime support, releases, and whether a native build is required. A free package can call a paid API.
3. Test the same normal case and error case against each option. Look at setup effort, output and what happens with malformed input.
4. Reproduce the install. For a [uv project](https://docs.astral.sh/uv/concepts/projects/sync/) commit uv.lock and use uv sync --locked; for an npm project commit package-lock.json and use [npm ci](https://docs.npmjs.com/cli/commands/npm-ci). Run the same tests after the clean install.
5. Write one reason you chose it and one condition that would make you switch. Example: “Use csv for single-file validation; reconsider when we need joins across many files.”

Explore more: [Awesome Python](https://github.com/vinta/awesome-python) covers package categories such as data, media and tooling; [Awesome Node.js](https://github.com/sindresorhus/awesome-nodejs) adds ecosystem categories such as streams, logging and profiling. This is an original decision guide, not a copy or endorsement of the complete catalogs.
