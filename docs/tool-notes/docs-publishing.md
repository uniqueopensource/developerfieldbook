# Publish small documentation sites

[Tool notes](README.md) · [Related guide](../tool-directory.md)

Start with an install page, one example and an FAQ. Build the site locally before choosing hosting.

| Tool | Platform | Try it for | Cost or practical limit |
| --- | --- | --- | --- |
| [Zola](https://www.getzola.org/documentation/) | Windows, macOS, Linux | Build a docs microsite from Markdown without installing a JS runtime. | Open-source generator; hosting and custom domains are separate. |
| [Jekyll](https://jekyllrb.com/docs/) | Ruby, web output | Publish a small project site where the docs and code share a repository. | Open-source generator; not all plugins are available on managed hosts. |
| [Lume](https://lume.land/docs/overview/about-lume/) | Deno, web output | Create a small docs site with reusable layouts. | Open-source generator; keep runtime setup reproducible. |
| [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) | Python, web output | Group setup, reference and troubleshooting pages into a searchable site. | Community edition is open source; check terms for any separately offered features. |
| [Pagefind](https://pagefind.app/docs/) | Static web output | Index a built HTML site without operating a search server. | Open-source indexer; rebuild the index whenever pages change. |
| [Orama](https://docs.orama.com/docs/orama-js) | JavaScript, web or Node.js | Search a tiny catalog by text and filter by language. | Open-source library; hosted services have separate terms. |
| [Lunr](https://lunrjs.com/guides/getting_started.html) | JavaScript, web | Search a small static help collection from a prebuilt index. | Open-source library; test index download size on slow networks. |
| [Read the Docs](https://docs.readthedocs.com/) | Hosted web service | Preview documentation from a branch and publish versioned docs. | Community and commercial hosting differ; check current plan eligibility. |

## First exercise

Build under a project subpath. Check an external source, a local link and a heading anchor, then search for a phrase that appears in exactly one page.

Official links checked: 2026-12-16. Verify licenses, platform support, and hosted terms before committing to a tool.
