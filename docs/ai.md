# AI tools, coding agents and pricing

[Fieldbook home](../README.md) · [All guides](README.md)

Choose by job: use chat to learn, an editor assistant for short completions, an agent for a bounded code change, or an API to add AI to your app. Start free and pay only when you know the limit you’re hitting.

| Tool | Free starting point | Paid trigger and official source |
| --- | --- | --- |
| ChatGPT / Codex | Free plan with limited Codex access | Plus US$20/month example. [Plans](https://learn.chatgpt.com/docs/pricing); API separate. |
| Claude / Claude Code | Limited free chat | Pro US$20/month example; check coding-agent usage. [Plans](https://claude.com/pricing). |
| GitHub Copilot | Free with limits; eligible verified students can check Student | Pro US$10/month example. [Plans](https://github.com/features/copilot/plans). |
| Cursor / Windsurf | Limited editor plans | Check model usage and overages. [Cursor](https://cursor.com/en-US/pricing), [Windsurf](https://windsurf.com/pricing). |
| Aider, Cline, OpenCode | Open-source clients | Hosted model usage may be billed. [Aider with Ollama](https://aider.chat/docs/llms/ollama.html), [Cline](https://github.com/cline/cline), [OpenCode](https://opencode.ai/docs/console/models). |
| Ollama and LM Studio | Local runtime options | You supply hardware and electricity; confirm model license. [Ollama](https://ollama.com/), [LM Studio pricing](https://lmstudio.ai/pricing). |

## Publish a focused model demo before building a full app

[Gradio](https://github.com/gradio-app/gradio). Start with a local interface backed by a harmless text transformation. Use synthetic examples to check blank input and failures, and confirm the app is not publicly shared unless you explicitly intend it.

## Hosted API examples: US, China and Europe

Snapshot: 15 December 2026. USD per **one million text input / output tokens**; not a subscription. Extra charges can include caching, web search, reasoning, larger context or media.

| Provider and model | Input / output | Official terms |
| --- | --- | --- |
| OpenAI (US), GPT-5.4 mini | $0.75 / $4.50 | [Standard pricing](https://developers.openai.com/api/docs/pricing). |
| Anthropic (US), Claude Sonnet 5.5 | $2.00 / $10.00 | [Standard pricing](https://platform.claude.com/docs/en/about-claude/pricing). |
| Google (US), Gemini 3.1 Flash-Lite | $0.25 / $1.50 | [Paid standard and separate limited free tier](https://aistudio.google.com/docs/pricing). |
| DeepSeek (China), deepseek-flash | $0.15 / $0.60 off-peak; $0.30 / $1.20 peak | [Uncached input and UTC schedule](https://api-docs.deepseek.com/quick_start/pricing/). |
| Alibaba Cloud (China), qwen3.6-flash-2026-04-16 | $0.25 / $1.50 | [International, up to 256K input bracket](https://www.alibabacloud.com/help/en/model-studio/model-pricing). |
| Mistral (France), Mistral Small 4 | $0.15 / $0.60 | [Standard, regional charges may differ](https://docs.mistral.ai/inference/pricing). |

At $0.25/$1.50, 10,000 input + 2,000 output tokens cost $0.0055 before extras. Track retries; do not infer actual spend from the prompt length alone. For other providers such as [MiniMax](https://platform.minimax.io/), [Kimi](https://platform.moonshot.ai/) and [Z.ai](https://docs.z.ai/), verify whether the rate is a plan, a credit pack or per-token billing. Taxes and availability vary by region.

## Keep experiment configurations reproducible

[Hydra](https://hydra.cc/docs/intro/). Create two configurations that differ by one named setting, then save each resolved configuration next to its synthetic result. Confirm that command-line overrides don't silently change the input file or output path.

## Run a fair evaluation

1. Start with a small CSV-summary repo and synthetic data. Save a working baseline.
2. Use the same task in every tool: preserve leading zeros in IDs; add tests for 00974 and a blank ID; keep the patch small. Use a fresh branch or local copy for each run. Keep edit and command approvals on; no production credentials, deployment, or automatic push.
3. For a local option, install Ollama or LM Studio, download a supported model, then verify the client points to the local runtime instead of a hosted API. For cloud usage, use a separate project/key and set a budget limit where available; alerts are not always caps.
4. Run tests yourself. Record tests passed, unrelated files touched, time including review, model/version, and billed cost. Try three runs from the same baseline and report passes out of attempts.

## Version training data separately from code

[DVC](https://doc.dvc.org/start). Use a tiny synthetic dataset with two versions. Restore the earlier data revision with its matching code and compare hashes. Check remote storage access and do not upload private datasets for the exercise.

## AI media and machine learning

[PyTorch](https://pytorch.org/tutorials/), [scikit-learn](https://scikit-learn.org/stable/), and [Hugging Face](https://huggingface.co/docs) cover training, evaluation, and models. For media, compare local [ComfyUI](https://docs.comfy.org/) with hosted [Adobe Firefly](https://www.adobe.com/products/firefly/plans.html), [Runway](https://runwayml.com/pricing), or [ElevenLabs](https://elevenlabs.io/pricing). Check credit renewal, output rights, consent for voices/likenesses, and rights to input media before making a public release.

### Practical tool notes

- [Evaluate a small AI feature before launch](tool-notes/ml-quality.md)
