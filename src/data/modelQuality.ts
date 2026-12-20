import type { ModelTier } from "./models";
import type { TaskType } from "./workloads";

type Grade = ModelTier | null;

type Profile = readonly [
  Grade, Grade, Grade, Grade, Grade, Grade
];

const TASK_ORDER: readonly TaskType[] = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
  "Code Generation",
  "RAG / Q&A",
  "Agentic / Multi-step",
];

const F = "frontier";
const M = "mid";
const S = "small";
const X = null;

// Conservative quality estimates, not accuracy guarantees.
// Evidence and limitations are documented in MODEL_TIERS.md.

const PROFILES: Record<string, Profile> = {
  "gpt-6.3-astra": [F, F, F, F, F, F],
  "gpt-6.2-sol": [M, M, M, M, M, M],
  "gpt-6-luna": [S, S, S, X, X, X],

  "claude-fable-5-2": [F, F, F, F, F, F],
  "claude-opus-5-5": [F, F, F, F, F, F],
  "claude-sonnet-5-5": [M, M, M, M, M, M],
  "claude-haiku-5-5": [S, S, S, X, X, X],

  "gemini-4-carbon": [F, F, F, F, F, F],
  "gemini-4-hydrogen": [M, M, M, M, M, M],
  "gemini-3.5-flash-lite": [S, S, S, S, S, S],

  "mistral-large-4-0": [F, F, F, F, F, F],
  "mistral-5-flash": [M, M, M, M, M, M],
  "ministral-3b-2512": [S, S, S, X, S, X],

  "deepseek-v4-pro": [F, F, F, F, F, F],
  "deepseek-flash": [S, S, S, M, M, M],

  "moonshotai/Kimi-K3.1-Pro": [F, F, F, F, F, F],
  "nvidia/NVIDIA-Nemotron-3.5-Super-VL": [M, M, M, M, M, M],
  "Qwen/Qwen3.5-9B": [S, S, S, S, S, X],
};

export function getTaskQualityTier(
  modelId: string,
  task: TaskType
): Grade {
  const index = TASK_ORDER.indexOf(task);

  if (index < 0) return null;

  return PROFILES[modelId]?.[index] ?? null;
}

export function fitsKnownOutputLimit(
  modelId: string,
  outputTokens: number
): boolean {
  if (modelId === "gemini-3.5-flash-lite") {
    return outputTokens <= 65536;
  }

  return true;
}
