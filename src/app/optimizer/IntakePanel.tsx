"use client";

import { useState } from "react";

import { getModelById } from "@/data/models";

import {
  INFERRED_FIELDS,
  parseIntakeOutput,
} from "@/lib/intakeSchema";

import type {
  ExtractedWorkload,
  InferredField,
} from "@/lib/intakeSchema";

import type { WorkloadLine } from "@/data/workloads";

const fieldLabels: Record<InferredField, string> = {
  provider: "Provider",
  modelId: "Model",
  monthlyRequests: "Monthly requests",
  inputTokens: "Input tokens",
  outputTokens: "Output tokens",
  taskType: "Task",
  quality: "Quality",
  prefixPercent: "Repeated prompt",
  batchPercent: "Batch eligible",
};

export default function IntakePanel({
  onApply,
}: {
  onApply: (lines: WorkloadLine[]) => void;
}) {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [extracted, setExtracted] =
    useState<ExtractedWorkload[] | null>(null);

  const [applied, setApplied] = useState(false);

  async function generateWorkloads() {
    const text = description.trim();

    if (text.length < 15) {
      setError("Please enter a more detailed description.");
      return;
    }

    setLoading(true);
    setError("");
    setExtracted(null);
    setApplied(false);

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ?? "Unable to extract your workload."
        );
      }

      setExtracted(parseIntakeOutput(data));
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "AI intake failed. Please use the manual form."
      );
    } finally {
      setLoading(false);
    }
  }

  function applyWorkloads() {
    if (!extracted) return;

    const lines: WorkloadLine[] = extracted.map((line) => ({
      id: crypto.randomUUID(),
      provider: line.provider,
      modelId: line.modelId,
      monthlyRequests: line.monthlyRequests,
      inputTokens: line.inputTokens,
      outputTokens: line.outputTokens,
      taskType: line.taskType,
      quality: line.quality,
      prefixPercent: line.prefixPercent,
      batchPercent: line.batchPercent,
    }));

    onApply(lines);
    setApplied(true);
  }

  return (
    <section className="mt-8 rounded-2xl border border-indigo-200 bg-indigo-50 p-6">

      <h2 className="text-xl font-bold text-indigo-950">
        Describe your AI workload
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Tell us how your team uses AI APIs.
        Gemini will help fill in your workload details.
      </p>

      <label
        htmlFor="workload-description"
        className="mt-5 block text-sm font-semibold"
      >
        Workload description
      </label>

      <textarea
        id="workload-description"
        value={description}
        disabled={loading}
        maxLength={2000}
        onChange={(event) => {
          setDescription(event.target.value);
          setExtracted(null);
          setApplied(false);
          setError("");
        }}
        placeholder="We use OpenAI for 40,000 customer support chats each month, with 1,500 input tokens and 300 output tokens per request..."
        className="mt-2 min-h-36 w-full resize-y rounded-xl border border-slate-300 bg-white p-4 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-600">

        <span>
          Do not include API keys, personal information
          or confidential customer data. Your description
          is sent to Gemini for extraction.
        </span>

        <span>{description.length}/2000</span>

      </div>

      <button
        type="button"
        disabled={loading || description.trim().length < 15}
        onClick={generateWorkloads}
        className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? "Analyzing workload..." : "Generate workload with AI"}
      </button>

      <p
        role="status"
        className="mt-2 text-sm text-indigo-700"
      >
        {loading && "Extracting and validating your workload details."}
      </p>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
          {" "}You can still use the manual form below.
        </div>
      )}

      {extracted && (
        <div className="mt-6 space-y-4">

          <h3 className="font-bold text-slate-900">
            Review extracted workloads
          </h3>

          <p className="text-sm text-slate-600">
            Fields marked Inferred are AI estimates.
            Confirm and edit them before calculating costs.
          </p>

          {extracted.map((line, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >

              <h4 className="mb-4 font-semibold">
                AI workload {index + 1}
              </h4>

              <dl className="grid gap-4 md:grid-cols-2">

                {INFERRED_FIELDS.map((field) => (
                  <div key={field}>

                    <dt className="text-sm text-slate-600">
                      {fieldLabels[field]}
                    </dt>

                    <dd className="mt-1 flex flex-wrap items-center gap-2 font-medium">

                      {field === "modelId"
                        ? getModelById(line.modelId)?.name ??
                          line.modelId
                        : String(line[field])}

                      {(field === "prefixPercent" ||
                        field === "batchPercent") && "%"}

                      {line.inferredFields.includes(field) && (
                        <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">
                          Inferred
                        </span>
                      )}

                    </dd>

                  </div>
                ))}

              </dl>

            </div>
          ))}

          <button
            type="button"
            disabled={applied}
            onClick={applyWorkloads}
            className="rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            {applied
              ? "Applied to form"
              : "Apply workloads to form"}
          </button>

          {!applied && (
            <p className="text-xs text-slate-600">
              Applying these workloads replaces the current
              manual form entries.
            </p>
          )}

          {applied && (
            <p
              role="status"
              className="text-sm font-medium text-emerald-800"
            >
              Workloads applied. Review and edit the form
              below, then click Calculate Savings.
            </p>
          )}

        </div>
      )}

    </section>
  );
}
