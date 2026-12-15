# Web UI, design and visual builders

[Fieldbook home](../README.md) · [All guides](README.md)

## Check native-style desktop widgets in Go

[Fyne](https://fyne.io/). Make a form with one field, a Save button, and a validation message. Test keyboard focus and resizing before deciding to use the toolkit, and check platform graphics requirements before packaging.

## Localize one user-facing workflow

| Need | Tool | Small test |
| --- | --- | --- |
| Pick messages at runtime in a JavaScript app | [i18next](https://www.i18next.com/overview/getting-started) | Add one message for zero, one, and many results. Confirm all three display correctly in two locales, including the fallback when one translation is missing. |
| Review and track translations across a project | [Weblate](https://docs.weblate.org/en/latest/) | Connect a test repository and change one source message. Check that a translator can review the change without editing application code. Account for hosting and maintenance if self-hosting. |

Do not build sentences by joining translated fragments. Check a long label at a narrow width and show the fallback behavior in the pull request.

## Try fine-grained updates on a small UI

[SolidJS](https://docs.solidjs.com/). Make a filtered list and an independent counter; verify changing one does not make the other's behavior stale. Inspect actual DOM updates and keyboard navigation rather than choosing the framework from a benchmark alone.

## Pick the smallest stack

| Need | Start with | Limits to check |
| --- | --- | --- |
| Personal page, docs, simple form UI | [MDN HTML/CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development), then [Vite](https://vite.dev/guide/) if you need bundling | A true static build has no server; host form processing separately. |
| Responsive component system | [Bootstrap](https://getbootstrap.com/docs/), [Material UI](https://mui.com/material-ui/), or [shadcn/ui](https://ui.shadcn.com/docs) | Do not stack multiple large UI libraries. Review component and paid-template licenses separately. |
| CSS primitives or motion | [Tailwind CSS](https://tailwindcss.com/docs) and [Motion](https://motion.dev/docs) | Respect reduced motion and test keyboards; avoid motion that hides actions. |
| Wireframe and prototype | [Penpot](https://penpot.app/pricing/self-host) or [Figma](https://www.figma.com/pricing/) | Self-hosting needs hardware; free cloud plans have collaboration limits. |
| Visual marketing site | [Webflow](https://webflow.com/pricing) or [Framer](https://www.framer.com/pricing/) | Check custom domains, export policy, traffic, and CMS costs. |
| Visual web app or staff dashboard | [Bubble](https://bubble.io/pricing) or [Appsmith](https://www.appsmith.com/pricing) | Distinguish free building from paid deployment, workloads and seat limits. |
| Workflow automation | [n8n](https://n8n.io/pricing/) | Check [self-hosting and commercial usage terms](https://docs.n8n.io/sustainable-use-license/); test on synthetic data before connecting accounts. |
| Emails, icons and type | [React Email](https://react.email/docs/introduction), [Lucide](https://lucide.dev/guide/), [Google Fonts](https://fonts.google.com/) | Test real email clients; check each font or asset license; keep production mail out of test environments. |

## Check one custom visual against a simple table

| Need | Tool | First check |
| --- | --- | --- |
| Build a bespoke chart in the browser | [D3](https://d3js.org/) | Draw a slope chart from synthetic data, resize the viewport, and confirm that text and plotted points remain aligned. |

Use a custom visual only when an existing chart doesn't answer the question. Keep a table or text summary, and make sure the distinction between series doesn't rely on color alone.

## Build and review a first page

1. Sketch a single flow: a visitor lands on a campus events page, filters by day, opens an event and can go back. Define the loading, empty and error states before coding. Start with static sample data.
2. Use actual HTML buttons and links, readable labels, consistent spacing and sufficient contrast. Try at narrow, tablet and desktop widths.
3. Test with Tab only, a visible focus indicator and browser zoom. Use [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) and [Lighthouse](https://developer.chrome.com/docs/lighthouse/) as checks, not a guarantee of accessibility.
4. Add a browser test for the complete path. Verify keyboard input, focus after modal close, and no blank page on refresh. If a visual builder is central to the work, demonstrate export/backup and how someone else can maintain it before committing to the paid plan.

For a small React project, follow the [local setup](languages.md). For publication and pricing, use [the deployment guide](deployment.md).


## Keep stylesheet transforms verifiable

| Need | Tool | First check |
| --- | --- | --- |
| Compose CSS transforms with plugins | [PostCSS](https://postcss.org/) | Run one known plugin against a fixture and compare the emitted CSS to an expected file. Confirm the plugin actually ran. |
| Compile and minify CSS against browser targets | [Lightning CSS](https://lightningcss.dev/) | Build the same stylesheet with two intended browser target sets, then inspect the output and open the page in a supported browser. |

Run a visual check at a narrow width after changing the compiler. A smaller output file does not prove that the important selectors still apply.

## UI checks beyond a basic smoke test

| Need | Tool | Good first target |
| --- | --- | --- |
| Review isolated components | [Storybook](https://storybook.js.org/docs) | Write one story each for loading, empty, error, and filled states. Verify a keyboard can reach and operate the actual controls. |
| Check HTML validity | [Nu HTML Checker](https://validator.w3.org/nu/) | Start with one generated page. Fix duplicate IDs and broken markup before tuning visual details. For private pages, use an approved local instance rather than sending the page to a public validator. |
| Run automated accessibility checks | [Pa11y](https://pa11y.org/) | Check a small set of local routes in CI. Also test keyboard navigation and headings manually; an automated pass is not WCAG conformance. |
| Review visual changes across states | [Chromatic](https://www.chromatic.com/pricing) | Compare a small Storybook baseline at two viewport sizes. Check hosted snapshot quotas and do not upload private screenshots without approval. |

A useful start is one form: validate markup, test its normal and error states, and verify focus returns to the right element. Add visual snapshots for stable states only, so dynamic content does not create noisy diffs.

## Test a GraphQL response before building a client

[Strawberry](https://strawberry.rocks/docs). Create a small schema over synthetic data and request a valid field, an unknown field, and a nullable field. Confirm client-visible errors contain no private implementation details.
