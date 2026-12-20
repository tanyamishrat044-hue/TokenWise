
export const TASK_TYPES = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
  "Code Generation",
  "RAG / Q&A",
  "Agentic / Multi-step",
] as const;

export const QUALITY_REQUIREMENTS = [
  "Must stay frontier",
  "Good enough is fine",
  "Cheapest that works",
] as const;

export type TaskType = (typeof TASK_TYPES)[number];

export type QualityRequirement =
  (typeof QUALITY_REQUIREMENTS)[number];

export type WorkloadLine = {
  id: string;
  provider: string;
  modelId: string;
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: TaskType;
  quality: QualityRequirement;
  prefixPercent: number;
  batchPercent: number;
};

export const WORKLOAD_STORAGE_KEY = "tokenwise-workloads";

export function createWorkload(id: string): WorkloadLine {
  return {
    id,
    provider: "OpenAI",
    modelId: "gpt-6.3-astra",
    monthlyRequests: 10000,
    inputTokens: 1000,
    outputTokens: 500,
    taskType: "Chat",
    quality: "Good enough is fine",
    prefixPercent: 0,
    batchPercent: 0,
  };
}
