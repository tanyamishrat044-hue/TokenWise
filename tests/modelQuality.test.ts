import test from "node:test";
import assert from "node:assert/strict";

import {
  getTaskQualityTier,
  fitsKnownOutputLimit,
} from "../src/data/modelQuality";

test("GPT Luna is not recommended for complex agentic tasks", () => {
  assert.equal(
    getTaskQualityTier("gpt-6-luna", "Agentic / Multi-step"),
    null
  );
});

test("DeepSeek Flash has task-specific quality tiers", () => {
  assert.equal(
    getTaskQualityTier("deepseek-flash", "Chat"),
    "small"
  );

  assert.equal(
    getTaskQualityTier("deepseek-flash", "Code Generation"),
    "mid"
  );
});

test("Unknown model has no eligible quality tier", () => {
  assert.equal(
    getTaskQualityTier("unknown-model", "Chat"),
    null
  );
});

test("Gemini Flash-Lite respects its known output limit", () => {
  assert.equal(
    fitsKnownOutputLimit("gemini-3.5-flash-lite", 65536),
    true
  );

  assert.equal(
    fitsKnownOutputLimit("gemini-3.5-flash-lite", 65537),
    false
  );
});
