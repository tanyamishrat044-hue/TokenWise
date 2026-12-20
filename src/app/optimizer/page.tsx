"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import {
  AI_MODELS,
  PROVIDERS,
  getModelsByProvider,
  getModelById,
} from "@/data/models";

import {
  TASK_TYPES,
  QUALITY_REQUIREMENTS,
  WORKLOAD_STORAGE_KEY,
  createWorkload,
} from "@/data/workloads";

import type {
  WorkloadLine,
  TaskType,
  QualityRequirement,
} from "@/data/workloads";

import { optimizeAllWorkloads } from "@/lib/costEngine";
import ResultsPanel from "./ResultsPanel";
import IntakePanel from "./IntakePanel";
import ReportActions from "./ReportActions";

const defaultSnapshot = JSON.stringify([
  createWorkload("workload-1"),
]);

let memorySnapshot = defaultSnapshot;
let memoryOnly = false;

const storageEvent = "tokenwise-workload-change";

function subscribe(callback: () => void) {
  window.addEventListener(storageEvent, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(storageEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  if (memoryOnly) return memorySnapshot;

  try {
    return (
      localStorage.getItem(WORKLOAD_STORAGE_KEY) ??
      memorySnapshot
    );
  } catch {
    return memorySnapshot;
  }
}

function getServerSnapshot() {
  return defaultSnapshot;
}

function saveWorkloads(workloads: WorkloadLine[]) {
  memorySnapshot = JSON.stringify(workloads);

  try {
    localStorage.setItem(
      WORKLOAD_STORAGE_KEY,
      memorySnapshot
    );

    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }

  window.dispatchEvent(new Event(storageEvent));
}

function isWorkload(value: unknown): value is WorkloadLine {
  if (!value || typeof value !== "object") return false;

  const line = value as WorkloadLine;

  return (
    typeof line.id === "string" &&
    typeof line.provider === "string" &&
    typeof line.modelId === "string" &&
    getModelById(line.modelId)?.provider === line.provider &&
    TASK_TYPES.includes(line.taskType) &&
    QUALITY_REQUIREMENTS.includes(line.quality) &&
    [
      line.monthlyRequests,
      line.inputTokens,
      line.outputTokens,
      line.prefixPercent,
      line.batchPercent,
    ].every((number) => Number.isFinite(number))
  );
}

function parseWorkloads(snapshot: string): WorkloadLine[] {
  try {
    const data: unknown = JSON.parse(snapshot);

    if (
      Array.isArray(data) &&
      data.length > 0 &&
      data.length <= 20 &&
      data.every(isWorkload)
    ) {
      return data;
    }
  } catch {
    // Recover safely from invalid saved data.
  }

  return [createWorkload("workload-1")];
}

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

const labelClass =
  "block text-sm font-semibold text-slate-700";

export default function OptimizerPage() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const workloads = useMemo(
    () => parseWorkloads(snapshot),
    [snapshot]
  );

  const [message, setMessage] = useState("");

  const [reportState, setReportState] = useState<{
    snapshot: string;
    report: ReturnType<typeof optimizeAllWorkloads>;
  } | null>(null);

  function updateWorkload(
    id: string,
    updates: Partial<WorkloadLine>
  ) {
    saveWorkloads(
      workloads.map((line) =>
        line.id === id
          ? { ...line, ...updates }
          : line
      )
    );

    setMessage("");
    setReportState(null);
  }

  function addWorkload() {
    if (workloads.length >= 20) return;

    saveWorkloads([
      ...workloads,
      createWorkload(crypto.randomUUID()),
    ]);

    setMessage("");
    setReportState(null);
  }

  function removeWorkload(id: string) {
    if (workloads.length === 1) return;

    saveWorkloads(
      workloads.filter((line) => line.id !== id)
    );

    setMessage("");
    setReportState(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const report = optimizeAllWorkloads(workloads);

      setReportState({
        snapshot,
        report,
      });

      setMessage("");
    } catch (error) {
      setReportState(null);

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to calculate workload costs."
      );
    }
  }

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
            href="/"
            className="text-sm text-slate-600 hover:text-indigo-700"
          >
            Back to home
          </Link>

        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">

        <p className="mb-3 text-sm font-semibold text-indigo-600">
          LLM COST OPTIMIZER
        </p>

        <h1 className="text-4xl font-bold tracking-tight">
          Understand your AI expenses.
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600">
          Describe your current AI workload to discover
          opportunities for reducing API costs.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-indigo-800">
            {PROVIDERS.length} providers
          </span>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-indigo-800">
            {AI_MODELS.length} models
          </span>

        </div>

        <IntakePanel
          onApply={(lines) => {
            saveWorkloads(lines);
            setReportState(null);
            setMessage("");
          }}
        />

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >

          {workloads.map((line, index) => (

            <section
              key={line.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >

              <div className="mb-6 flex items-center justify-between">

                <h2 className="text-xl font-bold">
                  Workload {index + 1}
                </h2>

                <button
                  type="button"
                  disabled={workloads.length === 1}
                  onClick={() => removeWorkload(line.id)}
                  className="text-sm font-medium text-red-600 disabled:opacity-30"
                >
                  Remove
                </button>

              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <label className={labelClass}>
                  AI Provider

                  <select
                    className={inputClass}
                    value={line.provider}
                    onChange={(event) => {
                      const provider = event.target.value;
                      const models =
                        getModelsByProvider(provider);

                      if (models.length === 0) return;

                      updateWorkload(line.id, {
                        provider,
                        modelId: models[0].id,
                      });
                    }}
                  >
                    {PROVIDERS.map((provider) => (
                      <option
                        key={provider}
                        value={provider}
                      >
                        {provider}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={labelClass}>
                  Current Model

                  <select
                    className={inputClass}
                    value={line.modelId}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        modelId: event.target.value,
                      })
                    }
                  >
                    {getModelsByProvider(line.provider).map(
                      (model) => (
                        <option
                          key={model.id}
                          value={model.id}
                        >
                          {model.name}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <label className={labelClass}>
                  Requests per Month

                  <input
                    type="number"
                    min="1"
                    max="1000000000"
                    required
                    className={inputClass}
                    value={line.monthlyRequests || ""}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        monthlyRequests: Number(
                          event.target.value
                        ),
                      })
                    }
                  />

                </label>

                <label className={labelClass}>
                  Average Input Tokens

                  <input
                    type="number"
                    min="1"
                    max="100000"
                    required
                    className={inputClass}
                    value={line.inputTokens || ""}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        inputTokens: Number(
                          event.target.value
                        ),
                      })
                    }
                  />

                </label>

                <label className={labelClass}>
                  Average Output Tokens

                  <input
                    type="number"
                    min="0"
                    max="100000"
                    required
                    className={inputClass}
                    value={line.outputTokens}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        outputTokens: Number(
                          event.target.value
                        ),
                      })
                    }
                  />

                </label>

                <label className={labelClass}>
                  Task Type

                  <select
                    className={inputClass}
                    value={line.taskType}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        taskType:
                          event.target.value as TaskType,
                      })
                    }
                  >
                    {TASK_TYPES.map((task) => (
                      <option key={task} value={task}>
                        {task}
                      </option>
                    ))}
                  </select>

                </label>

                <label className={labelClass}>
                  Quality Requirement

                  <select
                    className={inputClass}
                    value={line.quality}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        quality:
                          event.target.value as QualityRequirement,
                      })
                    }
                  >
                    {QUALITY_REQUIREMENTS.map((quality) => (
                      <option
                        key={quality}
                        value={quality}
                      >
                        {quality}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={labelClass}>
                  Repeated Prompt: {line.prefixPercent}%

                  <input
                    type="range"
                    min="0"
                    max="100"
                    className="mt-4 w-full accent-indigo-600"
                    value={line.prefixPercent}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        prefixPercent: Number(
                          event.target.value
                        ),
                      })
                    }
                  />

                  <span className="mt-2 block text-xs font-normal text-slate-500">
                    Percentage of input tokens shared across
                    multiple requests.
                  </span>

                </label>

                <label className={labelClass}>
                  Batch-Eligible Requests: {line.batchPercent}%

                  <input
                    type="range"
                    min="0"
                    max="100"
                    className="mt-4 w-full accent-indigo-600"
                    value={line.batchPercent}
                    onChange={(event) =>
                      updateWorkload(line.id, {
                        batchPercent: Number(
                          event.target.value
                        ),
                      })
                    }
                  />

                  <span className="mt-2 block text-xs font-normal text-slate-500">
                    Requests that can wait up to 24 hours.
                  </span>

                </label>

              </div>

            </section>

          ))}

          <div className="flex flex-wrap items-center justify-between gap-4">

            <button
              type="button"
              onClick={addWorkload}
              disabled={workloads.length >= 20}
              className="rounded-xl border border-indigo-600 px-5 py-3 font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-40"
            >
              + Add Workload
            </button>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Calculate Savings
            </button>

          </div>

          {message && (

            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {message}
            </p>

          )}

        </form>

        {reportState?.snapshot === snapshot && (

          <>
            <ResultsPanel report={reportState.report} />

            <ReportActions
              workloads={workloads}
              monthlySavings={
                reportState.report.monthlySavings
              }
            />
          </>

        )}

      </section>
    </main>
  );
}