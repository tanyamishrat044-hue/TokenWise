import { NextResponse } from "next/server";

import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { sendReportEmail } from "@/lib/emailService";

import {
  consumeRateLimit,
  readLimitedJson,
  RequestError,
} from "@/lib/requestProtection";

function optionalText(
  value: unknown,
  maxLength: number
): string | null {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return null;
  }

  if (
    typeof value !== "string" ||
    value.trim().length > maxLength
  ) {
    throw new RequestError(
      400,
      "Invalid optional field."
    );
  }

  return value.trim() || null;
}

export async function POST(request: Request) {
  try {
    const allowed = await consumeRateLimit(
      request,
      "lead",
      5,
      3600
    );

    if (!allowed) {
      return NextResponse.json(
        {
          error: "Too many submissions. Try again later.",
        },
        { status: 429 }
      );
    }

    const input = await readLimitedJson(request, 8000);

    if (
      !input ||
      typeof input !== "object" ||
      Array.isArray(input)
    ) {
      throw new RequestError(400, "Invalid lead data.");
    }

    const body = input as Record<string, unknown>;

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    if (
      email.length > 254 ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
    ) {
      throw new RequestError(
        400,
        "Enter a valid email address."
      );
    }

    const reportId = body.reportId;

    if (
      typeof reportId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        reportId
      )
    ) {
      throw new RequestError(400, "Invalid report ID.");
    }

    const intent = body.intent ?? "report";

    if (
      intent !== "report" &&
      intent !== "meterline" &&
      intent !== "price_drop"
    ) {
      throw new RequestError(
        400,
        "Invalid request type."
      );
    }

    const supabase = getSupabaseAdmin();

    const { error } = await supabase
      .from("leads")
      .insert({
        report_id: reportId,
        email,
        company: optionalText(body.company, 120),
        role: optionalText(body.role, 100),
        spend_band: optionalText(body.spendBand, 50),
        intent,
      });

    if (error?.code === "23503") {
      throw new RequestError(404, "Report not found.");
    }

    if (error) {
      throw new Error("Lead storage failed.");
    }

    const emailStatus = await sendReportEmail(
      email,
      reportId
    );

    return NextResponse.json(
      {
        saved: true,
        reportId,
        emailStatus,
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
      { error: "Unable to save your details." },
      { status: 503 }
    );
  }
}