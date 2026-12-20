"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type { WorkloadLine } from "@/data/workloads";

type Intent = "report" | "meterline" | "price_drop";

type SavedReport = {
  id: string;
  url: string;
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400";

export default function ReportActions({
  workloads,
  monthlySavings,
}: {
  workloads: WorkloadLine[];
  monthlySavings: number;
}) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [spendBand, setSpendBand] = useState("");
  const [intent, setIntent] = useState<Intent>("report");

  const [savedReport, setSavedReport] =
    useState<SavedReport | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  async function getOrCreateReport(): Promise<SavedReport> {
    if (savedReport) return savedReport;

    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ workloads }),
    });

    const data = await response.json();

    if (!response.ok || typeof data.reportId !== "string") {
      throw new Error(
        data.error ?? "Unable to save report."
      );
    }

    const report = {
      id: data.reportId,
      url: `${window.location.origin}/report/${data.reportId}`,
    };

    setSavedReport(report);

    return report;
  }

  async function createShareLink() {
    setBusy(true);
    setError("");
    setStatus("");

    try {
      await getOrCreateReport();
      setStatus("Report link created.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create report link."
      );
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    if (!savedReport) return;

    try {
      await navigator.clipboard.writeText(savedReport.url);
      setStatus("Report link copied!");
    } catch {
      setError("Please select and copy the link manually.");
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setBusy(true);
    setError("");
    setStatus("");

    try {
      const report = await getOrCreateReport();

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reportId: report.id,
          email,
          company,
          role,
          spendBand,
          intent,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ?? "Unable to save your details."
        );
      }

      setStatus(
        data.emailStatus === "accepted" ? "Report saved. Email accepted for delivery." : "Report saved. Email could not be sent; copy your report link below."
      );

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-8 space-y-6">

      {monthlySavings > 1000 && (
        <div className="rounded-2xl bg-emerald-900 p-6 text-white">

          <h2 className="text-2xl font-bold">
            Unlock more savings with Meterline
          </h2>

          <p className="mt-2 text-emerald-100">
            Your estimated savings exceed $1,000 per month.
            Request a conversation about committed capacity.
          </p>

          <button
            type="button"
            onClick={() => setIntent("meterline")}
            className="mt-4 rounded-xl bg-white px-5 py-3 font-semibold text-emerald-900"
          >
            Select consultation request
          </button>

          {intent === "meterline" && (
            <p className="mt-2 text-sm">
              Consultation selected. Complete the form below.
            </p>
          )}

          <p className="mt-3 text-xs text-emerald-200">
            Meterline is fictional. This is a demonstration
            of the consultation request workflow.
          </p>

        </div>
      )}

      {monthlySavings < 50 && (
        <div className="rounded-2xl border bg-white p-6">

          <h2 className="text-xl font-bold">
            Your workload is already fairly efficient
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Sign up to express interest in future model
            price-drop notifications.
          </p>

          <button
            type="button"
            onClick={() => setIntent("price_drop")}
            className="mt-4 rounded-xl border border-indigo-600 px-5 py-3 font-semibold text-indigo-700"
          >
            Tell me when prices drop
          </button>

          {intent === "price_drop" && (
            <p className="mt-2 text-sm text-indigo-700">
              Price-drop signup selected.
            </p>
          )}

        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <h2 className="text-2xl font-bold">
          Save your savings report
        </h2>

        <p className="mt-2 text-sm text-slate-600">
          Keep your analysis for future reference.
          Your personal information will not appear
          in the public report.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >

          <div className="grid gap-5 md:grid-cols-2">

            <label className="text-sm font-semibold">
              Email address

              <input
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className={fieldClass}
                placeholder="you@example.com"
              />
            </label>

            <label className="text-sm font-semibold">
              Company (optional)

              <input
                type="text"
                maxLength={120}
                autoComplete="organization"
                value={company}
                onChange={(event) =>
                  setCompany(event.target.value)
                }
                className={fieldClass}
                placeholder="Company name"
              />
            </label>

            <label className="text-sm font-semibold">
              Role (optional)

              <input
                type="text"
                maxLength={100}
                autoComplete="organization-title"
                value={role}
                onChange={(event) =>
                  setRole(event.target.value)
                }
                className={fieldClass}
                placeholder="Developer, Founder..."
              />
            </label>

            <label className="text-sm font-semibold">
              Monthly LLM spend (optional)

              <select
                value={spendBand}
                onChange={(event) =>
                  setSpendBand(event.target.value)
                }
                className={fieldClass}
              >
                <option value="">Select spend range</option>
                <option value="Under $100">Under $100</option>
                <option value="$100-$999">$100â€“$999</option>
                <option value="$1000-$9999">$1,000â€“$9,999</option>
                <option value="$10000+">$10,000+</option>
              </select>

            </label>

          </div>

          <label className="block text-sm font-semibold">
            Request type

            <select
              value={intent}
              onChange={(event) =>
                setIntent(event.target.value as Intent)
              }
              className={fieldClass}
            >
              <option value="report">Save report</option>

              {monthlySavings > 1000 && (
                <option value="meterline">
                  Request Meterline consultation
                </option>
              )}

              {monthlySavings < 50 && (
                <option value="price_drop">
                  Price-drop notifications
                </option>
              )}

            </select>
          </label>

          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {busy ? "Please wait..." : "Save my report"}
          </button>

        </form>

      </div>

      <div className="rounded-2xl border bg-white p-6">

        <h2 className="text-xl font-bold">
          Share your analysis
        </h2>

        <p className="mt-2 text-sm text-slate-600">
          Create a report link without sharing your
          email or company name.
        </p>

        <button
          type="button"
          disabled={busy}
          onClick={createShareLink}
          className="mt-4 rounded-xl border border-indigo-600 px-5 py-3 font-semibold text-indigo-700 disabled:opacity-50"
        >
          Create shareable link
        </button>

        {savedReport && (
          <div className="mt-4 space-y-3">

            <label
              htmlFor="report-link"
              className="block text-sm font-semibold"
            >
              Report link
            </label>

            <input
              id="report-link"
              type="text"
              value={savedReport.url}
              readOnly
              className={fieldClass}
            />

            <button
              type="button"
              onClick={copyLink}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Copy link
            </button>

          </div>
        )}

      </div>

      {status && (
        <p
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          {status}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {error}
        </p>
      )}

    </section>
  );
}

