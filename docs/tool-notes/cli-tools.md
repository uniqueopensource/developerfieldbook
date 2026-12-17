# Build a friendlier command-line tool

[Tool notes](README.md) · [Related guide](../package-choices.md)

Create a command that reads a local CSV and reports how many rows it accepted. Treat missing paths, empty data and paths with spaces as separate cases.

| Tool | Platform | Try it for | Cost or practical limit |
| --- | --- | --- | --- |
| [Textual](https://textual.textualize.io/) | Python, terminal | Build an interactive file picker with keyboard navigation. | Open-source library; test in Windows Terminal and on narrow terminals. |
| [Questionary](https://questionary.readthedocs.io/) | Python, terminal | Ask for a missing output format only when running interactively. | Open-source library; provide ordinary CLI flags for automation. |
| [Cyclopts](https://cyclopts.readthedocs.io/) | Python, terminal | Validate typed options and show the expected value after a bad argument. | Open-source library; keep input validation separate from command side effects. |
| [Python Fire](https://github.com/google/python-fire) | Python, terminal | Turn a small internal report function into a CLI quickly. | Open-source library; expose only deliberately selected commands. |
| [Cobra](https://cobra.dev/) | Go, terminal | Split a Go CLI into import and validate subcommands. | Open-source library; test flags before generating shell completions. |
| [Kong](https://github.com/alecthomas/kong) | Go, terminal | Define commands and flags on Go structs for a small standalone executable. | Open-source library; test defaults and required arguments. |
| [clap](https://docs.rs/clap/latest/clap/) | Rust, terminal | Require one of two output formats and generate help from the same schema. | Open-source crate; choose a minimal feature set for a small command. |
| [Picocli](https://picocli.info/) | JVM, terminal | Generate help for a multi-command Java utility. | Open-source library; test shell quoting separately from parser rules. |
| [Spectre.Console](https://spectreconsole.net/) | .NET, terminal | Show a plain summary or a progress display for a batch operation. | Open-source library; test non-interactive output and redirected streams. |

## First exercise

Run one successful command and one invalid input per platform you support. A success should exit zero and write its result to standard output. Errors should exit nonzero and write a useful message to standard error. Compare the help output and make sure piping the result does not insert color codes.

Official links checked: 2026-12-16. Verify licenses, platform support, and hosted terms before committing to a tool.
