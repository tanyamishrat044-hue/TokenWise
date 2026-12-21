# TokenWise — Development Log

## Project objective

Build a useful LLM API cost optimizer that helps technical
teams understand and reduce their infrastructure spending.

## Phase 1 — Project foundation

- Initialized Next.js with TypeScript and Tailwind CSS.
- Configured the GitHub repository.
- Implemented the initial landing page.
- Created the documentation structure.

Initial Git authentication issues were resolved before
successfully pushing the repository.

## Phase 2 — Model data and optimization

- Researched official provider pricing.
- Created a catalogue covering six providers and 18 models.
- Implemented multi-workload input with local persistence.
- Built a deterministic cost calculation engine.
- Implemented caching, batch processing, routing and
  hypothetical committed-capacity savings.
- Added structured results and model comparisons.

## Phase 3 — Backend and AI integration

- Created Supabase database tables.
- Configured row-level security and server-side persistence.
- Implemented atomic rate limiting and daily LLM budget controls.
- Integrated Gemini for natural-language workload extraction.
- Added strict response validation and manual fallback.

An early Gemini request failed because its structured output
schema was too complex. Simplifying the provider-side schema
while retaining server-side validation resolved the failure.

## Phase 4 — Reports and lead capture

- Implemented report persistence and public report URLs.
- Added optional email and customer information capture.
- Integrated Brevo transactional email.
- Generated dynamic Open Graph preview images.

Report saving and public report URLs were verified locally.

Email debugging identified missing environment configuration,
IP authorization requirements and an invalid sender address.
Successful inbox delivery remains pending final verification.

## Phase 5 — Design and engineering quality

- Unified the landing page and optimizer visual identity.
- Added a custom TokenWise icon and page metadata.
- Added task-specific model quality classifications.
- Implemented automated tests for calculations and validation.
- Configured GitHub Actions continuous integration.

Latest verified local results:

- 20 automated tests passed.
- TypeScript checks passed.
- Production compilation passed.
- ESLint reported zero errors and four tooling warnings.
- GitHub Actions CI completed successfully.

Verified CI commit: 2adcda3.

## Remaining verification

- Confirm transactional email delivery.
- Deploy and verify the public production URL.
- Measure mobile Lighthouse scores.
- Complete genuine customer research.
- Record screenshots and a demonstration video.
- Finalize all submission documents.

## AI-assisted development

ChatGPT was used for implementation guidance, code generation,
debugging and documentation drafts. Code was integrated and
tested using VS Code, PowerShell and actual application output.

The development process included iterative corrections rather
than a single generated implementation.
