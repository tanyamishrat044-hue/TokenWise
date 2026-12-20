import "server-only";

import { createHmac } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export type EmailStatus =
  | "accepted"
  | "limited"
  | "failed"
  | "not_configured";

export async function sendReportEmail(
  email: string,
  reportId: string
): Promise<EmailStatus> {
  const apiKey = process.env.BREVO_API_KEY;
  const sender = process.env.BREVO_SENDER_EMAIL;
  const baseUrl = process.env.APP_BASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;

  if (!apiKey || !sender || !baseUrl || !secret) {
    return "not_configured";
  }

  try {
    const base = new URL(baseUrl);

    if (
      base.protocol !== "https:" &&
      !(base.protocol === "http:" &&
        base.hostname === "localhost")
    ) {
      return "not_configured";
    }

    const supabase = getSupabaseAdmin();

    const recipientKey = createHmac("sha256", secret)
      .update(`tokenwise-email-v1:${email}`)
      .digest("hex");

    const limit = await supabase.rpc(
      "consume_rate_limit",
      {
        p_route: "lead",
        p_client_key: recipientKey,
        p_limit: 2,
        p_window_seconds: 3600,
      }
    );

    if (limit.error) {
      return "failed";
    }

    if (limit.data !== true) {
      return "limited";
    }

    const globalKey = createHmac("sha256", secret)
      .update("tokenwise-email-global-v1")
      .digest("hex");

    const globalLimit = await supabase.rpc(
      "consume_rate_limit",
      {
        p_route: "lead",
        p_client_key: globalKey,
        p_limit: 100,
        p_window_seconds: 86400,
      }
    );

    if (globalLimit.error) {
      return "failed";
    }

    if (globalLimit.data !== true) {
      return "limited";
    }

    const reportUrl = new URL(
      `/report/${reportId}`,
      base
    ).toString();

    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: "TokenWise",
            email: sender,
          },
          to: [{ email }],
          subject: "Your TokenWise Savings Report",
          textContent: [
            "Your AI cost savings report is ready!",
            "",
            "View your personalized TokenWise report:",
            reportUrl,
            "",
            "Your report contains estimated AI API costs,",
            "recommended models and potential savings.",
            "",
            "Thank you for using TokenWise.",
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      const details = await response.json().catch(() => null);

      console.error(
        "Brevo email failed:",
        response.status,
        details?.code ?? ""
      );

      return "failed";
    }

    const result = await response.json();

    if (!result.messageId) {
      return "failed";
    }

    return "accepted";

  } catch {
    return "failed";
  }
}