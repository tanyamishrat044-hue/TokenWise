
import { test } from "node:test";
import { strict as assert } from "node:assert";

import {
  calculateCurrentCost,
  optimizeWorkload,
  optimizeAllWorkloads,
} from "../src/lib/costEngine";

import { createWorkload } from "../src/data/workloads";

test("Calculates correct current monthly cost", () => {
  const workload = createWorkload("test-1");

  assert.equal(
    calculateCurrentCost(workload),
    280
  );
});

test("Optimized cost never exceeds current cost", () => {
  const result = optimizeWorkload(
    createWorkload("test-2")
  );

  assert.ok(
    result.optimizedMonthlyCost <=
      result.currentMonthlyCost
  );
});

test("Annual savings equal monthly savings times 12", () => {
  const result = optimizeWorkload(
    createWorkload("test-3")
  );

  assert.equal(
    result.annualSavings,
    result.monthlySavings * 12
  );
});

test("Rejects negative request counts", () => {
  const workload = {
    ...createWorkload("test-4"),
    monthlyRequests: -100,
  };

  assert.throws(
    () => optimizeWorkload(workload),
    /Invalid workload/
  );
});

test("Rejects invalid percentages", () => {
  const workload = {
    ...createWorkload("test-5"),
    batchPercent: 120,
  };

  assert.throws(
    () => optimizeWorkload(workload),
    /Invalid workload/
  );
});

test("Respects frontier-only quality policy", () => {
  const workload = {
    ...createWorkload("test-6"),
    quality: "Must stay frontier" as const,
  };

  const result = optimizeWorkload(workload);

  assert.equal(
    result.recommendedModel.tier,
    "frontier"
  );

  assert.equal(result.routedModel, null);
});

test("Savings are not double-counted", () => {
  const result = optimizeWorkload({
    ...createWorkload("test-7"),
    inputTokens: 8000,
    prefixPercent: 75,
    batchPercent: 50,
  });

  const total =
    result.savings.downgrade +
    result.savings.routing +
    result.savings.caching +
    result.savings.batch;

  assert.ok(
    Math.abs(total - result.monthlySavings) < 0.000001
  );
});

test("Committed capacity uses the assumed 20 percent discount", () => {
  const result = optimizeWorkload(
    createWorkload("test-8")
  );

  assert.ok(
    Math.abs(
      result.withCommitmentMonthlyCost -
        result.optimizedMonthlyCost * 0.80
    ) < 0.000001
  );
});

test("Aggregates multiple workloads correctly", () => {
  const result = optimizeAllWorkloads([
    createWorkload("test-9a"),
    createWorkload("test-9b"),
  ]);

  assert.equal(result.currentMonthlyCost, 560);
  assert.equal(result.results.length, 2);
});

test("Returns zero basic savings for an efficient workload", () => {
  const result = optimizeWorkload({
    ...createWorkload("test-10"),
    provider: "Mistral",
    modelId: "ministral-3b-2512",
    quality: "Cheapest that works",
    prefixPercent: 0,
    batchPercent: 0,
  });

  assert.equal(result.monthlySavings, 0);
});

test("Calculation is deterministic", () => {
  const workload = createWorkload("test-11");

  assert.deepEqual(
    optimizeWorkload(workload),
    optimizeWorkload(workload)
  );
});
