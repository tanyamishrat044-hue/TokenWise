
export type ModelTier = "frontier" | "mid" | "small";

export type AIModel = {
  id: string;
  name: string;
  provider: string;
  tier: ModelTier;

  inputPrice: number;
  outputPrice: number;

  supportsCaching: boolean;
  cachedInputPrice: number | null;
  cacheWritePrice: number | null;

  supportsBatch: boolean;
  batchInputPrice: number | null;
  batchOutputPrice: number | null;

  source: string;
  lastVerified: string;
};

const SOURCES = {
  OpenAI: "https://developers.openai.com/api/docs/pricing",
  Anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  Google: "https://aistudio.google.com/docs/pricing",
  Mistral: "https://docs.mistral.ai/inference/pricing",
  DeepSeek: "https://api-docs.deepseek.com/quick_start/pricing/",
  Together: "https://docs.together.ai/docs/serverless/models",
};

type Provider = keyof typeof SOURCES;

// All prices are USD per 1 million tokens.
function createModel(
  id: string,
  name: string,
  provider: Provider,
  tier: ModelTier,
  inputPrice: number,
  outputPrice: number,
  cachedInputPrice: number | null,
  cacheWritePrice: number | null,
  batchInputPrice: number | null,
  batchOutputPrice: number | null
): AIModel {
  return {
    id,
    name,
    provider,
    tier,
    inputPrice,
    outputPrice,
    supportsCaching: cachedInputPrice !== null,
    cachedInputPrice,
    cacheWritePrice,
    supportsBatch:
      batchInputPrice !== null && batchOutputPrice !== null,
    batchInputPrice,
    batchOutputPrice,
    source: SOURCES[provider],
    lastVerified: "2026-12-21",
  };
}

export const AI_MODELS: AIModel[] = [

  // OPENAI
  createModel(
    "gpt-6.3-astra", "GPT-6.3 Astra",
    "OpenAI", "frontier",
    8, 40, 0.40, 10, 4, 20
  ),
  createModel(
    "gpt-6.2-sol", "GPT-6.2 Sol",
    "OpenAI", "mid",
    2, 10, 0.10, 2.50, 1, 5
  ),
  createModel(
    "gpt-6-luna", "GPT-6 Luna",
    "OpenAI", "small",
    0.10, 0.50, 0.01, 0.125, 0.05, 0.25
  ),

  // ANTHROPIC
  createModel(
    "claude-fable-5-2", "Claude Fable 5.2",
    "Anthropic", "frontier",
    8, 40, 0.20, 10, 4, 20
  ),
  createModel(
    "claude-opus-5-5", "Claude Opus 5.5",
    "Anthropic", "frontier",
    4, 20, 0.20, 5, 2, 10
  ),
  createModel(
    "claude-sonnet-5-5", "Claude Sonnet 5.5",
    "Anthropic", "mid",
    2, 10, 0.10, 2.50, 1, 5
  ),
  createModel(
    "claude-haiku-5-5", "Claude Haiku 5.5",
    "Anthropic", "small",
    0.10, 0.50, 0.01, 0.125, 0.05, 0.25
  ),

  // GOOGLE GEMINI
  createModel(
    "gemini-4-carbon", "Gemini Carbon",
    "Google", "frontier",
    4, 20, 0.20, null, 2, 10
  ),
  createModel(
    "gemini-4-hydrogen", "Gemini Hydrogen",
    "Google", "mid",
    1.50, 7.50, 0.075, null, 0.75, 3.75
  ),
  createModel(
    "gemini-3.5-flash-lite", "Gemini 3.5 Flash-Lite",
    "Google", "small",
    0.30, 2.50, 0.03, null, 0.15, 1.25
  ),

  // MISTRAL
  createModel(
    "mistral-large-4-0", "Mistral Large 4",
    "Mistral", "frontier",
    0.70, 2.10, 0.07, null, 0.35, 1.05
  ),
  createModel(
    "mistral-5-flash", "Mistral 5 Flash (Preview)",
    "Mistral", "mid",
    0.21, 0.60, 0.025, null, 0.105, 0.30
  ),
  createModel(
    "ministral-3b-2512", "Ministral 3 (3B)",
    "Mistral", "small",
    0.10, 0.10, null, null, 0.05, 0.05
  ),

  // DEEPSEEK - Conservative peak pricing
  createModel(
    "deepseek-v4-pro", "DeepSeek V4 Pro",
    "DeepSeek", "frontier",
    1.32, 3.96, 0.044, null, null, null
  ),
  createModel(
    "deepseek-flash", "DeepSeek V4.1 Flash",
    "DeepSeek", "small",
    0.30, 1.20, 0.006, null, null, null
  ),

  // TOGETHER AI - Hosted open-weight models
  createModel(
    "moonshotai/Kimi-K3.1-Pro", "Kimi K3.1 Pro",
    "Together", "frontier",
    2, 10, 0.20, null, null, null
  ),
  createModel(
    "nvidia/NVIDIA-Nemotron-3.5-Super-VL",
    "NVIDIA Nemotron 3.5 Super VL",
    "Together", "mid",
    0.15, 0.50, 0.02, null, null, null
  ),
  createModel(
    "Qwen/Qwen3.5-9B", "Qwen 3.5 9B",
    "Together", "small",
    0.17, 0.25, null, null, null, null
  ),
];

export const PROVIDERS = [
  ...new Set(AI_MODELS.map((model) => model.provider)),
];

export function getModelsByProvider(provider: string) {
  return AI_MODELS.filter(
    (model) => model.provider === provider
  );
}

export function getModelById(id: string) {
  return AI_MODELS.find((model) => model.id === id);
}
