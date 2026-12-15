# Web UI, design and visual builders

[Fieldbook home](../README.md) · [All guides](README.md)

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

## Build and review a first page

1. Sketch a single flow: a visitor lands on a campus events page, filters by day, opens an event and can go back. Define the loading, empty and error states before coding. Start with static sample data.
2. Use actual HTML buttons and links, readable labels, consistent spacing and sufficient contrast. Try at narrow, tablet and desktop widths.
3. Test with Tab only, a visible focus indicator and browser zoom. Use [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) and [Lighthouse](https://developer.chrome.com/docs/lighthouse/) as checks, not a guarantee of accessibility.
4. Add a browser test for the complete path. Verify keyboard input, focus after modal close, and no blank page on refresh. If a visual builder is central to the work, demonstrate export/backup and how someone else can maintain it before committing to the paid plan.

For a small React project, follow the [local setup](languages.md). For publication and pricing, use [the deployment guide](deployment.md).

## Check both the API description and its consumers

| If you want to catch... | Start with | Try this first |
| --- | --- | --- |
| Missing rules or documentation in an OpenAPI file | [Redocly CLI lint](https://redocly.com/docs/cli/commands/lint) | Run it against a sample specification with a rule requiring an operation ID; add the ID and rerun. Lint checks the description, not the live response. |
| A response change that breaks an actual client | [Pact](https://docs.pact.io/getting_started/how_pact_works) | Write a consumer test for a report response containing reportId and status. Verify the contract against the provider in CI. Remove a field the client relies on and confirm verification fails. |

Use both when they answer different questions. Avoid treating a clear example or a generated mock as proof that the deployed endpoint behaves the same way.
