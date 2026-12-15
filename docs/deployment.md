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

## First deploy: checklist

1. Build locally; for the Vite starter, run npm run build and npm run preview. On the host use the correct install command, Node version, build command, and dist output folder. For a static portfolio without a builder, publish the folder that actually contains index.html.
2. Open the deployed URL in a signed-out browser. Check a deep link, favicon, mobile layout, and version. With a project-site subpath, check the bundler’s base URL and asset paths.
3. For server projects, use an isolated test database and an environment secret store. Run migrations and verify backup restore in staging. Use least privilege and keep service credentials out of client builds.
4. Set usage alerts, enforce spending caps where supported, and check what happens after free quota ends. Track compute, database, storage, data transfer, domains and backups separately.
5. Document the last good version and rollback steps. Test a rollback on sample data before sharing the launch. Add [OpenTelemetry](https://opentelemetry.io/docs/) or [Sentry](https://sentry.io/pricing/) only once you know which signals you need; avoid recording secrets or customer data in logs.

## Desktop and mobile releases

Compare [Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/), [Google Play Console](https://support.google.com/googleplay/android-developer/answer/6112435) and [Apple Developer](https://developer.apple.com/programs/). SDK cost, account fee, testing rules, signing and review are separate. Test a fresh install and an update, verify privacy claims against actual behavior, and use screenshots of your own released app.
