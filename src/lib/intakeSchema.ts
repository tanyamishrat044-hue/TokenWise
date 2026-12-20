import { getModelById } from "@/data/models";

import {
  TASK_TYPES,
  QUALITY_REQUIREMENTS,
} from "@/data/workloads";

import type {
  WorkloadLine,
  TaskType,
  QualityRequirement,
} from "@/data/workloads";

export const INFERRED_FIELDS = [
  "provider",
  "modelId",
  "monthlyRequests",
  "inputTokens",
  "outputTokens",
  "taskType",
  "quality",
  "prefixPercent",
  "batchPercent",
] as const;

export type InferredField =
  (typeof INFERRED_FIELDS)[number];

export type ExtractedWorkload =
  Omit<WorkloadLine, "id"> & {
    inferredFields: InferredField[];
  };

export const INTAKE_JSON_SCHEMA = {
  type: "object",
  required: ["lines"],
  properties: {
    lines: {
      type: "array",
      items: {
        type: "object",
        required: [
          ...INFERRED_FIELDS,
          "inferredFields",
        ],
        properties: {
          provider: { type: "string" },
          modelId: { type: "string" },
          monthlyRequests: { type: "integer" },
          inputTokens: { type: "integer" },
          outputTokens: { type: "integer" },
          taskType: { type: "string" },
          quality: { type: "string" },
          prefixPercent: { type: "integer" },
          batchPercent: { type: "integer" },
          inferredFields: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
    },
  },
};

function isObject(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isValidInteger(
  value: unknown,
  min: number,
  max: number
): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value >= min &&
    value <= max
  );
}

export function parseIntakeOutput(
  value: unknown
): ExtractedWorkload[] {
  if (
    !isObject(value) ||
    !Array.isArray(value.lines) ||
    value.lines.length < 1 ||
    value.lines.length > 5
  ) {
    throw new Error("Invalid workload lines.");
  }

  return value.lines.map((line: unknown) => {
    if (!isObject(line)) {
      throw new Error("Invalid workload object.");
    }

    if (
      typeof line.provider !== "string" ||
      typeof line.modelId !== "string" ||
      getModelById(line.modelId)?.provider !== line.provider
    ) {
      throw new Error("Unknown provider or model.");
    }

    if (
      !TASK_TYPES.includes(line.taskType as TaskType) ||
      !QUALITY_REQUIREMENTS.includes(
        line.quality as QualityRequirement
      )
    ) {
      throw new Error("Invalid task or quality requirement.");
    }

    if (
      !isValidInteger(line.monthlyRequests, 1, 1000000000) ||
      !isValidInteger(line.inputTokens, 1, 100000) ||
      !isValidInteger(line.outputTokens, 0, 100000) ||
      !isValidInteger(line.prefixPercent, 0, 100) ||
      !isValidInteger(line.batchPercent, 0, 100)
    ) {
      throw new Error("Invalid numeric workload values.");
    }

    if (
      !Array.isArray(line.inferredFields) ||
      line.inferredFields.length > 9 ||
      !line.inferredFields.every(
        (field) =>
          typeof field === "string" &&
          INFERRED_FIELDS.includes(field as InferredField)
      )
    ) {
      throw new Error("Invalid inferred field metadata.");
    }

    return {
      provider: line.provider,
      modelId: line.modelId,
      monthlyRequests: line.monthlyRequests,
      inputTokens: line.inputTokens,
      outputTokens: line.outputTokens,
      taskType: line.taskType as TaskType,
      quality: line.quality as QualityRequirement,
      prefixPercent: line.prefixPercent,
      batchPercent: line.batchPercent,
      inferredFields: [
        ...new Set(line.inferredFields as InferredField[]),
      ],
    };
  });
}