import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { optimizeAllWorkloads } from "@/lib/costEngine";
import { parseIntakeOutput } from "@/lib/intakeSchema";

import {
  consumeRateLimit,
  readLimitedJson,
  RequestError,
} from "@/lib/requestProtection";

import type { WorkloadLine } from "@/data/workloads";

export async function POST(request: Request) {
  try {
    const allowed = await consumeRateLimit(
      request,
      "share",
      10,
      3600
    );

    if (!allowed) {
      return NextResponse.json(
        { error: "Report creation limit reached." },
        { status: 429 }
      );
    }

    const body = await readLimitedJson(request, 64000);

    if (
      !body ||
      typeof body !== "object" ||
      !("workloads" in body) ||
      !Array.isArray(body.workloads) ||
      body.workloads.length < 1 ||
      body.workloads.length > 20
    ) {
      throw new RequestError(400, "Invalid workloads.");
    }

    let workloads: WorkloadLine[];

    try {
      workloads = body.workloads.map((line: unknown) => {
        if (
          !line ||
          typeof line !== "object" ||
          Array.isArray(line)
        ) {
          throw new Error("Invalid workload.");
        }

        const [validated] = parseIntakeOutput({
          lines: [
            {
              ...line,
              inferredFields: [],
            },
          ],
        });

        return {
          id: randomUUID(),
          provider: validated.provider,
          modelId: validated.modelId,
          monthlyRequests: validated.monthlyRequests,
          inputTokens: validated.inputTokens,
          outputTokens: validated.outputTokens,
          taskType: validated.taskType,
          quality: validated.quality,
          prefixPercent: validated.prefixPercent,
          batchPercent: validated.batchPercent,
        };
      });
    } catch {
      throw new RequestError(
        400,
        "Report contains invalid workload values."
      );
    }

    const report = optimizeAllWorkloads(workloads);

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("reports")
      .insert({
        workloads,
        report,
      })
      .select("id")
      .single();

    if (error || !data) {
      throw new Error("Report storage failed.");
    }

    return NextResponse.json(
      {
        reportId: data.id,
        reportPath: `/report/${data.id}`,
      },
      { status: 201 }
    );

  } catch (error) {
    if (error instanceof RequestError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    return NextResponse.json(
      { error: "Unable to save the report." },
      { status: 503 }
    );
  }
}
