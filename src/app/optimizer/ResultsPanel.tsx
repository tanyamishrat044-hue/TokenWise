
import type { optimizeAllWorkloads } from "@/lib/costEngine";

type Report = ReturnType<typeof optimizeAllWorkloads>;

const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

const LEVERS = [
  { key: "downgrade", label: "Model change" },
  { key: "caching", label: "Prompt caching" },
  { key: "batch", label: "Batch processing" },
  { key: "routing", label: "Smart routing" },
] as const;

const TRADE_OFFS = {
  frontier: "Higher capability category; evaluate task quality.",
  mid: "Balances cost and capability; test on representative tasks.",
  small: "Lower-cost category; suitable for simpler tasks after testing.",
};

export default function ResultsPanel({
  report,
}: {
  report: Report;
}) {
  const metrics = [
    {
      label: "Current monthly spend",
      value: report.currentMonthlyCost,
      color: "text-slate-900",
    },
    {
      label: "Optimized monthly spend",
      value: report.optimizedMonthlyCost,
      color: "text-indigo-700",
    },
    {
      label: "Potential annual savings",
      value: report.annualSavings,
      color: "text-emerald-700",
    },
  ];

  const breakdown = LEVERS.map((lever) => ({
    ...lever,
    amount: report.results.reduce(
      (sum, result) =>
        sum + result.savings[lever.key],
      0
    ),
  }));

  return (
    <section
      id="results"
      className="mt-12 space-y-8"
      aria-label="Optimization results"
    >
      <div className="rounded-3xl bg-slate-900 p-8 text-white">
        <p className="text-sm font-medium text-indigo-200">
          YOUR OPTIMIZATION REPORT
        </p>

        <h2 className="mt-3 text-3xl font-bold">
          Potential savings of{" "}
          {report.savingsPercentage.toFixed(1)}%
        </h2>

        <p className="mt-3 text-slate-300">
          Estimated savings based on your workload,
          published token prices and optimization assumptions.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <p className="text-sm text-slate-600">
              {metric.label}
            </p>

            <p className={`mt-3 text-3xl font-bold ${metric.color}`}>
              {money(metric.value)}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border bg-white p-6">
        <h3 className="text-xl font-bold">
          Monthly savings breakdown
        </h3>

        <p className="mt-2 text-emerald-700 text-2xl font-bold">
          {money(report.monthlySavings)}
        </p>

        <div className="mt-6 space-y-5">
          {breakdown.map((lever) => (
            <div key={lever.key}>
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span>{lever.label}</span>
                <span className="font-semibold">
                  {money(lever.amount)}
                </span>
              </div>

              <div
                className="h-3 overflow-hidden rounded-full bg-slate-100"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-indigo-600"
                  style={{
                    width: `${
                      report.monthlySavings > 0
                        ? Math.min(
                            100,
                            lever.amount /
                              report.monthlySavings * 100
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-slate-500">
          Model switching and routing are alternative
          strategies. Caching and batch savings are
          calculated on separate traffic portions.
        </p>
      </div>

      {report.results.map((result, index) => (
        <div
          key={result.workloadId}
          className="rounded-2xl border bg-white p-6"
        >
          <h3 className="text-xl font-bold">
            Workload {index + 1}
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-sm text-slate-600">
                Current model
              </p>

              <p className="mt-2 font-bold">
                {result.currentModel.name}
              </p>

              <p className="mt-1 text-sm">
                {money(result.currentMonthlyCost)}/month
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4">
              <p className="text-sm text-indigo-700">
                Suggested configuration
              </p>

              {result.traffic.map((group) => (
                <p
                  key={group.model.id}
                  className="mt-2 font-bold"
                >
                  {group.model.name}
                  {" — "}
                  {group.requests.toLocaleString()} requests
                </p>
              ))}

              <p className="mt-2 text-sm">
                {money(result.optimizedMonthlyCost)}/month
              </p>
            </div>
          </div>

          <p className="mt-4 font-semibold text-emerald-700">
            Monthly savings: {money(result.monthlySavings)}
          </p>

          <p className="mt-2 text-sm text-slate-600">
            {result.reason}
          </p>

          {result.qualityWarning && (
            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              {result.qualityWarning}
            </p>
          )}

          <h4 className="mt-8 mb-4 font-bold">
            Top model alternatives
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th scope="col" className="p-3">Model</th>
                  <th scope="col" className="p-3">Tier</th>
                  <th scope="col" className="p-3">Monthly estimate</th>
                  <th scope="col" className="p-3">Trade-off</th>
                </tr>
              </thead>

              <tbody>
                {result.topModels.map((option) => (
                  <tr key={option.model.id} className="border-b">
                    <td className="p-3">
                      <p className="font-medium">
                        {option.model.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {option.model.provider}
                      </p>

                      <a
                        href={option.model.source}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-indigo-700 underline"
                      >
                        Pricing source
                      </a>
                    </td>

                    <td className="p-3 capitalize">
                      {option.model.tier}
                    </td>

                    <td className="p-3 font-semibold">
                      {money(option.cost.optimizedCost)}
                    </td>

                    <td className="p-3 text-slate-600">
                      {TRADE_OFFS[option.model.tier]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {result.routingAlternative && (
            <p className="mt-4 text-sm text-slate-600">
              Alternative routing scenario:{" "}
              {money(result.routingAlternative.optimizedCost)}
              /month. This assumes 25% easy requests
              and requires quality testing.
            </p>
          )}
        </div>
      ))}

      {report.monthlySavings > 1000 && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h3 className="text-xl font-bold text-emerald-900">
            Additional savings with Meterline
          </h3>

          <p className="mt-2 text-emerald-800">
            Your workload has significant estimated savings
            potential. Explore committed capacity pricing.
          </p>
        </div>
      )}

      {report.monthlySavings < 50 && (
        <div className="rounded-xl border bg-slate-100 p-5">
          <h3 className="font-bold">
            Limited additional savings
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Based on the current inputs, switching models
            or pricing strategies has limited estimated
            benefit. Avoid unnecessary migrations.
          </p>
        </div>
      )}

      <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
        <h3 className="text-xl font-bold text-indigo-900">
          Optional committed-capacity scenario
        </h3>

        <p className="mt-2 text-sm text-indigo-800">
          Hypothetical 20% Meterline discount on optimized
          spend, as assumed in the assignment.
        </p>

        <p className="mt-4 text-3xl font-bold text-indigo-900">
          {money(report.withCommitmentMonthlyCost)}/month
        </p>

        <p className="mt-2 text-sm text-indigo-800">
          Potential annual savings including commitment:{" "}
          {money(report.annualSavingsWithCommitment)}
        </p>
      </div>

      <div className="rounded-xl border bg-white p-5 text-sm text-slate-600">
        <h4 className="font-semibold text-slate-900">
          Estimate assumptions
        </h4>

        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Assumed cache-hit rate: 70% of eligible traffic.</li>
          <li>Routing assumes 25% of requests are easy.</li>
          <li>Quality tiers are provisional, not benchmark guarantees.</li>
          <li>Model context and output limits require verification.</li>
          <li>Actual bills depend on usage and cache eligibility.</li>
          <li>Taxes and external tool charges are excluded.</li>
        </ul>
      </div>
    </section>
  );
}
