# Choose a software workflow and toolchain

[Toolkit home](../README.md) · [Full handbook](README.md) · [Tool notes](tool-notes/README.md)

Start with one product outcome, one way to prove it works, and one person responsible for the next step. The delivery method controls how you plan and get feedback; the toolchain controls how you build, test, and ship. Choose each independently.

## Agile, Waterfall, and hybrid delivery

| Situation | Approach | Evidence to keep | Common mistake |
| --- | --- | --- | --- |
| Needs are uncertain and users can try small changes often | Agile or another iterative approach | A small working change, the feedback you received, and the decision it changed | Treating daily meetings or adding tickets as proof you delivered value |
| Stable, contractual work has explicit phase gates and required evidence | Waterfall or a plan-driven lifecycle | Agreed requirements, design decisions, test evidence, and approved changes | Waiting until final acceptance to check an early assumption |
| Work must show traceability from requirements through verification | V-model-style planning | A requirement-to-test table and the results at each relevant level | Writing a requirement no one can actually verify |
| A high-impact unknown may invalidate the design | Spiral or risk-driven prototypes | The risk, the smallest experiment, its result, and the next decision | Keeping an experiment alive after it has answered the question |
| The team handles frequent, differently sized requests | Kanban-style flow | Visible work, blocked work, and time from start to finish | Increasing work in progress when the queue is already stuck |
| An iterative team still has fixed acceptance milestones | Hybrid: develop in small increments, preserve the required gates | Working increments plus the evidence required by each gate | Turning every small change into an expensive gate |

Read the [Agile Manifesto principles](https://agilemanifesto.org/principles.html) and [NASA’s software lifecycle guidance](https://swehb.nasa.gov/spaces/7150/pages/16449735/SWE-019%2B-%2BSoftware%2BLife%2BCycle) for the underlying approaches. Use the [Scrum Guide](https://scrumguides.org/scrum-guide.html) if you specifically plan to use Scrum. Agile does not mean Scrum is mandatory; Waterfall does not make testing optional.

### Run the same sample project two ways

Use a local CSV checker that accepts known columns and flags malformed rows.

1. **Name three acceptance cases.** A clean file finishes successfully; a row with a missing required value is flagged; an unreadable file returns a useful error.
2. **Try an iterative plan.** Ship the clean-file case first, show the output to a peer, and use their feedback to improve the error format before implementing the second case.
3. **Try a phase-gated plan.** Agree on all three cases up front, write the handling design, implement it, and collect evidence at acceptance. Record how you would handle a new column requirement without silently changing the agreed scope.
4. **Compare the tradeoff.** Which plan surfaced a confusing message sooner? Which gave a clearer approval trail? Keep the evidence your team needs, not extra ceremony.

## Development, testing, and DevOps

| Step | A small, useful starting point | Done when |
| --- | --- | --- |
| Development | Write a clear input/output contract and get one happy path working locally. See [languages and frameworks](languages.md). | A teammate can run it from a clean checkout and reproduce the sample output. |
| Testing | Cover a normal case and a boundary or failure case. Add an integration check if there is an important hand-off. See [quality and testing](quality.md). | Tests reject a known-bad fixture and pass with the fix. |
| DevOps | Run build and tests on pull requests, pin inputs where practical, and document rollback. See [deployment and release](deployment.md). | You can see the checks for the exact revision and restore the previous local release in a rehearsal. |
| Learn from release | Pick one signal that reflects user impact and one person who will act on it. Use [the debugging guide](debugging.md) to investigate. | A learner can explain what a bad result looks like and how to respond. |

## VS Code extensions and packages

Use [VS Code profiles](https://code.visualstudio.com/docs/configure/profiles) to try extensions in a temporary setup. Check the publisher and whether the feature runs locally before enabling it in a work project. VS Code extensions change the editor; language packages change the program or build, so installing one does not install the other.

For a Python CSV project, start with a tiny reusable parser and its tests before deciding whether to add a parsing package. For a browser app, keep the smallest build setup that handles the browsers you support. Compare candidates in [package choices](package-choices.md), [the workstation guide](setup.md), or the [tool directory](tool-directory.md).

**Try it:** Open a throwaway project in a temporary VS Code profile. Add one official formatting extension, check one visible formatting rule, and remove the profile afterward. Separately, install one pinned package in an isolated project and confirm a clean install runs the sample test. Keep any auth, paid service, or private data out of the exercise.
