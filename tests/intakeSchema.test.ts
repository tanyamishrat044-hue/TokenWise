import test from "node:test";
import assert from "node:assert/strict";

import { parseIntakeOutput } from "../src/lib/intakeSchema";
import { createWorkload } from "../src/data/workloads";

const workload = {
  ...createWorkload("test-intake"),
  inferredFields: ["inputTokens", "outputTokens"],
};

test("Accepts valid AI workload output", () => {
  const result = parseIntakeOutput({
    lines: [workload],
  });

  assert.equal(result.length, 1);
  assert.equal(
    result[0].monthlyRequests,
    workload.monthlyRequests
  );
  assert.deepEqual(
    result[0].inferredFields,
    ["inputTokens", "outputTokens"]
  );
});

test("Rejects unknown AI models", () => {
  assert.throws(() =>
    parseIntakeOutput({
      lines: [
        {
          ...workload,
          modelId: "unknown-model",
        },
      ],
    })
  );
});

test("Rejects negative AI request counts", () => {
  assert.throws(() =>
    parseIntakeOutput({
      lines: [
        {
          ...workload,
          monthlyRequests: -100,
        },
      ],
    })
  );
});

test("Rejects invalid AI percentages", () => {
  assert.throws(() =>
    parseIntakeOutput({
      lines: [
        {
          ...workload,
          batchPercent: 150,
        },
      ],
    })
  );
});

test("Rejects invalid inferred field names", () => {
  assert.throws(() =>
    parseIntakeOutput({
      lines: [
        {
          ...workload,
          inferredFields: ["invalid-field"],
        },
      ],
    })
  );
});