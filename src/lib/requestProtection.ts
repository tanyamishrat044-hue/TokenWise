import "server-only";

import { createHmac } from "node:crypto";
import { isIP } from "node:net";

import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

type RouteType = "intake" | "lead" | "share";

export class RequestError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

function getClientKey(request: Request): string {
  const forwardedIp = request.headers
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    .trim();

  const address =
    process.env.VERCEL === "1"
      ? forwardedIp && isIP(forwardedIp)
        ? forwardedIp
        : "unknown"
      : "local-development";

  const secret = process.env.SUPABASE_SECRET_KEY;

  if (!secret) {
    throw new Error("Rate limit configuration missing.");
  }

  return createHmac("sha256", secret)
    .update(`tokenwise-rate-v1:${address}`)
    .digest("hex");
}

export async function consumeRateLimit(
  request: Request,
  route: RouteType,
  limit: number,
  windowSeconds: number
): Promise<boolean> {
  const supabase = getSupabaseAdmin();

  const { data, error, status } = await supabase.rpc(
    "consume_rate_limit",
    {
      p_route: route,
      p_client_key: getClientKey(request),
      p_limit: limit,
      p_window_seconds: windowSeconds,
    }
  );

  if (error) {
    console.error("Rate limit RPC failed:", status, error.code);
    throw new Error("Rate limit service unavailable.");
  }

  return data === true;
}

export async function reserveIntakeBudget(): Promise<boolean> {
  const supabase = getSupabaseAdmin();

  const { data, error, status } = await supabase.rpc(
    "reserve_intake_budget",
    {
      p_reserve_micros: 500000,
    }
  );

  if (error) {
    console.error("Budget RPC failed:", status, error.code);
    throw new Error("Budget service unavailable.");
  }

  return data === true;
}

export async function readLimitedJson(
  request: Request,
  maxBytes: number
): Promise<unknown> {
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .includes("application/json")
  ) {
    throw new RequestError(415, "JSON input required.");
  }

  const reader = request.body?.getReader();

  if (!reader) {
    throw new RequestError(400, "Request body is missing.");
  }

  const buffer = new Uint8Array(maxBytes);
  let size = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      if (size + value.length > maxBytes) {
        await reader.cancel();

        throw new RequestError(
          413,
          "Request is too large."
        );
      }

      buffer.set(value, size);
      size += value.length;
    }
  } finally {
    reader.releaseLock();
  }

  try {
    const text = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(buffer.subarray(0, size));

    return JSON.parse(text);
  } catch {
    throw new RequestError(400, "Invalid JSON input.");
  }
}


