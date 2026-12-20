import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPublicReport } from "@/lib/reportStore";
import { getModelById } from "@/data/models";
import ResultsPanel from "@/app/optimizer/ResultsPanel";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function ReportContent({
  params,
}: PageProps) {
  const { id } = await params;

  const saved = await getPublicReport(id);

  if (!saved) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">

      <p className="text-sm font-semibold text-indigo-600">
        TOKENWISE SHARED REPORT
      </p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        AI cost savings analysis
      </h1>

      <p className="mt-3 text-slate-600">
        A saved analysis of AI workloads, model pricing
        and estimated optimization opportunities.
      </p>

      <p className="mt-2 text-sm text-slate-500">
        Generated on{" "}
        {new Intl.DateTimeFormat("en-US", {
          dateStyle: "medium",
          timeZone: "UTC",
        }).format(new Date(saved.created_at))}
      </p>

      <ResultsPanel report={saved.report} />

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

        <h2 className="text-2xl font-bold">
          Workload details
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          {saved.workloads.map((line, index) => (

            <div
              key={line.id}
              className="rounded-xl border border-slate-200 p-5"
            >

              <h3 className="font-bold">
                Workload {index + 1}
              </h3>

              <dl className="mt-3 space-y-2 text-sm">

                <div>
                  <dt className="text-slate-500">
                    Provider and model
                  </dt>
                  <dd className="font-semibold">
                    {line.provider} —{" "}
                    {getModelById(line.modelId)?.name ??
                      line.modelId}
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-500">
                    Requests per month
                  </dt>
                  <dd className="font-semibold">
                    {line.monthlyRequests.toLocaleString("en-US")}
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-500">
                    Input / output tokens
                  </dt>
                  <dd className="font-semibold">
                    {line.inputTokens.toLocaleString("en-US")} /{" "}
                    {line.outputTokens.toLocaleString("en-US")}
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-500">
                    Task type
                  </dt>
                  <dd>{line.taskType}</dd>
                </div>

                <div>
                  <dt className="text-slate-500">
                    Quality requirement
                  </dt>
                  <dd>{line.quality}</dd>
                </div>

                <div>
                  <dt className="text-slate-500">
                    Repeated prompt
                  </dt>
                  <dd>{line.prefixPercent}%</dd>
                </div>

                <div>
                  <dt className="text-slate-500">
                    Batch eligible
                  </dt>
                  <dd>{line.batchPercent}%</dd>
                </div>

              </dl>

            </div>

          ))}

        </div>

      </section>

      <div className="mt-8 rounded-2xl bg-indigo-900 p-8 text-white">

        <h2 className="text-2xl font-bold">
          How much could your team save?
        </h2>

        <p className="mt-3 text-indigo-100">
          Create your own free AI cost analysis with
          TokenWise.
        </p>

        <Link
          href="/optimizer"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-indigo-900"
        >
          Optimize my AI costs
        </Link>

      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Shared reports do not contain the submitter&apos;s
        email address or company information.
      </p>

    </section>
  );
}

export default function PublicReportPage({
  params,
}: PageProps) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-bold text-indigo-700"
          >
            TokenWise
          </Link>

          <Link
            href="/optimizer"
            className="text-sm font-medium text-indigo-700"
          >
            Create your own report
          </Link>

        </div>
      </header>

      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-6 py-12">
            <p role="status" className="text-slate-600">
              Loading your savings report...
            </p>
          </div>
        }
      >
        <ReportContent params={params} />
      </Suspense>

    </main>
  );
}
