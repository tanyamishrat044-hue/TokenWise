import { NextResponse } from "next/server";

import {
  INTAKE_JSON_SCHEMA,
  parseIntakeOutput,
} from "@/lib/intakeSchema";

import {
  INTAKE_SYSTEM_PROMPT,
} from "@/lib/intakePrompt";

import {
  consumeRateLimit,
  reserveIntakeBudget,
  readLimitedJson,
  RequestError,
} from "@/lib/requestProtection";

const GEMINI_MODEL = "gemini-3.5-flash-lite";

const MAX_DESCRIPTION_LENGTH = 2000;

export async function POST(request: Request) {
  let stage = "configuration";
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("Gemini configuration missing.");
      return NextResponse.json(
        {
          error:
            "AI intake is unavailable. Please use the manual form.",
        },
        { status: 503 }
      );
    }

    stage = "rate-limit";
    const allowed = await consumeRateLimit(
      request,
      "intake",
      3,
      600
    );

    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Too many AI requests. Try again later or use the manual form.",
        },
        { status: 429 }
      );
    }

    const body = await readLimitedJson(request, 16000);

    if (
      !body ||
      typeof body !== "object" ||
      !("description" in body) ||
      typeof body.description !== "string"
    ) {
      throw new RequestError(
        400,
        "A workload description is required."
      );
    }

    const description = body.description.trim();

    if (
      description.length < 15 ||
      description.length > MAX_DESCRIPTION_LENGTH
    ) {
      throw new RequestError(
        400,
        "Enter a description between 15 and 2000 characters."
      );
    }

    stage = "budget";
    const budgetAvailable = await reserveIntakeBudget();

    if (!budgetAvailable) {
      return NextResponse.json(
        {
          error:
            "Daily AI usage limit reached. The manual optimizer is still available.",
        },
        { status: 429 }
      );
    }

    stage = "gemini-request";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: INTAKE_SYSTEM_PROMPT,
              },
            ],
          },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: JSON.stringify({ description }),
                },
              ],
            },
          ],
          generationConfig: {
            candidateCount: 1,
            temperature: 0.1,
            maxOutputTokens: 2500,
            thinkingConfig: {
              thinkingLevel: "MINIMAL",
            },
            responseMimeType: "application/json",
            responseJsonSchema: INTAKE_JSON_SCHEMA,
          },
        }),
        signal: AbortSignal.timeout(20000),
      }
    );

    if (!response.ok) {
      console.error("Gemini HTTP status:", response.status);
      const details = await response.json().catch(() => null);

if (process.env.NODE_ENV === "development") {
  const message = String(
    details?.error?.message ?? "Unknown error"
  ).replaceAll(apiKey, "[REDACTED]");

  console.error("Gemini error:", response.status, message);
}

      return NextResponse.json(
        {
          error:
            "AI could not process your workload. Please use the manual form.",
        },
        {
          status: response.status === 429 ? 429 : 502,
        }
      );
    }

    stage = "gemini-response";
    const result = (await response.json()) as {
      candidates?: {
        finishReason?: string;
        content?: {
          parts?: {
            text?: string;
            thought?: boolean;
          }[];
        };
      }[];
    };

    const candidate = result.candidates?.[0];

    if (
      !candidate ||
      candidate.finishReason !== "STOP"
    ) {
      throw new Error("Incomplete AI response.");
    }

    const text = candidate.content?.parts
      ?.filter((part) => !part.thought)
      .map((part) => part.text ?? "")
      .join("");

    if (!text) {
      throw new Error("Empty AI response.");
    }

    stage = "schema-validation";
    const lines = parseIntakeOutput(JSON.parse(text));

    return NextResponse.json({ lines });

  } catch (error) {
    console.error("AI intake failed:", stage, error instanceof Error ? error.name : "UnknownError");
    if (error instanceof RequestError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    return NextResponse.json(
      {
        error:
          "AI intake failed or timed out. Please continue using the manual form.",
      },
      { status: 503 }
    );
  }
}

