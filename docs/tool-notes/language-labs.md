# Explore another programming language

[Tool notes](README.md) · [Related guide](../languages.md)

Compare tools by translating a familiar exercise rather than trying to rewrite a whole project. Use the same two success inputs and two invalid ones in every language.

| Tool | Platform | Try it for | Cost or practical limit |
| --- | --- | --- | --- |
| [Gleam](https://gleam.run/documentation/) | Erlang VM or JavaScript target | Try one typed parser and compare error handling across targets. | Open-source compiler; dependencies may not support every target. |
| [Nim](https://nim-lang.org/documentation.html) | Native or JavaScript target | Compile the exercise as a small native command. | Open-source compiler; native builds require a suitable toolchain. |
| [Crystal](https://crystal-lang.org/reference/) | Native toolchain | Compare Ruby-like syntax with compile-time checks. | Open-source compiler; verify target OS support before shipping. |
| [Fable](https://fable.io/docs/) | F# with JavaScript target | Reuse one F# parsing function in a small browser demo. | Open-source compiler; distinguish F# dependencies from runtime target support. |
| [Janet](https://janet-lang.org/docs/index.html) | Native runtime | Prototype a one-file transformation for a local data pipe. | Open-source runtime; check its packaging story before deployment. |
| [Roc](https://www.roc-lang.org/tutorial) | Roc toolchain | Compare an experimental functional toolchain using a reversible toy project. | Open-source project; check current platform support and maturity. |
| [OCaml](https://ocaml.org/docs) | Native toolchain | Use a variant for a successful parse or a structured error. | Open-source compiler; include the chosen build tool in contributor setup. |

## First exercise

Write a program that sums two integers supplied as text. Test negative integers, bad text and a missing argument. Record how the compiler, package manager, test runner and distribution work.

Official links checked: 2026-12-16. Verify licenses, platform support, and hosted terms before committing to a tool.
