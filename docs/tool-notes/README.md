# Developer tool notes

[Toolkit home](../../README.md) · [Full handbook](../README.md) · [Tool directory](../tool-directory.md) · 🗂️ [Browse every standalone note by topic](catalog-index.md)

Start with the featured notes below, or open the full topic index above. Each note links to an official source and gives you a small exercise to try.

## AI, models, and experiments

- [Evaluate a small AI feature before launch](ml-quality.md)
- [MLflow](mlflow-tracking.md): Record what changed between two model runs.
- [ONNX Runtime](onnx-runtime.md): Check a model export against its original outputs.
- [OpenVINO](openvino.md): Compare inference on a CPU with a known baseline.
- [Optuna](optuna.md): Tune a small model with a fixed trial budget.
- [TensorBoard](tensorboard.md): Read training and validation curves together.
- [Triton Inference Server](triton-serving.md): Check a local model endpoint before deploying it.

## CI/CD and deployment

- [Celery](celery-worker-restart.md): Verify background jobs across a worker restart.
- [OpenFeature + Unleash](feature-flag-fallbacks.md): Keep a feature switch reversible.

## Databases and data tools

- [Process small datasets locally](local-data-toolkit.md)
- [Apache ECharts](echarts.md): Make a dashboard chart handle missing values.
- [DataFusion](data-uri-query.md): Read a small local dataset using a SQL engine.
- [Kysely + jOOQ](typed-sql-query-tools.md): Keep SQL visible while checking query types.
- [MotherDuck](motherduck.md): Test collaboration on a small SQL dataset.
- [Sqitch + Atlas migration lint](database-migration-rehearsal.md): Rehearse schema changes before using a shared database.
- [sqlite-utils](sqlite-utils.md): Inspect a local SQLite export without another server.

## Debugging, media, and performance

- [JMH](jmh.md): Benchmark a Java method without timing startup.

## Developer roadmaps

- [Flet](flet.md): Prototype a Python desktop flow with clear error states.

## Documentation and learning resources

- [Publish small documentation sites](docs-publishing.md)
- [codespell](codespell.md): Catch common typos without rewriting code examples.
- [mdformat](mdformat.md): Check that Markdown formatting is repeatable.
- [VitePress](vitepress.md): Build a preview for a small documentation site.

## Game development

- [Prototype and debug a 2D game](game-production.md)
- [Rapier](rapier.md): Test collisions in a small game prototype.
- [Rive](rive.md): Check animation state changes before adding art.
- [Yarn Spinner + ink](game-dialogue-scripting.md): Test a conversation before adding art or voice.

## Languages and formatting

- [Explore another programming language](language-labs.md)
- [Hanami](hanami.md): Try a small Ruby application with a clean boundary.
- [Kivy](kivy.md): Verify a Python touch interface at two sizes.
- [ktlint](ktlint.md): Keep Kotlin formatting consistent across editors.
- [Ktor](ktor.md): Check a Kotlin service against one small contract.
- [PlatformIO + Zephyr](first-embedded-build.md): Build a firmware example before choosing hardware.
- [RuboCop](rubocop.md): Make Ruby style checks practical on an existing project.
- [Sorbet](sorbet.md): Add type checks to one Ruby boundary.
- [Vulture](vulture.md): Review possible dead Python code conservatively.

## Libraries and tools

- [Build a friendlier command-line tool](cli-tools.md)
- [deptry](deptry.md): Find missing or unused Python dependency declarations.

## Self-hosted software

- [Apache APISIX](apisix.md): Check local gateway routes before making them public.
- [CUE](cue-configuration-validation.md): Validate an app configuration before startup.

## System design

- [Dapr pub/sub + Temporal](application-events-durable-workflows.md): Choose how a background workflow should survive interruption.

## Testing and quality

- [detekt](detekt.md): Catch maintainability issues in a Kotlin sample.
- [Syft + CycloneDX tools](release-dependency-inventory.md): Record what actually shipped.
- [tox](tox.md): Run the same Python package tests across environments.

## Web development

- [Ant Design](ant-design.md): Test a component library with a real form flow.
- [Comlink](js-parallel-worker.md): Move an expensive task off the page's main thread.
- [Qwik](qwik-first-interaction.md): Test the first interaction on a server-rendered page.
- [Redocly CLI lint + Pact](api-contract-checks.md): Check both the API description and its consumers.
- [Sharp + ImageMagick](web-image-exports.md): Make small, legible images for a web page.
- [WebRTC samples](webrtc-sample-debug.md): Verify browser media setup using a local sample.
- [WXT](browser-extension-starter.md): Test a browser extension on more than one target.

## Workstation and build tooling

- [direnv + devenv](development-environments.md): Keep project settings out of your global shell.
- [Nox](nox.md): Name the development checks people run locally.
- [Nx](project-graph.md): Inspect affected packages before running CI.
- [platformdirs](xdg-cli-config.md): Pick configuration locations consistently across platforms.
