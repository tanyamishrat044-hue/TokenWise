# TokenWise — System Architecture

## Overview

TokenWise is a full-stack AI API cost optimization application
that converts workload information into transparent cost
estimates and savings recommendations.

## Technology stack

| Technology                  | Responsibility                       |
| --------------------------- | ------------------------------------ |
| Next.js App Router          | Frontend and server-side API routes  |
| TypeScript                  | Typed contracts and validation       |
| Tailwind CSS                | Responsive interface                 |
| Gemini API                  | Natural-language workload extraction |
| Supabase PostgreSQL         | Reports, leads and abuse protection  |
| Brevo                       | Transactional report email           |
| GitHub Actions              | Automated engineering checks         |
| Node.js test runner and tsx | Automated testing                    |
| Vercel                      | Planned production hosting           |

## Architecture diagram

```mermaid
flowchart TD
    A[Visitor] --> B[Landing page]
    B --> C[Workload optimizer]
    C --> D[Manual workload form]
    C --> E[AI intake API]
    E --> F[Rate limit and budget reservation]
    F --> G[Gemini API]
    G --> H[Schema validation]
    H --> D
    E -->|Failure| D
    D --> I[Deterministic cost engine]
    I --> J[Results dashboard]
    J --> K[Reports API]
    K --> L[(Supabase reports)]
    J --> M[Lead capture API]
    M --> N[(Supabase leads)]
    M --> O[Brevo email API]
    L --> P[Public report page]
    L --> Q[Dynamic Open Graph image]
```

## Data flow

1. Visitors describe an AI workload using the natural-language
   intake form or enter structured workload values manually.
2. The intake endpoint validates description length, checks
   rate limits and reserves an estimated worst-case API budget.
3. Gemini extracts structured workload information.
4. The server validates extracted model IDs, task types,
   numeric values and inferred-field identifiers.
5. The visitor reviews the extracted fields and edits them
   before applying the workload.
6. The deterministic engine calculates current spend and
   alternative optimization plans.
7. Results display estimated monthly and annual savings.
8. Visitors may save a report or optionally provide an email.
9. The server stores report data in PostgreSQL and attempts
   transactional email delivery.
10. Public report pages expose workload and cost results,
    without including private lead information.

## Why this stack?

Next.js combines the public interface, server API routes,
metadata generation and shareable report pages in one
deployable application.

TypeScript reduces errors in pricing records, workload
contracts and calculation logic.

Tailwind CSS supports reusable styles and responsive layouts
without relying on a prebuilt dashboard template.

Supabase provides PostgreSQL persistence and atomic database
functions. This is important because in-memory rate limiting
would not be reliable across multiple serverless instances.

Gemini is used only where natural-language interpretation is
useful. Savings calculations remain deterministic and testable.

Brevo was selected as a transactional email implementation.
It is an alternative to the providers named in the assignment.

## Cost optimization engine

The cost engine uses published per-million-token prices.

For each workload:

Current cost =
requests _ (input tokens _ input price +
output tokens \* output price) / 1,000,000

The engine evaluates:

- Retaining the current model.
- Replacing it with an eligible lower-cost model.
- Routing an assumed 25% of routine traffic.
- Batch discounts on eligible requests.
- Cache savings on remaining non-batch traffic.
- A hypothetical 20% Meterline committed-capacity discount.

Model replacement and routing are competing plans rather
than discounts that are automatically stacked.

Batch and cache savings are assigned to separate traffic
portions to avoid double-counting.

The engine selects the lowest estimated eligible plan and
displays its assumptions and trade-offs.

## Security and abuse protection

- API credentials are stored in server-only environment variables.
- Database tables have row-level security enabled.
- Public, anonymous and authenticated direct table access
  is restricted.
- Server endpoints perform workload and input validation.
- Rate-limit identifiers are hashed.
- Request bodies and intake descriptions have size limits.
- Database functions enforce atomic rate limits.
- LLM requests reserve budget before the external call.
- Provider requests have timeouts.
- Public report retrieval excludes email and company data.

Public share links are accessible to anyone holding the URL.
They are not intended to provide confidential storage.

## LLM cost and latency bounds

The intake description is limited to 2,000 characters.

A maximum reservation of $0.50 is made before each intake
attempt, with a $5 daily database-enforced budget ceiling.

This permits at most ten reserved attempts per UTC day.
Reservations are conservative and are not refunded after
successful or failed calls.

The Gemini request also has a bounded output size, a 20-second
timeout and no automatic retry.

If the budget is exhausted, Gemini becomes unavailable,
but manual workload entry continues to function.

The $5 estimate depends on the selected model and its
published pricing remaining consistent with the assumptions.

Email requests also have per-recipient and global limits.

## Scaling to 10,000 reports per day

1. Add database indexes for operational queries and report
   retention jobs.
2. Monitor report creation, API errors and slow requests.
3. Move transactional email to a background delivery queue.
4. Introduce a versioned pricing catalogue and retain the
   pricing snapshot associated with each report.
5. Cache public report reads and generated preview images.
6. Add a distributed rate-limiting and abuse monitoring layer.
7. Expand independent workload-specific model evaluations.
8. Review infrastructure costs, retention and database capacity
   based on measured traffic.

The system has not been load-tested at 10,000 reports per day.

## Limitations

- Pricing is a reviewed snapshot, not a live market feed.
- Model quality tiers remain provisional estimates.
- Model-specific context and output validation is incomplete.
- Savings estimates require workload-specific evaluation.
- Actual email delivery and production deployment require
  final verification.
