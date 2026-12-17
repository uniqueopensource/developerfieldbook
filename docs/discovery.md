# Discovery library and original sources

[Toolkit home](../README.md) · [All chapters](README.md)

Use this page when the Toolkit’s shortlist is too small. Every reference below opens the upstream project, where you can see its latest additions, licenses, and rules. Inclusion is not an endorsement or a promise that a listing is maintained.

## Publish guides across repository versions

[Antora](https://docs.antora.org/antora/latest/). Build docs from two sample repository versions. Verify a cross-link resolves to the selected version and that the old guide remains available after publishing the new one.

## Publish technical notes without maintaining two manuscripts

| Need | Tool | Small test |
| --- | --- | --- |
| Convert an existing Markdown document to another format | [Pandoc](https://pandoc.org/MANUAL.html) | Convert a note with a table, image and citation. Inspect the output and verify that captions, links, and citations survived. |
| Combine analysis, figures and narrative | [Quarto](https://quarto.org/docs/get-started/) | Render a small report with one chart from synthetic data. Build from a fresh checkout and document which packages and rendering dependencies were needed. |

Keep the editable source. Review the generated file separately, and strip any private dataset, author metadata, or local paths that should not be published.

## Reuse source for HTML and print documentation

[Asciidoctor](https://asciidoctor.org/docs/). Convert one sample guide with a callout, code block, and cross-reference. Check output links and code wrapping; PDF needs a suitable converter rather than the HTML renderer.

## The four reference projects

| Reference | Best for | Toolkit companion | What stays upstream |
| --- | --- | --- | --- |
| [Awesome DevTools](https://github.com/devtoolsd/awesome-devtools) | Browsing editors, automation, cloud, design, testing, APIs, analytics and developer productivity | [Developer tools directory](tool-directory.md) | Its complete selection and project descriptions. |
| [Awesome](https://github.com/sindresorhus/awesome) | Finding a specialist list by language or subject | This discovery library and the topic jump table below | All original list collections, maintainers and contribution rules. |
| [Developer Roadmap](https://github.com/nilbuild/developer-roadmap) | Interactive, role- and skill-based roadmaps | [Developer roadmaps by role](roadmaps.md) | Interactive charts, project prompts, interviews and further topics at [roadmap.sh](https://roadmap.sh/). |
| [Awesome Selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) | Finding a network service you can operate yourself | [Self-hosted software guide](self-hosted.md) | Full live inventory, detailed categories, license keys and project links. |

## Test print layout separately from the browser view

[WeasyPrint](https://doc.courtbouillon.org/weasyprint/stable/). Render a public one-page sample with a table and footer. Inspect page breaks, readable font sizes, and missing assets in the PDF before choosing defaults.

## Browse by topic

| I’m looking for… | Start here | Next action |
| --- | --- | --- |
| Python, JavaScript, .NET, Go and Rust | [Awesome’s programming languages section](https://github.com/sindresorhus/awesome#programming-languages) and [language guide](languages.md) | Pick a language and verify its supported versions on the official site. |
| User interfaces, games and creative projects | [Awesome’s front-end section](https://github.com/sindresorhus/awesome#front-end-development), [web design](web.md), [game guide](games.md) | Check license terms for components, images, fonts, music and model assets. |
| Deployment and infrastructure | [Awesome’s platforms section](https://github.com/sindresorhus/awesome#platforms), [release guide](deployment.md), [Awesome Selfhosted catalog](https://awesome-selfhosted.net/) | Compare hosted cost against maintenance and restore time for your own server. |
| Books and practice | [Free Programming Books](https://github.com/EbookFoundation/free-programming-books), [student guide](learning.md) | Follow one course, ship one small project, and share a reproducible demo. |
| Public test APIs | [Public APIs directory](https://github.com/public-apis/public-apis), [developer tools directory](tool-directory.md) | Check authentication, data rights, rate limits and service availability before building around one. |
| System design | [System Design Primer](https://github.com/donnemartin/system-design-primer) and [testing guide](quality.md) | Use one design to explain capacity, failure modes and the simplest useful deployment. |
| AI and coding assistants | [Awesome DevTools](https://github.com/devtoolsd/awesome-devtools), [AI plans and pricing](ai.md) | Compare the same small task, including human review and actual cost. |

## Check what makes a guide hard to use

| Need | Tool | First check |
| --- | --- | --- |
| Find broken or changed links | [Lychee](https://lychee.cli.rs/) | Scan a small fixture with one broken local link. For external links, isolate timeouts or rate limits before calling a page permanently broken. |
| Keep Markdown structure consistent | [markdownlint](https://github.com/DavidAnson/markdownlint) | Add rules for chosen heading and list conventions. Run on one draft, then review the diff before changing older files. |

These checks complement duplicate-link detection: a unique link can still be broken, and a clean style check cannot validate the advice.

## How to judge a new entry

1. Open the official docs, not just a directory listing, and check the project still has a supported path to install or use it.
2. Find the license for the actual software and assets. A list’s license does not license the tools it links to.
3. For hosted tools, verify the current free limits, region, identity or payment requirements, export policy, and what happens after the quota. For local tools, test on a sample project before installing on a work machine.
4. Note what you tried and what you did not verify. If an entry is outdated, submit a source and correction through [our contribution guide](../CONTRIBUTING.md).

The Toolkit links to all four collections so readers can browse their full catalogs without relying on a stale copy. The Toolkit’s tables, shortlists, project ideas, and checklists are original. No affiliation with a listed upstream project is implied.

### Record design tradeoffs as decision records

[ADR GitHub organization](https://adr.github.io/). A community-maintained library of templates and examples for Architecture Decision Records. It helps teams record why they chose an option rather than writing a history of every discussion.

**Try it:** Document one reversible decision in a demo project. State the context, two alternatives, the decision and when to revisit it. Keep proprietary details out of public examples.
