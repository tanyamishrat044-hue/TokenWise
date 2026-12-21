# TokenWise — Automated Tests

## Running tests

npm ci
npm run test

Additional engineering checks:

npm run lint
npm run typecheck
npm run build

## Cost engine tests

File: tests/costEngine.test.ts

| Test                 | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| Current monthly cost | Verifies baseline token cost                    |
| Optimized cost       | Prevents optimized spend exceeding baseline     |
| Annual savings       | Verifies monthly savings multiplied by 12       |
| Negative requests    | Rejects invalid request counts                  |
| Invalid percentages  | Rejects invalid workload percentages            |
| Frontier policy      | Preserves frontier quality requirements         |
| Double-counting      | Verifies savings are not counted twice          |
| Committed capacity   | Verifies hypothetical 20% discount              |
| Multiple workloads   | Checks aggregate report calculations            |
| Efficient workload   | Avoids inventing unnecessary savings            |
| Determinism          | Identical inputs produce identical calculations |

## AI intake validation tests

File: tests/intakeSchema.test.ts

| Test                | Purpose                                  |
| ------------------- | ---------------------------------------- |
| Valid AI output     | Accepts correctly structured workloads   |
| Unknown model       | Rejects unrecognized model IDs           |
| Negative requests   | Rejects invalid extracted request counts |
| Invalid percentages | Rejects invalid extracted percentages    |
| Inferred fields     | Rejects unsupported inferred field names |

## Model quality tests

File: tests/modelQuality.test.ts

| Test                      | Purpose                                        |
| ------------------------- | ---------------------------------------------- |
| GPT Luna eligibility      | Excludes the model from complex agentic tasks  |
| DeepSeek Flash tiers      | Verifies task-specific quality classifications |
| Unknown model eligibility | Rejects models without a quality profile       |
| Flash-Lite output limit   | Checks the documented output token boundary    |

## Latest verified local results

Date: 2026-12-21

- Total tests: 20
- Passed: 20
- Failed: 0
- TypeScript: Passed
- Production build: Passed
- ESLint: No errors; four warnings in repository tooling.

## Manual verification

- Gemini workload extraction: Passed.
- Report generation: Passed.
- Supabase report and lead storage: Passed.
- Public report URL on localhost: Passed.
- Dynamic Open Graph image on localhost: Passed.
- Transactional email inbox delivery: Failed in production; report-link fallback works.
- Deployed application verification: Completed with limitations documented below.

## Continuous integration

The workflow at .github/workflows/ci.yml runs lint,
TypeScript checks and automated tests on main branch
pushes and pull requests.

## Production verification — 2026-12-21

Live application: https://token-wise-phi.vercel.app/

| Check | Result |
| --- | --- |
| Vercel production deployment | Passed |
| Landing and optimizer pages | Passed |
| Gemini workload extraction | Passed during demo; intermittent 503 observed |
| Cost calculation | Passed |
| Supabase report persistence | Passed |
| Public shareable report | Passed |
| Transactional email delivery | Failed: Brevo 401 unauthorized |
| Report link fallback | Passed |

### Demonstration workload

- Monthly requests: 50,000
- Input tokens: 2,000 per request
- Output tokens: 500 per request
- Current monthly cost: $1,800
- Estimated optimized monthly cost: $27.50
- Potential annual savings: $21,270

Savings are estimates and require workload-specific quality validation.

### Mobile PageSpeed Insights

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Landing | 100 | 100 | 100 | 100 |
| Optimizer | 100 | 100 | 100 | 100 |

These are lab audit scores, not real-user performance data.

Evidence:
- docs/screenshots/lighthouse-landing.png
- docs/screenshots/lighthouse-optimizer.png
- docs/screenshots/report.png

