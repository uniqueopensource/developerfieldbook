# Hosting, deployment and releases

[Fieldbook home](../README.md) · [All guides](README.md)

| Project | First hosting choices | Check before checkout |
| --- | --- | --- |
| Portfolio or docs | [GitHub Pages restrictions](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/), [Netlify](https://www.netlify.com/pricing/) | Build/bandwidth limits, custom domain, and commercial eligibility. Pages is not a commercial SaaS host. |
| React site or full-stack app | [Vercel](https://vercel.com/pricing), [Render](https://render.com/pricing), [Fly.io](https://fly.io/docs/about/pricing/) | Vercel Hobby is personal/noncommercial; other services may sleep or charge per instance. |
| Managed database and auth | [Supabase](https://supabase.com/pricing), [Neon](https://neon.tech/pricing), [Firebase](https://firebase.google.com/pricing) | Backups, inactive projects, storage, auth usage and data location. |
| General cloud, US providers | [AWS](https://aws.amazon.com/free/), [Google Cloud](https://cloud.google.com/free), [Azure](https://azure.microsoft.com/en-us/pricing/free-services/), [Oracle](https://www.oracle.com/cloud/free/) | Free credits expire. Ongoing free quotas depend on products and regions. |
| Other regions | [Alibaba Cloud](https://www.alibabacloud.com/pricing), [Tencent Cloud](https://www.tencentcloud.com/pricing), [OVHcloud](https://www.ovhcloud.com/en/), [Hetzner](https://www.hetzner.com/cloud/) | Check residency, egress, identity, taxes, local support and payment acceptance. |
| Build and test automation | [GitHub Actions billing](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions), [GitLab CI](https://docs.gitlab.com/ci/), [Woodpecker](https://woodpecker-ci.org/docs/intro) | Runner OS, public/private usage, artifacts, and who maintains self-hosted runners. |

## Measure a page before and after a change

| Need | Tool | Small test |
| --- | --- | --- |
| Run repeatable browser tests on your own infrastructure | [Sitespeed.io](https://www.sitespeed.io/documentation/sitespeed.io/) | Run several cold-cache trials against your own staging page. Keep browser, device, network and route fixed when comparing a smaller hero image. |
| Track page performance over time | [SpeedCurve](https://support.speedcurve.com/docs/welcome) | Set a budget for a key page and confirm a known heavier staging build produces a signal. Check the paid plan and measurement limits before depending on it. |

Use the median across repeated runs. Treat a synthetic run as a controlled comparison, not as a substitute for data from real users.

## First deploy: checklist

1. Build locally; for the Vite starter, run npm run build and npm run preview. On the host use the correct install command, Node version, build command, and dist output folder. For a static portfolio without a builder, publish the folder that actually contains index.html.
2. Open the deployed URL in a signed-out browser. Check a deep link, favicon, mobile layout, and version. With a project-site subpath, check the bundler’s base URL and asset paths.
3. For server projects, use an isolated test database and an environment secret store. Run migrations and verify backup restore in staging. Use least privilege and keep service credentials out of client builds.
4. Set usage alerts, enforce spending caps where supported, and check what happens after free quota ends. Track compute, database, storage, data transfer, domains and backups separately.
5. Document the last good version and rollback steps. Test a rollback on sample data before sharing the launch. Add [OpenTelemetry](https://opentelemetry.io/docs/) or [Sentry](https://sentry.io/pricing/) only once you know which signals you need; avoid recording secrets or customer data in logs.

## Desktop and mobile releases

Compare [Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/), [Google Play Console](https://support.google.com/googleplay/android-developer/answer/6112435) and [Apple Developer](https://developer.apple.com/programs/). SDK cost, account fee, testing rules, signing and review are separate. Test a fresh install and an update, verify privacy claims against actual behavior, and use screenshots of your own released app.


## Find which step made an application request slow

| Need | Tool | Small test |
| --- | --- | --- |
| Inspect trace spans on a development machine | [Jaeger](https://www.jaegertracing.io/docs/) | Trace a synthetic upload through its API and worker. Introduce one known delay and verify the span tree identifies it. |
| Store and query traces alongside other Grafana data | [Grafana Tempo](https://grafana.com/docs/tempo/latest/) | Send a short set of synthetic traces, look up one trace ID, and document how retention affects the data you need. |

Never put API keys, user data, or complete request bodies in span attributes. A slow span is a clue; compare multiple requests before choosing a fix.

## Keep a feature switch reversible

| Need | Tool | First check |
| --- | --- | --- |
| Evaluate flags through a common SDK interface | [OpenFeature](https://openfeature.dev/docs/reference/intro/) | Use a local test provider and verify that a missing flag returns the default you intended. |
| Manage feature flags and rollout rules centrally | [Unleash](https://docs.getunleash.io/) | Set one demo flag for a test group and confirm that two sample accounts see different states. Turn it off and verify they return to the previous behavior. |

Use a feature flag to choose behavior, not to authorize access. Give each temporary flag an owner and a date for removal.

## Tools for a repeatable software release

| Job | Tool | First check |
| --- | --- | --- |
| Draft changelog and version PRs | [Release Please](https://github.com/googleapis/release-please) | Try one package. Confirm which changes count toward the version and review generated notes. |
| Coordinate versions across a JavaScript workspace | [Changesets](https://github.com/changesets/changesets) | Test a change affecting one package and a dependent package. Review both versions before publishing. |
| Build Go binaries for multiple platforms | [GoReleaser](https://goreleaser.com/) | Start with a snapshot build. Run the extracted binary on a supported target. Check which features need Pro. |
| Verify release identity | [Sigstore and Cosign](https://docs.sigstore.dev/) | Verify the expected signing identity and issuer, not just the presence of a signature. Keep signing permissions out of untrusted PR workflows. |

Build the artifact from the intended tag, test the actual download in a clean environment, verify it, and reinstall from the public channel to confirm the published version. Start with the simplest tool your release process needs.
