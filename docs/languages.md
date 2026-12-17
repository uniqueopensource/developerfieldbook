# Programming languages and frameworks

[Fieldbook home](../README.md) · [All guides](README.md)

Choose one path first. Every example runs locally with no paid account. Install from the official links, reopen the terminal and check the version before starting.

| Goal | Tools to learn next | Test with |
| --- | --- | --- |
| Python scripts or APIs | [uv](https://docs.astral.sh/uv/), [FastAPI](https://fastapi.tiangolo.com/), [Django](https://docs.djangoproject.com/) | [pytest](https://docs.pytest.org/) |
| TypeScript/React web UI | [Vite](https://vite.dev/guide/), [React](https://react.dev/learn), [Next.js](https://nextjs.org/docs) for server features | [Vitest](https://vitest.dev/guide/), [Playwright](https://playwright.dev/docs/intro) |
| Java services | [Temurin](https://adoptium.net/installation), [Maven](https://maven.apache.org/guides/getting-started/), [Spring](https://spring.io/guides) | [JUnit](https://docs.junit.org/current/user-guide/) |
| C# services and Windows apps | [.NET SDK](https://dotnet.microsoft.com/download), [ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/), [NuGet](https://learn.microsoft.com/en-us/nuget/) | [xUnit](https://xunit.net/) |
| Rust CLI or Go service | [Cargo](https://doc.rust-lang.org/cargo/) or [Go modules](https://go.dev/ref/mod) | cargo test or go test ./... |

## Make Java formatting a reviewable check

[Spotless](https://github.com/diffplug/spotless). Pin the formatter and run its check on a small module with intentionally inconsistent whitespace. Compare the corrected diff before enabling enforcement across older code.

## Python: run an isolated script

Install [Python](https://www.python.org/downloads/). On Windows PowerShell run:

~~~powershell
py --version
py -m venv .venv
~~~

Save app.py with the line print(sum([18, 24, 31])). Run .\.venv\Scripts\python.exe app.py. On macOS/Linux use python3 -m venv .venv and .venv/bin/python app.py. Expected output: 73. Using the environment’s executable directly avoids changing PowerShell’s execution policy. Next, read the [Python tutorial](https://docs.python.org/3/tutorial/) and build a CSV checker. Keep identifiers such as 00974 as text.

## Check formatting in a .NET repository

[dotnet format](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-format). Run a verification against a small solution with an intended formatting violation. Confirm the CLI reports the problem and does not unexpectedly rewrite files during CI.

## TypeScript and React: run a web page

Install a supported [Node.js LTS](https://nodejs.org/en/download) that meets [Vite’s requirements](https://vite.dev/guide/).

~~~sh
node --version
npm create vite@latest first-web -- --template react-ts
cd first-web
npm install
npm run dev
~~~

Open the printed local URL, edit src/App.tsx, then run npm run build. Use Vite’s vanilla template instead if you’re learning JavaScript without React. Read the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html).

## Test a Python desktop form on two display scales

[PySide6](https://doc.qt.io/qtforpython-6/). Build a tiny form and verify tab order, keyboard activation, and resizing at two display scales. Check what Qt libraries ship with the package and review applicable license terms before distributing.

## Java, C#, Rust and Go: first commands

| Stack | Setup and expected result |
| --- | --- |
| Java | Install a Temurin JDK, verify java --version and javac --version. Put a main method in Receipt.java; run java Receipt.java to print a greeting. [Java source-file mode](https://dev.java/learn/jvm/tools/core/java/). |
| C# | Install the .NET SDK, run dotnet new console -o FirstDotnet, move into the folder and run dotnet run. The template prints a greeting. |
| Rust | Install [rustup](https://www.rust-lang.org/tools/install), run cargo new file_counter, enter that folder, then cargo run and cargo test. Zero tests is expected until you add one. |
| Go | Install [Go](https://go.dev/doc/install), create a folder, run go mod init example.com/first-go, save a package main with func main() and run go run . followed by go build . [Go Tour](https://go.dev/tour/). |

## Create a portable native build

| Need | Tool | First check |
| --- | --- | --- |
| Describe builds in a concise project file | [Meson](https://mesonbuild.com/Quick-guide.html) | Configure a separate build directory and add one test. Check how the project locates a dependency when it is unavailable. |

Record compiler, generator, and dependency versions. A successful build on your machine does not demonstrate that another compiler or platform is supported.

## Other tracks

| Track | Official starting points |
| --- | --- |
| C and C++ | [GCC manuals](https://gcc.gnu.org/onlinedocs/), [Clang](https://clang.llvm.org/docs/), [CMake tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/index.html). |
| Kotlin, Swift, Dart | [Android Compose](https://developer.android.com/compose), [Swift](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/), [Flutter](https://docs.flutter.dev/install). |
| PHP and Ruby | [Laravel](https://laravel.com/docs), [Rails Guides](https://guides.rubyonrails.org/). |
| SQL, R, Julia | [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html), [R manuals](https://cran.r-project.org/manuals.html), [Julia docs](https://docs.julialang.org/). |
| Elixir and Scala | [Elixir guide](https://elixir.hexdocs.pm/introduction.html), [Scala docs](https://docs.scala-lang.org/). |
| Lua and shell | [Lua manuals](https://www.lua.org/docs.html), [Bash manual](https://www.gnu.org/software/bash/manual/), [PowerShell](https://learn.microsoft.com/powershell/). |

Before sharing, record runtime versions, install/run/test commands, expected output and one common setup error. Have someone run it from a fresh clone.


## Catch Python API mismatches before running the app

| Need | Tool | Small test |
| --- | --- | --- |
| Add static checks to an existing Python package incrementally | [Pyright](https://github.com/microsoft/pyright) | Type one public function and show that passing a number where a path string is required triggers an error. Add checks file by file rather than forcing a whole repository migration. |
| Run static analysis from a checker maintained by Astral | [ty](https://docs.astral.sh/ty/) | Check the same small typed package, including an import from its normal environment. Compare diagnostics and language support before replacing your existing checker. |

Gradual typing will leave some values unchecked. Runtime validation is still necessary for user input and data read from external files.

## Run a small WebAssembly module from a host application

| Need | Runtime | First check |
| --- | --- | --- |
| Try a WebAssembly module with an independently installed runtime | [Wasmtime](https://docs.wasmtime.dev/) | Run a tiny module and compare its output and exit status to the equivalent native fixture. |
| Embed a WebAssembly module from Go | [wazero](https://wazero.io/docs/) | Call one exported function from a Go test, then check that the host reports an error for a wrong argument or a missing export. |

Check which WebAssembly and WASI versions the module expects. Give the module only the host capabilities the fixture needs; do not pass in unrelated device, file, or network access.

## Notebook tools for repeatable analyses

| Need | Tool | First check |
| --- | --- | --- |
| Review notebook code as ordinary text | [Jupytext](https://jupytext.readthedocs.io/en/latest/) | Pair one notebook with a text file and verify both versions stay in sync after an edit. Decide which representation the team treats as canonical. |
| See cell changes in a notebook diff | [nbdime](https://nbdime.readthedocs.io/en/latest/) | Compare two versions of a synthetic notebook. Confirm the diff makes code, outputs and metadata easy to distinguish. |
| Run the same notebook with different inputs | [Papermill](https://papermill.readthedocs.io/en/latest/) | Execute with two small input fixtures and use a different output path per run. Keep parameters, versions and output evidence with the report. |

A notebook that ran yesterday can still rely on hidden state. Restart the kernel and run from the first cell. Use fabricated inputs when sharing examples, and inspect both notebook outputs and paired text before committing.

### Practical tool notes

- [Explore another programming language](tool-notes/language-labs.md)
