# TokenWise — Model Quality Tiers

Last reviewed: 2026-12-21

## Methodology

TokenWise uses deterministic, task-specific quality estimates
based on public model cards and provider documentation.

These tiers are engineering judgments, not guarantees of
equivalent accuracy across providers.

- F: Frontier-class candidate
- M: Mid-tier candidate
- S: Small or cost-efficient candidate
- X: Excluded because suitable evidence is insufficient

## Task-specific quality matrix

| Model                        | Chat | Extraction | Summary | Coding | RAG | Agentic |
| ---------------------------- | ---- | ---------- | ------- | ------ | --- | ------- |
| GPT-6.3 Astra                | F    | F          | F       | F      | F   | F       |
| GPT-6.2 Sol                  | M    | M          | M       | M      | M   | M       |
| GPT-6 Luna                   | S    | S          | S       | X      | X   | X       |
| Claude Fable 5.2             | F    | F          | F       | F      | F   | F       |
| Claude Opus 5.5              | F    | F          | F       | F      | F   | F       |
| Claude Sonnet 5.5            | M    | M          | M       | M      | M   | M       |
| Claude Haiku 5.5             | S    | S          | S       | X      | X   | X       |
| Gemini Carbon                | F    | F          | F       | F      | F   | F       |
| Gemini Hydrogen              | M    | M          | M       | M      | M   | M       |
| Gemini 3.5 Flash-Lite        | S    | S          | S       | S      | S   | S       |
| Mistral Large 4              | F    | F          | F       | F      | F   | F       |
| Mistral 5 Flash              | M    | M          | M       | M      | M   | M       |
| Ministral 3 3B               | S    | S          | S       | X      | S   | X       |
| DeepSeek V4 Pro              | F    | F          | F       | F      | F   | F       |
| DeepSeek V4.1 Flash          | S    | S          | S       | M      | M   | M       |
| Kimi K3.1 Pro                | F    | F          | F       | F      | F   | F       |
| NVIDIA Nemotron 3.5 Super VL | M    | M          | M       | M      | M   | M       |
| Qwen 3.5 9B                  | S    | S          | S       | S      | S   | X       |

## Evidence and rationale

### OpenAI

- GPT-6.3 Astra: positioned for challenging reasoning,
  coding and professional workflows.
- GPT-6.2 Sol: balanced candidate for everyday coding
  and multi-step workflows.
- GPT-6 Luna: suitable for bounded and repeated tasks,
  including extraction and routine requests.

Source:
https://developers.openai.com/api/docs/models

Model selection:
https://developers.openai.com/api/docs/guides/model-selection

### Anthropic

- Fable 5.2: advanced reasoning and long-horizon work.
- Opus 5.5: complex coding and autonomous workflows.
- Sonnet 5.5: well-scoped coding and enterprise tasks.
- Haiku 5.5: efficient classification, extraction
  and other high-volume tasks.

Sources:

- https://platform.claude.com/docs/en/models/fable-5-2/overview
- https://platform.claude.com/docs/en/models/opus-5-5/overview
- https://platform.claude.com/docs/en/models/sonnet-5-5/overview
- https://platform.claude.com/docs/en/models/haiku-5-5/overview

### Google Gemini

- Carbon: advanced reasoning, coding and agentic work.
- Hydrogen: efficient everyday coding and agentic workflows.
- Flash-Lite: economical classification, document processing
  and focused subagent tasks. Complex tasks require testing.

Sources:

- https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/
- https://deepmind.google/models/model-cards/gemini-4-hydrogen/
- https://deepmind.google/models/model-cards/gemini-3-5-flash-lite/

### Mistral

- Large 4: instruction following, reasoning and agentic work.
- Mistral 5 Flash: capable coding and reasoning model;
  conservatively ranked mid-tier. Public-preview availability
  prevents automatic migration recommendations.
- Ministral 3 3B: compact model for bounded language,
  extraction and document tasks.

Sources:

- https://docs.mistral.ai/models/mistral-large-4-0
- https://docs.mistral.ai/models/model-cards/mistral-5-flash
- https://docs.mistral.ai/models/ministral-3-3b-25-12

### DeepSeek

- V4 Pro: advanced reasoning and tool-assisted workflows.
- V4.1 Flash: cost-efficient model with improved coding
  and long-horizon agent performance. Its mid-tier placement
  for complex tasks reflects conservative judgment.

The direct API lists only two distinct models at review.
A third model has not been invented.

Sources:

- https://api-docs.deepseek.com/quick_start/pricing/
- https://api-docs.deepseek.com/news/news260813/
- https://api-docs.deepseek.com/news/news261214/

### Together AI

- Kimi K3.1 Pro: advanced reasoning, coding and agentic work.
- Nemotron 3.5 Super VL: coding, tool-assisted workflows
  and document question answering.
- Qwen 3.5 9B: compact model with published instruction
  following, knowledge and coding evaluations.

Sources:

- https://docs.together.ai/docs/serverless/models
- https://huggingface.co/moonshotai/Kimi-K3.1-Pro
- https://catalog.ngc.nvidia.com/orgs/nim/nvidia/models/nemotron-3.5-super-vl-120b-a12b/-
- https://huggingface.co/Qwen/Qwen3.5-9B

## Recommendation policy

- Must stay frontier: only frontier-tier alternatives.
- Good enough is fine: mid-tier or frontier alternatives.
- Cheapest that works: small-tier candidates for routine
  tasks; at least mid-tier for complex tasks.
- Unknown task suitability excludes a replacement candidate.
- Routing assumes that 25% of routine traffic is easier.
- Preview models are not automatic migration targets.

## Limitations

The sources establish model positioning and demonstrated
capabilities, but do not prove equal performance on every
customer workload. Several routine-task placements are
inferred from general model capabilities.

Frontier labels are provisional classifications, not a
globally calibrated leaderboard.

Users should evaluate candidate models on representative
prompts before migration. Context and output limits,
tokenizer differences, latency, reasoning token usage,
and domain-specific quality require further validation.

Implementation: src/data/modelQuality.ts
