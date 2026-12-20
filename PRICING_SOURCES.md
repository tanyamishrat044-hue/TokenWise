# TokenWise — Pricing Sources

Last checked: 2026-12-21

All prices below are in USD per 1 million tokens.
The catalog uses standard paid text inference rates.

## OpenAI

Source: https://developers.openai.com/api/docs/pricing

| Model         | Input | Output | Cache read | Cache write | Batch input | Batch output |
| ------------- | ----: | -----: | ---------: | ----------: | ----------: | -----------: |
| GPT-6.3 Astra |     8 |     40 |       0.40 |          10 |           4 |           20 |
| GPT-6.2 Sol   |     2 |     10 |       0.10 |        2.50 |           1 |            5 |
| GPT-6 Luna    |  0.10 |   0.50 |       0.01 |       0.125 |        0.05 |         0.25 |

Standard short-context rates and 30-minute cache
write pricing are used.

## Anthropic

Source: https://platform.claude.com/docs/en/about-claude/pricing

| Model             | Input | Output | Cache read | Cache write | Batch input | Batch output |
| ----------------- | ----: | -----: | ---------: | ----------: | ----------: | -----------: |
| Claude Fable 5.2  |     8 |     40 |       0.20 |          10 |           4 |           20 |
| Claude Opus 5.5   |     4 |     20 |       0.20 |           5 |           2 |           10 |
| Claude Sonnet 5.5 |     2 |     10 |       0.10 |        2.50 |           1 |            5 |
| Claude Haiku 5.5  |  0.10 |   0.50 |       0.01 |       0.125 |        0.05 |         0.25 |

Five-minute cache writes are used.
Haiku rates apply to prompts up to 100,000 tokens.

## Google Gemini

Source: https://aistudio.google.com/docs/pricing

| Model                 | Input | Output | Cache read | Batch input | Batch output |
| --------------------- | ----: | -----: | ---------: | ----------: | -----------: |
| Gemini Carbon         |     4 |     20 |       0.20 |           2 |           10 |
| Gemini Hydrogen       |  1.50 |   7.50 |      0.075 |        0.75 |         3.75 |
| Gemini 3.5 Flash-Lite |  0.30 |   2.50 |       0.03 |        0.15 |         1.25 |

Only implicit caching is modeled.
Explicit cache storage is excluded.
Output prices include billable thinking tokens.

Caching documentation:
https://aistudio.google.com/docs/caching

## Mistral

Sources:

- https://docs.mistral.ai/inference/pricing
- https://docs.mistral.ai/inference/batch-processing
- https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview

| Model            | Input | Output | Cache read | Batch input | Batch output |
| ---------------- | ----: | -----: | ---------: | ----------: | -----------: |
| Mistral Large 4  |  0.70 |   2.10 |       0.07 |        0.35 |         1.05 |
| Mistral 5 Flash  |  0.21 |   0.60 |      0.025 |       0.105 |         0.30 |
| Ministral 3 (3B) |  0.10 |   0.10 |        N/A |        0.05 |         0.05 |

Mistral 5 Flash is a public-preview model.
Caching savings for Ministral 3 (3B) are excluded
because current sources do not consistently list
a discounted cache rate.

## DeepSeek

Source:
https://api-docs.deepseek.com/quick_start/pricing/

| Model               | Input | Output | Cache read |
| ------------------- | ----: | -----: | ---------: |
| DeepSeek V4 Pro     |  1.32 |   3.96 |      0.044 |
| DeepSeek V4.1 Flash |  0.30 |   1.20 |      0.006 |

Peak-hour prices are used as a conservative estimate.
No batch discount is modeled.

The direct API currently lists two distinct models.
A third model has not been invented to fill the
missing catalog tier.

## Together AI

Sources:

- https://docs.together.ai/docs/serverless/models
- https://www.together.ai/pricing
- https://docs.together.ai/docs/inference/batch/overview

| Model                        | Input | Output | Cache read |
| ---------------------------- | ----: | -----: | ---------: |
| Kimi K3.1 Pro                |     2 |     10 |       0.20 |
| NVIDIA Nemotron 3.5 Super VL |  0.15 |   0.50 |       0.02 |
| Qwen 3.5 9B                  |  0.17 |   0.25 |        N/A |

No discounted batch rates are modeled for these
three models.

## Calculation assumptions and limitations

- All estimates use USD.
- Missing discounts are represented by null.
- A null cache-write price does not mean free input.
  Normal input pricing applies on cache misses.
- The current rate snapshot is intended for workloads
  with up to 100,000 input tokens per request.
- Longer context pricing must be handled separately.
- Cache savings depend on eligible prefixes, cache
  lifetime and actual cache-hit rates.
- Batch and caching discounts must not be double-counted.
- Taxes, regional premiums and external tool fees
  are excluded.
- Catalog tiers are provisional provider-relative
  categories, not validated task-specific quality tiers.
- The fictional Meterline discount of 20% comes
  from the assignment brief, not provider pricing.
