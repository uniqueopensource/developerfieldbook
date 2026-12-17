# Learning paths, portfolio projects and student resources

[Fieldbook home](../README.md) · [All guides](README.md)

## Check that a notebook can rerun from scratch

[marimo](https://docs.marimo.io/). Build a small chart from a parameterized source. Change an upstream value and verify only the dependent outputs need to change, then rerun in a fresh environment. Pin packages and make any input files explicit.

## Record a command-line walkthrough without showing private data

| Need | Tool | Small test |
| --- | --- | --- |
| Capture a real terminal session | [asciinema CLI](https://docs.asciinema.org/manual/cli/) | Record in a disposable directory with synthetic names. Play the local recording back and check that the terminal never shows credentials, private paths, or private account names. |
| Regenerate a demo from a text script | [VHS](https://github.com/charmbracelet/vhs) | Keep a tape for the install-and-run steps and regenerate it after the CLI changes. Check output at README width. |

A recording is useful for orientation, but the written commands should remain copyable and work without the recording.

## Write a small interactive Elixir lesson

[Livebook](https://livebook.dev/). Use synthetic input to make a notebook that transforms a list and summarizes the result. Open the saved notebook in a fresh session and verify package setup is documented.

## Start with a four-week project

| Week | Build | Evidence to keep |
| --- | --- | --- |
| 1: foundations | A campus event page, expense tracker, or CSV summary | A README, screenshots, and three real use cases with synthetic sample data. |
| 2: correctness | Add validation and error messages | Tests for normal data, empty data, invalid input and reruns. |
| 3: distribution | Deploy the site, package a desktop app or share a game demo | A link or release download, supported systems, known limitations. |
| 4: feedback | Ask a classmate to install it from a fresh clone | Fix the first setup problem, document how you checked it, and add a small changelog. |

| Path | Free materials and practical starting point |
| --- | --- |
| CS basics | [Harvard CS50x](https://cs50.harvard.edu/x/); practice decomposition, arrays, tests and Git. |
| Web dev | [freeCodeCamp](https://www.freecodecamp.org/learn/), [The Odin Project](https://www.theodinproject.com/paths), [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development). |
| Programming practice | [Exercism](https://exercism.org/tracks), [Advent of Code](https://adventofcode.com/); solve one problem and explain the tradeoff. |
| Cloud and data | [Microsoft Learn](https://learn.microsoft.com/training/), [AWS Skill Builder](https://skillbuilder.aws/), [Kaggle Learn](https://www.kaggle.com/learn); some labs, compute and exams are separate. |
| Student plans | [GitHub Student Developer Pack](https://education.github.com/pack), [JetBrains for education](https://www.jetbrains.com/community/education/#students). A school email alone does not establish current enrollment or commercial rights. |
| Applied ML | [scikit-learn tutorials](https://scikit-learn.org/stable/tutorial/index.html); hold back a test set, compare a simple baseline, then explain mistakes. |

## Keep research citations attached to working notes

[Zotero](https://www.zotero.org/support/). Add two official papers, check metadata against publisher records, then export a bibliography. Include persistent identifiers and review capitalization rather than trusting imports blindly.

## Make a small runnable lesson available to readers

| Need | Tool | Small test |
| --- | --- | --- |
| Publish a notebook as an interactive app | [Voilà](https://voila.readthedocs.io/en/stable/) | Turn a synthetic CSV summary into a simple widget. Verify a fresh reader can run the interaction without editing notebook cells. |
| Build a book from text and notebook chapters | [Jupyter Book](https://jupyterbook.org/) | Render one explanatory chapter and one sample notebook. Open the published preview and check links, rendered output, and the displayed data. |

Keep credentials and real customer files out of the lesson and published output. Document what readers can run themselves even if the hosted demo is offline.

## Portfolio projects that show useful skills

- **CSV quality checker:** reject a missing column, preserve leading zeros in identifiers, report the exact row, and keep the last working export. Include demo files and expected output.
- **Campus dashboard:** filter and sort accessible tables, show an empty state, and build a responsive layout without private student records.
- **Tiny playable game:** one level, controls on the page, one documented export and asset credits.
- **Local note search:** search sample notes, rank matches, and test blank queries; add AI only if the baseline is too limited.

Link to one clear demo and one readable repo per project. On a resume, describe the problem, what you built, and what you measured. Don’t claim performance or users you didn’t measure. For interviews, practice explaining why you chose the simplest stack, how you tested it, and what you’d change next.

### Practice shell and Git with Software Carpentry

[Software Carpentry](https://software-carpentry.org/lessons/). Free-to-read practical lesson materials for beginners. Reuse and attribution follow each lesson's terms; a hosted workshop can have its own enrollment rules.

**Try it:** Complete one shell lesson on a fabricated data folder. Write down a command that listed the files and one that filtered them. Recreate the same result in a clean folder and explain why it works.
