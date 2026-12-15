# Contributing to Developer Fieldbook

[Read the handbook](docs/README.md)

We welcome new tools, corrections and practical examples. One focused pull request is easier to review than a large paste of links.

## Add or update an entry

1. Search the README and topic guide to avoid duplicates. Choose the chapter that matches the reader’s job.
2. Use an official homepage, documentation, license or price page. Explain the use case in your own words. Provide OS or platform, region where relevant, sign-in or hardware needs, and the main limit.
3. For pricing, name the date checked, currency, region, unit (per month, minute, request or million tokens), eligible tier, and what is extra. Do not confuse trial credits, free usage, and open-source rights. Label offers whose terms you could not verify.
4. For tutorials, provide prerequisites, the command or steps, expected output, and a troubleshooting note. Call out which steps you tested. Use fabricated examples, not customer or classroom data.
5. Preview Markdown on GitHub. Check table columns, links, code fences and mobile readability. Disclose affiliation with listed tools. No referral links, paid placement or copied descriptions.

## Minimum entry

| Tool | What it solves | Platform | Free limit or paid trigger | Official source | Checked |
| --- | --- | --- | --- | --- | --- |
| Example tool | One specific job | Windows, web, etc. | State the real terms | Link to official docs | YYYY-MM-DD |

Third-party products and assets retain their own terms. Never paste credentials, proprietary source, or private data into an example or issue.


## Duplicate-link check

PR CI reports newly increased duplicate external Markdown links within an individual file. It ignores tracking parameters, but it keeps different anchors and functional query values distinct. Reusing a reference in another guide is fine. Existing repeats do not fail a PR unless their count increases. Fenced examples, inline code, images, and relative links are excluded. The check does not open URLs or verify external sites.

Run the checker tests with Node.js 24: `node --test scripts/check-duplicate-links.test.mjs`.


### Find links that are already listed elsewhere

On each pull request, open the **Checks** tab and select **Duplicate external Markdown links**. The job summary lists new external links already present in another Markdown file, with the existing file name and line number. Reusing a link across guides is allowed; the report is informational. The separate same-file duplicate check still rejects newly increased repetitions. These checks compare link destinations, not tool names or lookalike sites.

The report has a self-test and the duplicate checker uses the [Node.js test runner](https://nodejs.org/api/test.html).
