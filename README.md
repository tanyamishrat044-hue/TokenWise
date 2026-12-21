# TokenWise

TokenWise is an AI API cost optimization tool for developers,
technical founders and engineering teams. It combines AI-assisted
workload extraction with deterministic pricing calculations to
identify potential savings without hiding important quality
requirements and pricing assumptions.

## Live application

[Open live TokenWise application](https://token-wise-phi.vercel.app/)

## Features

- Six AI providers and 18 models.
- Multiple workload lines with browser persistence.
- Gemini-powered natural-language workload extraction.
- Reviewable and editable AI-inferred values.
- Deterministic monthly and annual cost estimates.
- Model comparisons, caching, batching and routing.
- Hypothetical Meterline committed-capacity scenario.
- Supabase report persistence and optional lead capture.
- Shareable reports and dynamic Open Graph previews.
- Transactional email integration with report-link fallback.
- Rate limiting and daily LLM budget controls.
- Twenty passing automated tests.
- GitHub Actions continuous integration.

## Technology stack

Next.js, TypeScript, React, Tailwind CSS, Gemini API,
Supabase PostgreSQL, Brevo, Node.js and GitHub Actions.

## Screenshots

### Landing page

![Landing page](docs/screenshots/landing.png)

### AI workload optimizer

![AI workload optimizer](docs/screenshots/optimizer.png)

### Optimization results

![Optimization results](docs/screenshots/report.png)

### Mobile performance audits

Both landing and optimizer pages achieved 100 in Performance,
Accessibility, Best Practices and SEO in the recorded lab audits.

- [Landing page audit](docs/screenshots/lighthouse-landing.png)
- [Optimizer page audit](docs/screenshots/lighthouse-optimizer.png)

## Demo video

[Watch product demonstration](https://drive.google.com/file/d/1JPQYO2HHBAkFHsvysazUxYP__Bh20ueh/view?usp=sharing)

Duration: approximately 3 minutes 57 seconds.

## Quick start

Requirements:

- Node.js 24
- npm
- Supabase project
- Gemini API credentials
- Brevo account and verified sender

Clone the repository:

    git clone https://github.com/tanyamishrat044-hue/TokenWise.git
    cd TokenWise
    npm ci

Create a .env.local file at the project root.

Required environment variables:

| Variable | Purpose |
|---|---|
| SUPABASE_URL | Supabase project URL |
| SUPABASE_SECRET_KEY | Server-only database credential |
| GEMINI_API_KEY | Gemini workload extraction |
| BREVO_API_KEY | Transactional email API |
| BREVO_SENDER_EMAIL | Verified sender address |
| APP_BASE_URL | Application base URL |

For local development, set APP_BASE_URL to:

    http://localhost:3000

Apply supabase/schema.sql to the Supabase database
using its SQL Editor.

Start the application:

    npm run dev

Open http://localhost:3000.

Never commit actual environment credentials.

## Production deployment

Import the repository into Vercel as a Next.js project.

Configure the required environment variables in Vercel,
including the final HTTPS deployment URL as APP_BASE_URL.

Verify the deployed application, AI extraction, database
operations, report sharing and transactional email delivery.

## Running checks

    npm run lint
    npm run typecheck
    npm run test
    npm run build

Latest local verification:

- 20 tests passed.
- Zero TypeScript errors.
- Production build passed.
- GitHub Actions CI passed.
- Four non-blocking repository tooling lint warnings.

## Decisions

### 1. Deterministic calculations instead of AI-generated costs

Gemini interprets natural-language workloads, while typed
calculation logic produces reproducible savings estimates.

### 2. Reviewed pricing catalogue instead of live pricing scraping

A documented catalogue improves traceability and reduces
runtime complexity, but requires maintenance when prices change.

### 3. Database-backed abuse protection instead of memory limits

Atomic database functions provide shared limits across
serverless instances, at the cost of additional database calls.

### 4. Anonymous analysis instead of mandatory accounts

Users see results before optional email capture. Public reports
are accessible to anyone holding their share link.

### 5. Conservative optimization assumptions

Batch and cache discounts are separated to avoid double-counting.
Model quality recommendations remain provisional and require
workload-specific testing.

## Documentation

- ARCHITECTURE.md
- DEVLOG.md
- BUILD_LOG.md
- RETRO.md
- TESTS.md
- PRICING_SOURCES.md
- MODEL_TIERS.md
- PROMPTS.md
- GTM.md
- UNIT_ECONOMICS.md
- CUSTOMER_CONVERSATIONS.md
- LANDING_COPY.md
- METRICS.md

## Current limitations

Pricing is a reviewed snapshot rather than live billing data.
DeepSeek currently has only two distinct direct API models.
Model quality estimates are not guaranteed equivalence.

Transactional email delivery remains unresolved in production.
Report saving and shareable links work independently.

Gemini may occasionally return service availability errors.
The manual optimizer remains available.

Mobile lab performance audits passed; real-user performance
has not yet been established.

The required customer interviews were not completed.
The repository also does not meet the five-distinct-commit-days
requirement. No research results or commit history were fabricated.

Meterline is a fictional company. Its 20% committed-use
discount is an assignment assumption.


