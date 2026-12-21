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
- Transactional email inbox delivery: Pending.
- Deployed application verification: Pending.

## Continuous integration

The workflow at .github/workflows/ci.yml runs lint,
TypeScript checks and automated tests on main branch
pushes and pull requests.
