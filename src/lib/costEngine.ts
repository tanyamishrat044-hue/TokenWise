import { getTaskQualityTier, fitsKnownOutputLimit } from "../data/modelQuality";

import {
  AI_MODELS,
  getModelById,
} from "../data/models";

import type {
  AIModel,
  ModelTier,
} from "../data/models";

import type {
  WorkloadLine,
} from "../data/workloads";

const MILLION = 1000000;

const CACHE_HIT_RATE = 0.70;
const ROUTING_SHARE = 0.25;
const COMMITTED_DISCOUNT = 0.20;

const TIER_RANK: Record<ModelTier, number> = {
  small: 1,
  mid: 2,
  frontier: 3,
};

const SIMPLE_TASKS = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
];

// Provisional task-aware quality policy.
function requiredTier(line: WorkloadLine): ModelTier {
  if (line.quality === "Must stay frontier") {
    return "frontier";
  }

  if (line.quality === "Good enough is fine") {
    return "mid";
  }

  return SIMPLE_TASKS.includes(line.taskType)
    ? "small"
    : "mid";
}

function validateWorkload(line: WorkloadLine) {
  const integers = [
    line.monthlyRequests,
    line.inputTokens,
    line.outputTokens,
    line.prefixPercent,
    line.batchPercent,
  ];

  if (
    !integers.every(Number.isSafeInteger) ||
    line.monthlyRequests < 1 ||
    line.monthlyRequests > 1000000000 ||
    line.inputTokens < 1 ||
    line.inputTokens > 100000 ||
    line.outputTokens < 0 ||
    line.outputTokens > 100000 ||
    line.prefixPercent < 0 ||
    line.prefixPercent > 100 ||
    line.batchPercent < 0 ||
    line.batchPercent > 100
  ) {
    throw new Error("Invalid workload values.");
  }

  const model = getModelById(line.modelId);

  if (!model || model.provider !== line.provider) {
    throw new Error("Invalid provider or model.");
  }

  return model;
}

function baseCost(
  line: WorkloadLine,
  model: AIModel,
  requests: number
) {
  return (
    requests *
    (
      line.inputTokens * model.inputPrice +
      line.outputTokens * model.outputPrice
    )
  ) / MILLION;
}

export function calculateCurrentCost(
  line: WorkloadLine
) {
  const model = validateWorkload(line);

  return baseCost(
    line,
    model,
    line.monthlyRequests
  );
}

function minimumCachePrefix(model: AIModel) {
  if (model.provider === "OpenAI") return 1024;
  if (model.provider === "Anthropic") return 512;

  // 4096 is a conservative modeling assumption
  // where the exact minimum is not verified.
  return 4096;
}

function estimateTraffic(
  line: WorkloadLine,
  model: AIModel,
  requests: number
) {
  const originalCost = baseCost(
    line, model, requests
  );

  let batchRequests = 0;
  let batchSavings = 0;
  let cachingSavings = 0;

  // Batch processing
  if (
    model.supportsBatch &&
    model.batchInputPrice !== null &&
    model.batchOutputPrice !== null
  ) {
    const eligible = Math.floor(
      requests * line.batchPercent / 100
    );

    const batchCost =
      eligible *
      (
        line.inputTokens * model.batchInputPrice +
        line.outputTokens * model.batchOutputPrice
      ) / MILLION;

    const potentialSavings =
      baseCost(line, model, eligible) - batchCost;

    if (potentialSavings > 0) {
      batchRequests = eligible;
      batchSavings = potentialSavings;
    }
  }

  // Cache only non-batch traffic to avoid double-counting.
  const liveRequests = requests - batchRequests;

  const prefixTokens = Math.floor(
    line.inputTokens * line.prefixPercent / 100
  );

  if (
    model.supportsCaching &&
    model.cachedInputPrice !== null &&
    prefixTokens >= minimumCachePrefix(model) &&
    liveRequests > 1
  ) {
    const cacheHits = Math.floor(
      liveRequests * CACHE_HIT_RATE
    );

    const cacheMisses = liveRequests - cacheHits;

    const originalPrefixCost =
      liveRequests * prefixTokens *
      model.inputPrice / MILLION;

    const optimizedPrefixCost =
      prefixTokens *
      (
        cacheHits * model.cachedInputPrice +
        cacheMisses *
        (model.cacheWritePrice ?? model.inputPrice)
      ) / MILLION;

    cachingSavings = Math.max(
      0,
      originalPrefixCost - optimizedPrefixCost
    );
  }

  return {
    originalCost,
    batchSavings,
    cachingSavings,
    optimizedCost:
      originalCost - batchSavings - cachingSavings,
  };
}

type TrafficGroup = {
  model: AIModel;
  requests: number;
};

type Strategy = "keep" | "downgrade" | "routing";

function evaluatePlan(
  line: WorkloadLine,
  strategy: Strategy,
  groups: TrafficGroup[]
) {
  const costs = groups.map((group) =>
    estimateTraffic(
      line,
      group.model,
      group.requests
    )
  );

  return {
    strategy,
    groups,

    baseCost: costs.reduce(
      (sum, cost) => sum + cost.originalCost, 0
    ),

    optimizedCost: costs.reduce(
      (sum, cost) => sum + cost.optimizedCost, 0
    ),

    cachingSavings: costs.reduce(
      (sum, cost) => sum + cost.cachingSavings, 0
    ),

    batchSavings: costs.reduce(
      (sum, cost) => sum + cost.batchSavings, 0
    ),
  };
}

export function optimizeWorkload(
  line: WorkloadLine
) {
  const currentModel = validateWorkload(line);

  const currentCost = calculateCurrentCost(line);

  const minimumTier = requiredTier(line);

  const taskRank = (model: AIModel): number => {
    const tier = getTaskQualityTier(model.id, line.taskType);

    if (
      !tier ||
      !fitsKnownOutputLimit(model.id, line.outputTokens)
    ) {
      return 0;
    }

    return TIER_RANK[tier];
  };

  // Keep the current model as the baseline option.
  const baselinePlan = evaluatePlan(
    line,
    "keep",
    [{
      model: currentModel,
      requests: line.monthlyRequests,
    }]
  );

  let bestPlan = baselinePlan;

  const eligibleModels = AI_MODELS.filter(
    (model) =>
      taskRank(model) >= TIER_RANK[minimumTier] &&
      (
        model.id === currentModel.id ||
        !model.name.includes("(Preview)")
      )
  );

  // Compare eligible replacement models.
  const modelOptions = eligibleModels
    .map((model) => ({
      model: { ...model, tier: getTaskQualityTier(model.id, line.taskType) ?? model.tier },
      cost: estimateTraffic(
        line,
        model,
        line.monthlyRequests
      ),
    }))
    .sort(
      (a, b) =>
        a.cost.optimizedCost - b.cost.optimizedCost
    );

  for (const option of modelOptions) {
    if (
      option.model.id === currentModel.id ||
      option.cost.originalCost > currentCost
    ) {
      continue;
    }

    const plan = evaluatePlan(
      line,
      "downgrade",
      [{
        model: option.model,
        requests: line.monthlyRequests,
      }]
    );

    if (plan.optimizedCost < bestPlan.optimizedCost) {
      bestPlan = plan;
    }
  }

  // Routing: a hypothetical 25% easy-request split.
  // The original model handles the remaining traffic.
  let routingAlternative: ReturnType<
    typeof evaluatePlan
  > | null = null;

  if (
    line.quality !== "Must stay frontier" &&
    SIMPLE_TASKS.includes(line.taskType) &&
    taskRank(currentModel) >=
      TIER_RANK[minimumTier]
  ) {
    const routedRequests = Math.floor(
      line.monthlyRequests * ROUTING_SHARE
    );

    if (routedRequests > 0) {
      for (const model of AI_MODELS) {
        if (
          taskRank(model) !== TIER_RANK.small ||
          model.id === currentModel.id ||
          model.name.includes("(Preview)")
        ) {
          continue;
        }

        const plan = evaluatePlan(
          line,
          "routing",
          [
            {
              model: currentModel,
              requests:
                line.monthlyRequests - routedRequests,
            },
            {
              model,
              requests: routedRequests,
            },
          ]
        );

        if (plan.baseCost > currentCost) {
          continue;
        }

        if (
          !routingAlternative ||
          plan.optimizedCost <
            routingAlternative.optimizedCost
        ) {
          routingAlternative = plan;
        }

        if (plan.optimizedCost < bestPlan.optimizedCost) {
          bestPlan = plan;
        }
      }
    }
  }

  const modelChangeSavings = Math.max(
    0,
    currentCost - bestPlan.baseCost
  );

  const optimizedMonthlyCost =
    bestPlan.optimizedCost;

  const monthlySavings = Math.max(
    0,
    currentCost - optimizedMonthlyCost
  );

  // Fictional Meterline discount from the assignment.
  const committedCapacitySavings =
    optimizedMonthlyCost * COMMITTED_DISCOUNT;

  const withCommitmentMonthlyCost =
    optimizedMonthlyCost - committedCapacitySavings;

  let reason =
    "Keep the current model and use eligible pricing discounts.";

  if (bestPlan.strategy === "downgrade") {
    reason =
      "A lower-cost model meets the provisional quality policy.";
  }

  if (bestPlan.strategy === "routing") {
    reason =
      "Route an assumed 25% of easy requests to a smaller model.";
  }

  return {
    workloadId: line.id,

    currentModel,

    recommendedModel: bestPlan.groups[0].model,

    routedModel: bestPlan.groups[1]?.model ?? null,

    strategy: bestPlan.strategy,

    reason,

    qualityWarning:
      taskRank(currentModel) <
      TIER_RANK[minimumTier]
        ? "Current model does not meet the estimated task quality or known output limit."
        : null,

    currentMonthlyCost: currentCost,

    optimizedMonthlyCost,

    monthlySavings,

    annualSavings: monthlySavings * 12,

    savingsPercentage:
      currentCost > 0
        ? monthlySavings / currentCost * 100
        : 0,

    savings: {
      downgrade:
        bestPlan.strategy === "downgrade"
          ? modelChangeSavings
          : 0,

      routing:
        bestPlan.strategy === "routing"
          ? modelChangeSavings
          : 0,

      caching: bestPlan.cachingSavings,

      batch: bestPlan.batchSavings,

      committedCapacity: committedCapacitySavings,
    },

    withCommitmentMonthlyCost,

    annualSavingsWithCommitment:
      (currentCost - withCommitmentMonthlyCost) * 12,

    topModels: modelOptions.slice(0, 3),

    routingAlternative,

    traffic: bestPlan.groups,
  };
}

export function optimizeAllWorkloads(
  workloads: WorkloadLine[]
) {
  const results = workloads.map(optimizeWorkload);

  const currentMonthlyCost = results.reduce(
    (sum, result) =>
      sum + result.currentMonthlyCost,
    0
  );

  const optimizedMonthlyCost = results.reduce(
    (sum, result) =>
      sum + result.optimizedMonthlyCost,
    0
  );

  const monthlySavings =
    currentMonthlyCost - optimizedMonthlyCost;

  const withCommitmentMonthlyCost = results.reduce(
    (sum, result) =>
      sum + result.withCommitmentMonthlyCost,
    0
  );

  return {
    results,
    currentMonthlyCost,
    optimizedMonthlyCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,

    savingsPercentage:
      currentMonthlyCost > 0
        ? monthlySavings / currentMonthlyCost * 100
        : 0,

    withCommitmentMonthlyCost,

    annualSavingsWithCommitment:
      (currentMonthlyCost - withCommitmentMonthlyCost) * 12,
  };
}


