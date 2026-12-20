import { ImageResponse } from "next/og";
import { getPublicReport } from "@/lib/reportStore";

export const alt = "TokenWise AI cost savings report";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

function money(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const saved = await getPublicReport(id);

  if (!saved) {
    return new Response("Report not found", {
      status: 404,
    });
  }

  const report = saved.report;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 60,
          backgroundColor: "#0F172A",
          color: "#FFFFFF",
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 36,
            fontWeight: 700,
            color: "#A5B4FC",
          }}
        >
          TokenWise
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >

          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#CBD5E1",
            }}
          >
            Potential annual AI savings
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 94,
              fontWeight: 800,
              color: "#6EE7B7",
            }}
          >
            {money(report.annualSavings)}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 30,
              marginTop: 20,
              color: "#F8FAFC",
            }}
          >
            {money(report.currentMonthlyCost)} →{" "}
            {money(report.optimizedMonthlyCost)} per month
          </div>

        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #334155",
            paddingTop: 26,
          }}
        >

          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#CBD5E1",
            }}
          >
            {saved.workloads.length} analyzed workload(s)
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#CBD5E1",
            }}
          >
            Estimated savings · Not guaranteed
          </div>

        </div>

      </div>
    ),
    size
  );
}