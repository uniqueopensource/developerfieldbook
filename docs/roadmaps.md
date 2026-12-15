# Developer roadmaps by role

[Toolkit home](../README.md) · [All chapters](README.md)

Pick one role and build a small project rather than collecting badges for every topic. The milestones below are original Toolkit paths; the linked roadmaps are interactive references.

| Role | Learn first | Build next | Done when | Interactive guide |
| --- | --- | --- | --- | --- |
| Frontend | HTML, CSS, JS, keyboard navigation | Campus events browser with filters | Narrow screen and keyboard both work; one browser smoke test passes. | [Frontend](https://roadmap.sh/frontend) |
| Backend | HTTP, one runtime, SQL, validation | Inventory API backed by a small database | Invalid input fails cleanly; migration and rollback are documented. | [Backend](https://roadmap.sh/backend) |
| Full stack | Frontend basics, then API/data | Book tracker with add/edit/search | A new user can follow instructions and finish the core flow. | [Full stack](https://roadmap.sh/full-stack) |
| DevOps | Linux, Git, containers, CI, basic cloud billing | Repeatable test-and-deploy pipeline | A fresh build works, health checks pass, and rollback works in staging. | [DevOps](https://roadmap.sh/devops) |
| Android | Kotlin and Compose; layout, state and storage | Offline campus timetable | Install and rotate on a real device; airplane-mode flow works. | [Android](https://roadmap.sh/android) |
| Data analyst | SQL, tidy data, visualization | Weekly sales dashboard from sample CSVs | Source totals reconcile; blank/invalid records have documented handling. | [Data analyst](https://roadmap.sh/data-analyst) |
| AI engineer | Python, baselines, evaluation and cost | Extract categories from synthetic support messages | Compare against rules, score a held-out set, and record cost and errors. | [AI engineer](https://roadmap.sh/ai-engineer) |
| QA and automation | Test design, fixtures, unit/API/browser tests | Test a sample checkout without real payments | Normal and failure cases run in CI with reproducible evidence. | [QA](https://roadmap.sh/qa) |
| Defensive software security | Secrets, least privilege, dependencies, threat modeling | Harden a sample app you control | Document which checks ran, remediate issues, and verify logging avoids secrets. | [OWASP application security guidance](https://cheatsheetseries.owasp.org/) |
| 2D game developer | Scenes, input, collision, assets and export | One playable level with a restart action | Browser or desktop export works on another device, with credits. | [Godot first 2D game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html) |

## Prototype a Go-backed desktop app

[Wails](https://github.com/wailsapp/wails). Connect a single Go function to a small UI and check how an error crosses the boundary. Build on the platforms you intend to ship; verify any WebView and compiler prerequisites on a fresh machine.

## Pick a mobile app starting point based on what you already have

| Starting point | Tool | Small test |
| --- | --- | --- |
| A new React Native app | [Expo](https://docs.expo.dev/) | Open an installable development build on a real phone. Check that the specific native feature you need works outside the simulator. Review hosted build limits if opting into cloud services. |
| An existing browser app you want to bring to mobile | [Capacitor](https://capacitorjs.com/docs) | Package one existing web screen, try Back and keyboard behavior, then check a native plugin on the target OS. A web layout does not automatically feel native. |

Use the smallest physical-device test that exercises the feature you cannot fake on a desktop.

## Sketch the handoff between two services

[Excalidraw](https://github.com/excalidraw/excalidraw). Sketch an API, worker and database before picking infrastructure. Label each arrow with what crosses the boundary, then export an editable copy so someone else can change it without redrawing.

## One useful milestone per week

1. **Setup:** Pin your runtime and commit a working hello-world version. Start with the [language setup guide](languages.md).
2. **Build:** Add one end-to-end workflow using non-sensitive test data. Put the scope and expected behavior in the README.
3. **Test:** Add one normal case, one invalid case and one boundary case. [Testing guide](quality.md).
4. **Share:** Give someone the repo or a demo they can run. Capture the first setup issue they hit, fix it, and accurately report what passed. [Deployment guide](deployment.md).

If you already code, start at the first milestone you cannot prove. Use the [student projects guide](learning.md) to turn the outcome into a portfolio project. See [developer-roadmap on GitHub](https://github.com/nilbuild/developer-roadmap) and the [roadmap.sh master index](https://roadmap.sh/roadmaps) for additional roles and skills. The Toolkit does not reproduce their interactive charts.
