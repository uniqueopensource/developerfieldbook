<div align="center">

<h1>Developer Toolkit A–Z</h1>

**An open-source developer toolkit and programming roadmap.**

Start with what you want to build, then open the guide that fits.

📘 [Full handbook](docs/README.md) · 🧰 [Tool directory](docs/tool-directory.md) · 🗂️ [All tool notes](docs/tool-notes/catalog-index.md) · ⭐ [Featured guides](docs/tool-notes/README.md) · 🤝 [Contribute](CONTRIBUTING.md)

[![GitHub stars](https://img.shields.io/github/stars/uniqueopensource/developerfieldbook?logo=github&label=stars&color=F5B301)](https://github.com/uniqueopensource/developerfieldbook/stargazers)

</div>

**Windows, macOS and Linux**

```sh
git clone https://github.com/uniqueopensource/developerfieldbook
cd developerfieldbook
```

![Developer Toolkit A–Z by UniqueOSS. Choose your tools. Build your first project.](assets/toolkit-banner.svg)

Find free and paid tools for Python and JavaScript, web and mobile apps, game development, databases, DevOps, testing, and AI coding. Start with what you want to build, then open the guide that fits.

## Find what you need

<p>
  <a href="docs/languages.md"><img src="assets/navigation/code.svg" width="238" height="90" alt="Learn to code: Languages · packages"></a>
  <a href="docs/web.md"><img src="assets/navigation/web.svg" width="238" height="90" alt="Web and apps: Interfaces · frameworks"></a>
  <a href="docs/ai.md"><img src="assets/navigation/ai.svg" width="238" height="90" alt="AI tools: Agents · models · pricing"></a>
</p>

<p>
  <a href="docs/games.md"><img src="assets/navigation/games.svg" width="238" height="90" alt="Games and art: Engines · graphics · audio"></a>
  <a href="docs/tool-notes/topics/infrastructure.md"><img src="assets/navigation/ship.svg" width="238" height="90" alt="Test and ship: CI/CD · cloud · reliability"></a>
  <a href="docs/project-workflow.md"><img src="assets/navigation/plan.svg" width="238" height="90" alt="Plan a project: Agile · Waterfall · hybrid"></a>
</p>

| I want to… | Start here |
| --- | --- |
| 💻 Learn Python, JavaScript, or another language | [Languages and frameworks](docs/languages.md) |
| 🌐 Build a website or a mobile app | [Web development](docs/web.md) · [Mobile and desktop development](docs/apps-data.md) |
| 🎮 Make my first game | [Game development](docs/games.md) |
| 🤖 Compare local and hosted AI coding tools | [AI tools, agents, and pricing](docs/ai.md) |
| 🧪 Test, deploy, and release a project | [Testing](docs/quality.md) · [Cloud and deployment](docs/deployment.md) · [DevOps and reliability notes](docs/tool-notes/topics/infrastructure.md) |
| 📋 Choose Agile, Waterfall, or a hybrid plan | [Delivery methods and workflow](docs/project-workflow.md) · [Project planning notes](docs/tool-notes/topics/planning.md) |
| 🛠️ Set up VS Code or choose project packages | [VS Code and packages](docs/project-workflow.md#vs-code-extensions-and-packages) · [Editor and build tool notes](docs/tool-notes/topics/workstation.md) |
| 🎓 Pick a first project or find a specific tool | [Student learning paths](docs/learning.md) · [All tool notes](docs/tool-notes/catalog-index.md) |
| 🗃️ Work with data or compare databases | [Data and database notes](docs/tool-notes/topics/data.md) · [Data, mobile, and desktop guide](docs/apps-data.md) |

If the Toolkit helps you find a tool or finish a project, star it so you can find it again.

**Try a runnable starter:** [Build a Python CSV checker](examples/csv-checker/README.md). Run it on clean and broken sample files, then try the tests.

## Contents

- 🧭 [Start here](#start-here)
- 💻 [Languages and frameworks](#languages-and-frameworks)
- 🛠️ [Everyday tools](#everyday-tools)
- 🏛️ [Computer science and system design](#computer-science-and-system-design)
- 🌐 [Build without much code](#build-without-much-code)
- 🎮 [Games and creative work](#games-and-creative-work)
- ☁️ [Cloud and deployment](#cloud-and-deployment)
- 🤖 [AI plans and prices](#ai-plans-and-prices)
- 🎓 [Learning and first projects](#learning-and-first-projects)
- 🤝 [Contributing](#contributing)

## Start here


- [Role roadmaps](docs/roadmaps.md): Pick a path and a milestone you can finish.

- [Workstation and Git](docs/setup.md): Set up a clean machine and learn the everyday Git workflow.


<details>
<summary>Pick a first project and a small stack</summary>

| I want to build… | My first stack | Ship this before adding anything else |
|---|---|---|
| A portfolio | HTML + CSS + JavaScript, Git, GitHub Pages | A site with three project pages and a working mobile layout. Check Pages restrictions before commercial use. |
| A small web app | TypeScript, React, Vite, SQLite locally or hosted Postgres | One form, one data table, one deploy. Add auth only when data actually needs accounts. |
| A Python report | Python, uv, pandas, Jupyter, pytest | Load one CSV, flag bad rows, and export a clean result. Add a test with a broken file. |
| A phone app | Kotlin + Compose for Android; Swift + SwiftUI for iOS; Flutter for both | Build one screen, test on a real device, then read the store rules. |
| A first game | Godot + GDScript, Krita, itch.io | A playable two-minute level with keyboard controls, a restart button, and asset credits. |
| A local AI assistant | Ollama or LM Studio and a model suited to your hardware | Ask it questions about a toy repository. Review each suggested edit before accepting it. |
| A workflow with no code | GDevelop for a game; Penpot for a prototype; n8n for approved automations | Make the smallest flow work on sample data before connecting real accounts. |

**Price labels:** Free/open source means no license fee for the tool under the stated terms. Free tier means limits apply. Self-hosted still needs hardware or hosting. Commercial rights, hosted plans, paid model use, and fees to publish an app are separate. This is a growing guide, not a claim to list every tool.

</details>


## Languages and frameworks


- [Language and package notes](docs/tool-notes/topics/languages.md)

- [Language handbook](docs/languages.md): Find official guides and choose a build and test setup.

- [Package choices](docs/package-choices.md): Compare dependencies by the job they need to do.


<details>
<summary>Compare languages, build tools, and test runners</summary>

| Language | Learn from | Build with | Test with |
|---|---|---|---|
| HTML and CSS | [MDN Learn](https://developer.mozilla.org/en-US/docs/Learn_web_development) | [Vite](https://vite.dev/guide/), [Tailwind CSS](https://tailwindcss.com/docs) | [Playwright](https://playwright.dev/docs/intro), [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) |
| JavaScript | [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | [Node.js](https://nodejs.org/en/learn), [npm](https://docs.npmjs.com/), [pnpm](https://pnpm.io/), [Express](https://expressjs.com/) | [Vitest](https://vitest.dev/guide/), [Playwright](https://playwright.dev/docs/intro) |
| TypeScript and React | [TS Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), [React Learn](https://react.dev/learn) | [Vite](https://vite.dev/guide/) for client apps, [Next.js](https://nextjs.org/docs) for full-stack React | [Vitest](https://vitest.dev/guide/), [Testing Library](https://testing-library.com/docs/) |
| Vue and Svelte | [Vue](https://vuejs.org/guide/introduction.html), [Svelte](https://svelte.dev/docs) | [Nuxt](https://nuxt.com/docs), [SvelteKit](https://svelte.dev/docs/kit) | [Playwright](https://playwright.dev/docs/intro) |
| Python | [Python tutorial](https://docs.python.org/3/tutorial/), [PyPA](https://packaging.python.org/) | [uv](https://docs.astral.sh/uv/), [Django](https://docs.djangoproject.com/), [FastAPI](https://fastapi.tiangolo.com/), [Jupyter](https://docs.jupyter.org/) | [pytest](https://docs.pytest.org/en/stable/getting-started.html) |
| Java | [dev.java](https://dev.java/learn/) | [Temurin JDK](https://adoptium.net/installation), [Maven](https://maven.apache.org/guides/getting-started/), [Gradle](https://docs.gradle.org/), [Spring](https://spring.io/guides) | [JUnit](https://docs.junit.org/current/user-guide/) |
| C and C++ | [GCC manuals](https://gcc.gnu.org/onlinedocs/), [Clang](https://clang.llvm.org/docs/) | [CMake](https://cmake.org/cmake/help/latest/guide/tutorial/index.html), [vcpkg](https://learn.microsoft.com/en-us/vcpkg/) | [GoogleTest](https://google.github.io/googletest/) |
| C# | [Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/csharp/) | [.NET SDK](https://dotnet.microsoft.com/download), [NuGet](https://learn.microsoft.com/en-us/nuget/what-is-nuget), [ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/) | [xUnit.net](https://xunit.net/) |
| Go | [Go Tour](https://go.dev/tour/) | [Modules](https://go.dev/ref/mod), [Gin](https://gin-gonic.com/docs/) or standard HTTP | [go test](https://go.dev/doc/tutorial/add-a-test) |
| Rust | [The Rust Book](https://doc.rust-lang.org/book/) | [Cargo](https://doc.rust-lang.org/cargo/), [Axum](https://docs.rs/axum/) | Cargo’s built-in test runner |
| PHP | [PHP manual](https://www.php.net/manual/en/) | [Composer](https://getcomposer.org/doc/), [Laravel](https://laravel.com/docs) | [PHPUnit](https://phpunit.de/documentation.html) |
| Ruby | [Ruby quickstart](https://www.ruby-lang.org/en/documentation/quickstart/) | [Bundler](https://bundler.io/), [Rails](https://guides.rubyonrails.org/) | [RSpec](https://rspec.info/) |
| Swift | [Swift book](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/) | [SwiftPM](https://swift.org/package-manager/), [Xcode](https://developer.apple.com/xcode/), [SwiftUI](https://developer.apple.com/xcode/swiftui/) | [Swift Testing](https://developer.apple.com/xcode/swift-testing/) |
| Kotlin | [Kotlin docs](https://kotlinlang.org/docs/home.html), [Android courses](https://developer.android.com/courses) | [Compose](https://developer.android.com/compose), [Gradle](https://docs.gradle.org/) | [Android testing](https://developer.android.com/training/testing) |
| Dart | [Dart guides](https://dart.dev/guides) | [Flutter](https://docs.flutter.dev/install), [pub.dev](https://pub.dev/) | [Flutter testing](https://docs.flutter.dev/testing) |
| SQL | [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html), [SQLite docs](https://www.sqlite.org/docs.html) | PostgreSQL for services, SQLite for local apps | Run migrations against disposable data and check constraints |
| R and Julia | [CRAN manuals](https://cran.r-project.org/manuals.html), [Julia docs](https://docs.julialang.org/) | [tidyverse](https://www.tidyverse.org/), [Julia Pkg](https://pkgdocs.julialang.org/) | [testthat](https://testthat.r-lib.org/), [Julia Test](https://docs.julialang.org/en/v1/stdlib/Test/) |
| Elixir and Scala | [Elixir](https://elixir.hexdocs.pm/introduction.html), [Scala](https://docs.scala-lang.org/) | [Phoenix](https://hexdocs.pm/phoenix/overview.html), [sbt](https://www.scala-sbt.org/) | [ExUnit](https://hexdocs.pm/ex_unit/ExUnit.html), [ScalaTest](https://www.scalatest.org/) |
| Lua and shell | [Lua](https://www.lua.org/docs.html), [Bash](https://www.gnu.org/software/bash/manual/), [PowerShell](https://learn.microsoft.com/en-us/powershell/) | [LÖVE](https://love2d.org/wiki/Main_Page), [ShellCheck](https://www.shellcheck.net/) | Test scripts against temporary files and paths with spaces |

Most entries above can be used locally without buying a hosting plan. Check each project’s license and hardware requirements before distributing your app.

</details>


## Everyday tools


- [Testing and debugging notes](docs/tool-notes/topics/testing.md)

- [Testing and collaboration](docs/quality.md): Check changes before shipping them.

- [Defensive debugging](docs/debugging.md): Find the first useful clue and verify a fix.

- [Data, mobile, and desktop](docs/apps-data.md): Choose tools for a report, a phone app, or a desktop utility.


<details>
<summary>Compare tools for editing, testing, data, and debugging</summary>

| Job | Start free | When to consider paying |
|---|---|---|
| Write and debug | [VS Code](https://code.visualstudio.com/docs), [Neovim](https://neovim.io/doc/) | A commercial IDE such as [JetBrains](https://www.jetbrains.com/store/) when refactoring or team workflows justify it. |
| Learn Git and host code | [Git book](https://git-scm.com/book/en/v2), [GitHub](https://github.com/pricing), [GitLab](https://about.gitlab.com/pricing/), [Codeberg](https://codeberg.org/) | Compare private CI, storage, and org controls. Codeberg has purpose and hosting policies. |
| Reproduce a dev environment | [Podman](https://podman.io/docs), [Docker](https://www.docker.com/pricing/) | Docker Desktop subscription terms depend on your use; check before rolling it out at work. |
| Debug an API | [curl](https://curl.se/docs/), [Bruno](https://www.usebruno.com/), [HTTPie](https://httpie.io/) | Team sync, enterprise auth, or shared collections may use paid plans. |
| Check accessibility | [WCAG Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/), [axe-core](https://github.com/dequelabs/axe-core), keyboard and screen-reader checks | Use manual review too; automated scans catch only some problems. |
| Document and make diagrams | [Markdown](https://docs.github.com/en/get-started/writing-on-github), [MkDocs](https://www.mkdocs.org/), [Mermaid](https://mermaid.js.org/) | Managed hosting or team access control, not Markdown itself. |
| Debug production | [OpenTelemetry](https://opentelemetry.io/docs/), [Grafana](https://grafana.com/pricing/), [Sentry](https://sentry.io/pricing/) | Retention, ingest, and alerts beyond your plan limits. Never send secrets in logs. |
| Data analysis and charts | [pandas](https://pandas.pydata.org/docs/), [DuckDB](https://duckdb.org/docs/), [Plotly](https://plotly.com/python/), [Power BI](https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing) | Collaboration, refresh, hosted compute, and sharing can cost money even if the editor is free. |

</details>


## Computer science and system design

- [System design and hardware notes](docs/tool-notes/topics/design.md)

- [System design and computer science foundations](docs/system-design.md): Work through a complete reporting-service example, with estimates and test cases.


## Build without much code


- [Web, UI, and accessibility notes](docs/tool-notes/topics/web.md)

- [Web UI and visual builders](docs/web.md): Prototype an interface and test the result on a narrow screen.

- [Self-hosted software](docs/self-hosted.md): Compare running tools yourself with using a hosted service.


<details>
<summary>Compare visual builders and automation tools</summary>

| Tool | What it’s good for | Free vs. paid |
|---|---|---|
| [Penpot](https://penpot.app/pricing/self-host) and [Figma](https://www.figma.com/pricing/) | Prototype an interface before coding | Penpot has a self-host option; compute costs still apply. Figma has a free Starter plan and paid roles. |
| [Webflow](https://webflow.com/pricing) and [Framer](https://www.framer.com/pricing/) | Landing pages and design-led sites | Free plans let you try them; check publishing limits and custom-domain costs. |
| [Bubble](https://bubble.io/pricing) | Prototype a web app, including data and forms | Free development; deployment and workload costs depend on the plan. |
| [n8n](https://n8n.io/pricing/) | Connect services you own or are allowed to use | Self-hosted Community Edition and paid cloud options. Review its [license](https://docs.n8n.io/sustainable-use-license/) for commercial redistribution or managed offerings. |
| [Appsmith](https://www.appsmith.com/pricing) | Simple internal tools and dashboards | Free starting option; check seats and enterprise features separately. |

</details>


## Games and creative work


- [Game, graphics, and audio notes](docs/tool-notes/topics/creative.md)

- [Game development guide](docs/games.md): Choose an engine, build a playable level, and check asset rights.


<details>
<summary>Compare engines, assets, and storefronts</summary>

| Tool | Best for | License or price note |
|---|---|---|
| [Godot](https://godotengine.org/license/) | Indie 2D/3D, GDScript or C# | MIT, no engine royalty; retain license notices. |
| [Unity](https://unity.com/products) | 2D/3D in C# | Proprietary; Personal is free if eligible. Check the revenue/funding threshold and plans. |
| [Unreal Engine](https://www.unrealengine.com/release) | 3D with Blueprints or C++ | Standard game royalty is 5% after the first US$1M in lifetime gross product revenue, subject to license exceptions and reduced rates. |
| [GDevelop](https://gdevelop.io/pricing) | Visual, no-code 2D game logic | MIT editor and engine; cloud publishing and AI have separate limits and plans. |
| [GameMaker](https://gamemaker.io/en/help/articles/how-to-upgrade-your-gamemaker-licence), [Construct](https://www.construct.net/en/make-games/buy-construct) | 2D games with visual tools | GameMaker is free for noncommercial use; commercial and console rights differ. Construct has a limited free editor and paid subscriptions. |
| [Phaser](https://phaser.io/download/license), [Ren’Py](https://www.renpy.org/), [LÖVE](https://love2d.org/) | Browser games, visual novels, Lua 2D | Free/open-source runtimes; separate editor products or bundled assets can differ. |
| [Cocos Creator](https://www.cocos.com/creator), [RPG Maker](https://www.rpgmakerweb.com/faq), [Defold](https://defold.com/license/) | Other 2D/3D and RPG options | Check Cocos’s version-specific editor terms; RPG Maker is paid; Defold is free and source-available. |
| [Blender](https://www.blender.org/support/faq/), [Krita](https://krita.org/en/about/license/), [Audacity](https://github.com/audacity/audacity) | 3D, 2D art, and audio | Free/open-source apps; artwork you create and assets you import have separate rights. |
| [Poly Haven](https://polyhaven.com/license), [OpenGameArt](https://opengameart.org/content/faq), [Freesound](https://freesound.org/help/faq/) | Textures, props, sprites, and sound effects | Poly Haven assets are CC0; OpenGameArt and Freesound licenses vary by asset. Do not assume a download is cleared for commercial use. |
| [itch.io](https://itch.io/docs/creators/payments), [Steam Direct](https://partner.steamgames.com/doc/gettingstarted/appfee) | Publish a game | itch.io has seller-set revenue share and separate processing fees. Steam Direct charges US$100 per app, recoupable after US$1,000 in adjusted gross revenue under its terms. |

</details>


## Cloud and deployment


- [Cloud and DevOps notes](docs/tool-notes/topics/infrastructure.md)

- [Hosting and releases](docs/deployment.md): Deploy a first version, verify it works, and plan a rollback.


<details>
<summary>Compare hosting, deployment, and publishing options</summary>

| Job | Options and official pricing | Limit to check first |
|---|---|---|
| Static site | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/), [Netlify](https://www.netlify.com/pricing/) | Personal or commercial eligibility, build caps, redirects and bandwidth. GitHub Pages is not a free host for a commercial SaaS. |
| Full-stack web | [Vercel](https://vercel.com/pricing), [Render](https://render.com/pricing), [Fly.io](https://fly.io/docs/about/pricing/) | Vercel Hobby is personal/noncommercial; check cold starts and whether trial credits expire. Don’t assume every provider has a permanent free plan. |
| Database and auth | [Supabase](https://supabase.com/pricing), [Neon](https://neon.tech/pricing), [Firebase](https://firebase.google.com/pricing) | Database size, backups, authentication quotas and inactivity rules. Set budget alerts before enabling metered products. |
| General cloud | [AWS](https://aws.amazon.com/free/), [Google Cloud](https://cloud.google.com/free), [Microsoft Azure](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account), [Oracle Cloud](https://www.oracle.com/cloud/free/) | Credits versus ongoing free quotas, eligible regions, account verification and charges after limits. |
| Cloud outside US providers | [Alibaba Cloud](https://www.alibabacloud.com/pricing), [Tencent Cloud](https://www.tencentcloud.com/pricing), [OVHcloud](https://www.ovhcloud.com/en/), [Hetzner](https://www.hetzner.com/cloud/) | Compare regions, identity and payment requirements, egress and support. Check the country-specific checkout. |
| CI and release | [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [GitLab CI](https://docs.gitlab.com/ci/), [Woodpecker](https://woodpecker-ci.org/docs/) | Public versus private minutes, runner OS, artifacts, and whether self-hosted runners need maintenance. |
| Mobile and desktop stores | [Apple Developer](https://developer.apple.com/programs/whats-included/), [Google Play Console](https://support.google.com/googleplay/android-developer/answer/6112435), [Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/) | Developer account, identity, testing, and store fees are separate from the cost of the framework. |

</details>


## AI plans and prices


- [AI, models, and experiments](docs/tool-notes/README.md#ai-models-and-experiments)

- [AI tools and agents](docs/ai.md): Compare local and hosted tools. Chat subscriptions and API usage are billed separately.


<details>
<summary>See the pricing snapshot: 15 December 2026</summary>

**Do not confuse chat with API billing.** The prices below are examples in USD before taxes. API prices are for **one million text input/output tokens**, not monthly subscriptions. Regions, caching, long prompts, off-peak windows, search, images, audio, and agent tools can change your bill. Check the source before paying or deploying.

| Provider | Example model | Input / output | Detail and official source |
|---|---|---:|---|
| OpenAI (US) | GPT-5.4 mini | $0.75 / $4.50 | Standard; cache hits priced separately. [API pricing](https://developers.openai.com/api/docs/pricing) |
| Anthropic (US) | Claude Sonnet 5.5 | $2.00 / $10.00 | Standard base rates. [API pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Anthropic (US) | Claude Opus 5.5 | $4.00 / $20.00 | Standard base rates. [API pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Google (US) | Gemini 3.1 Flash-Lite | $0.25 / $1.50 | Paid tier; a limited free tier is listed separately. [API pricing](https://aistudio.google.com/docs/pricing) |
| DeepSeek (China) | deepseek-flash | $0.15 / $0.60 off-peak; $0.30 / $1.20 peak | Uncached input; check the provider’s time windows. [API pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek (China) | deepseek-v4-pro | $0.66 / $1.98 off-peak; $1.32 / $3.96 peak | Uncached input. [API pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| Alibaba Cloud (China) | qwen3.6-flash-2026-04-16 | $0.25 / $1.50 | International deployment, up to 256K input in this bracket. [Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing) |
| Mistral (France) | Mistral Small 4 | $0.15 / $0.60 | Standard; regional processing option can cost more. [Inference pricing](https://docs.mistral.ai/inference/pricing) |
| Mistral (France) | Mistral Large 4 | $0.70 / $2.10 | Standard; cached input differs. [Inference pricing](https://docs.mistral.ai/inference/pricing) |

**Worked example:** A $0.75 input / $4.50 output model costs $0.12 for 100,000 input tokens and 10,000 output tokens before other charges. An agent can send the same instructions and file contents multiple times. Measure actual usage and cap it before scaling.

| Chat, assistant, or coding agent | Free starting point | Paid trigger or price source |
|---|---|---|
| [ChatGPT / Codex](https://learn.chatgpt.com/docs/pricing) | Free plan with limited Codex access | Plus example: US$20/month. API billing is separate. |
| [Claude / Claude Code](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) | Limited free Claude chat | Pro example: US$20/month before applicable tax. Confirm Claude Code usage limits. |
| [GitHub Copilot](https://github.com/features/copilot/plans) | Copilot Free; eligible verified students can check Student benefits | Pro example: US$10/month. Usage caps and higher tiers differ. |
| [Cursor](https://cursor.com/en-US/pricing), [Windsurf](https://windsurf.com/pricing) | Limited free plans | Verify current regional pricing, included model usage and any overage before checkout. |
| [MiniMax](https://platform.minimax.io/subscribe/token-plan), [Kimi](https://platform.moonshot.ai/), [Z.ai](https://docs.z.ai/) | Compare current chat access separately from developer APIs | MiniMax Token Plan Plus shows US$20/month; this is a subscription, not an API token rate. Read each provider’s current billing docs. |
| [Cline](https://github.com/cline/cline), [Aider](https://aider.chat/docs/llms/ollama.html), [OpenCode](https://opencode.ai/product) | Free/open-source clients; choose a provider or a compatible local model | Provider charges still apply when using a hosted model. A local setup uses your own hardware. |
| [Ollama](https://docs.ollama.com/), [LM Studio](https://lmstudio.ai/pricing), [llama.cpp](https://github.com/ggml-org/llama.cpp) | Run compatible models on supported local hardware | No hosted token fee for local inference; model license, memory, cloud plans and electricity are separate. |
| [Hugging Face](https://huggingface.co/pricing), [PyTorch](https://pytorch.org/), [scikit-learn](https://scikit-learn.org/stable/), [Kaggle Learn](https://www.kaggle.com/learn) | Study models, train small examples, and browse datasets | Check dataset and weights licenses; cloud hardware limits vary. Do not upload confidential data. |
| Images, audio and video | [ComfyUI](https://docs.comfy.org/), [Krita](https://krita.org/), [Audacity](https://www.audacityteam.org/) for local workflows | [Adobe Firefly](https://www.adobe.com/products/firefly/plans.html), [Runway](https://runwayml.com/pricing), and [ElevenLabs](https://elevenlabs.io/pricing) have separate credits and rights terms. Check the exact plan before publishing generated work. |

Use the smallest model that passes your own sample tasks. Keep secrets outside prompts, restrict agent permissions, review diffs and deploy only after tests pass. A free tool should not receive private files just because it has no invoice.

</details>


## Learning and first projects


- [Learning and documentation notes](docs/tool-notes/topics/learning.md)

- [Student paths and projects](docs/learning.md): Build something you can explain and share.

- [Discovery library](docs/discovery.md): Find curated sources and deeper reading.


<details>
<summary>See courses, student offers, and the project ladder</summary>

| Resource | Use it for |
|---|---|
| [CS50x](https://cs50.harvard.edu/x/), [freeCodeCamp](https://www.freecodecamp.org/), [The Odin Project](https://www.theodinproject.com/) | Foundations and web practice. Paid certificates, where offered, are separate. |
| [GitHub Student Developer Pack](https://education.github.com/pack), [Microsoft Learn](https://learn.microsoft.com/training/), [AWS Skill Builder](https://skillbuilder.aws/) | Education offers, hands-on cloud learning, and eligibility rules. Student benefits expire and may require proof of enrollment. |
| [roadmap.sh](https://roadmap.sh/), [Exercism](https://exercism.org/), [Advent of Code](https://adventofcode.com/) | Choose a path, then practice by building something you can explain. |

**Project ladder:** (1) build a CSV checker or a personal site; (2) add automated tests and deploy a small service; (3) make a game or mobile app and test it on another device; (4) add a small AI feature with a spending limit, or keep it local. At every step include setup instructions, a screenshot or demo, a clean example without private data, known limits, and a way to report bugs.

</details>


## Contributing

- [Contribution guide](CONTRIBUTING.md): Suggest a correction or a useful tool.

### Tools from the maintainers
These are UniqueOSS projects, not independent recommendations: [PermissionProof](https://uniqueoss.com/docs/permissionproof) for checking permission behavior, [MergeCrew](https://uniqueoss.com/docs/mergecrew) for reviewing work across separate coding-agent checkouts, and [Notebook Doctor](https://uniqueoss.com/docs/notebookdoctor) for static notebook checks.

### Keep the guide accurate

Open an issue or pull request with the tool’s official link, a specific use case, platforms, free limits, paid trigger, and the date checked. Name the currency, region and billing basis for prices. Disclose affiliation. No referral links, paid placement, copied descriptions, or claims that a tool is free forever. Vendor tools and assets keep their own terms. This guide is independent and does not endorse a provider.

Maintained by [UniqueOSS](https://uniqueoss.com/). The topic-first layout was inspired by [Every Programmer Should Know](https://github.com/mtdvio/every-programmer-should-know); the Toolkit’s guides and comparisons are its own.

## Contributors

<a href="https://github.com/uniqueopensource/developerfieldbook/graphs/contributors"><img src="https://raw.githubusercontent.com/uniqueopensource/developerfieldbook/contributors/contributors.svg" alt="Round avatars of everyone who contributed to this handbook"></a>
