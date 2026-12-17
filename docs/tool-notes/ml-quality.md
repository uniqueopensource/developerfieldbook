# Evaluate a small AI feature before launch

[Tool notes](README.md) · [Related guide](../ai.md)

Create a synthetic set of 20 inputs with known expected answers. Compare a baseline to one change at a time.

| Tool | Platform | Try it for | Cost or practical limit |
| --- | --- | --- | --- |
| [Ragas](https://docs.ragas.io/) | Python | Compare a retrieval change on a small question-and-answer set. | Open-source library; configured external models can incur charges. |
| [DeepEval](https://deepeval.com/docs/getting-started) | Python | Turn a response-quality threshold into a repeatable test. | Open-source framework; judge providers and hosted features have separate terms. |
| [Inspect AI](https://inspect.aisi.org.uk/) | Python | Describe a small evaluation with explicit inputs, solver and scorer. | Open-source framework; model access is separate. |
| [TruLens](https://www.trulens.org/) | Python | Inspect retrieval context and compare scores across two versions. | Open-source library; configured judge models can incur usage charges. |
| [Evidently](https://docs.evidentlyai.com/) | Python | Check how input distributions differ between two synthetic batches. | Open-source library; cloud offerings have separate terms. |
| [Giskard](https://docs.giskard.ai/) | Python | Check output quality with a fixed set of benign prompts. | Check the current package license and external model costs before adoption. |
| [Phoenix](https://arize.com/docs/phoenix) | Python and browser UI | Trace how a local experiment retrieved and summarized source material. | Open-source local project; hosted tiers and external models are separate. |

## First exercise

Keep a fixed evaluation set and report sample size, failures and time per run. Separate deterministic checks from judge scores. Use local or synthetic data when a tool asks for a hosted model.

Official links checked: 2026-12-16. Verify licenses, platform support, and hosted terms before committing to a tool.
