# TokenWise — Retrospective

## 1. What was the hardest bug, and how did I find it?

One of the most challenging bugs occurred during the Gemini
integration. The natural-language intake endpoint compiled
successfully, and the TypeScript checks passed, but requests
to the AI provider returned HTTP 400. The application's API
returned a 502 response because the upstream generation failed.

Initially, the failure could have been related to API
configuration, the request body or the selected model.
Instead of changing all components, I checked the server
logs to identify the provider's actual response.

The error explained that the structured output schema
contained too many serving states. The initial approach
attempted to enforce multiple application constraints
directly through Gemini's schema.

The solution was to simplify the provider-side JSON schema
to fundamental object, array, string and integer types.
Strict validation of model IDs, task types, numeric ranges
and inferred fields remained in the application's server
code.

After making this change, the endpoint returned HTTP 200.
A later browser test also successfully extracted monthly
requests, token counts, caching eligibility and batch
eligibility.

This experience demonstrated that successful compilation
does not prove that an external service will accept a
request. Meaningful error logging and isolated testing
are essential for debugging integrations.

## 2. Which decision did I reverse, and why?

An engineering decision I reversed involved dependency
version selection. The project initially used ESLint 10,
but dependency installation repeatedly produced peer
dependency warnings from plugins required by the Next.js
ESLint configuration.

Although using the latest version appeared beneficial,
the warning messages showed that several plugins declared
compatibility with earlier versions of ESLint.

I decided to use ESLint 9.39.5 instead of keeping the
newest version simply because it was newer. This change
aligned the existing linting dependencies more closely
with their declared compatibility ranges.

The local lint command subsequently completed with zero
errors. Four warnings remained in repository tooling,
rather than in the application implementation.

The decision introduces a trade-off because the selected
ESLint release is deprecated and will need a compatible
upgrade in the future. However, forcing an incompatible
major version during an assignment with limited development
time would introduce unnecessary instability.

This experience changed my approach to dependency management.
I now consider compatibility, test results and maintainability
alongside version freshness.

The GitHub Actions workflow subsequently verified linting,
type checking and automated tests in a clean runner,
which provided additional confidence in the dependency setup.

## 3. How did the intake prompt evolve?

The AI intake feature was designed to convert informal
descriptions of LLM workloads into structured information.

An early endpoint test used the following description:

"We use OpenAI for 40000 customer support chats per month,
with 1500 input tokens and 300 output tokens per request."

The initial structured-output request failed because the
provider schema was too complex. The failure was in schema
processing rather than the wording of this customer
description.

The final design separates instructions, output structure
and application validation more clearly.

The system prompt provides the actual supported model
catalogue, allowed task types, quality requirements and
default workload values. It instructs the model to preserve
explicit values, label assumptions and avoid performing
financial calculations.

The provider-side schema defines basic field structures.
The server then independently validates all extracted
values before they reach the calculator.

A later browser test provided 50,000 monthly support
requests, 2,000 input tokens, 500 output tokens, a
40% repeated prefix and 30% batch eligibility.

These explicit values were extracted correctly, while
the model, task type and quality requirement were marked
as inferred.

The final prompt also treats user descriptions as untrusted
data. This avoids intentionally giving the input authority
over the assistant's extraction rules, although validation
and other safeguards remain necessary.

The user can review and edit the extracted information
before calculating savings.

## 4. How did I use AI coding tools?

I used ChatGPT as an implementation assistant throughout
the project. It helped break the assignment into milestones,
generate code drafts, explain commands, troubleshoot errors
and prepare documentation.

I integrated the suggested changes in VS Code and executed
commands using PowerShell. I used actual terminal output,
browser screenshots and database records to check whether
features worked.

AI assistance was particularly useful for Next.js API
routes, TypeScript contracts, Supabase functions, Gemini
integration and automated tests.

However, generated code was not automatically considered
correct. One concrete example was the initial Gemini
structured-output schema, which appeared valid but failed
at runtime because of provider constraints.

The server logs exposed the mismatch. Simplifying the
schema and retaining independent validation resolved it.

Another important example was transactional email.
A successful response from the email API initially appeared
promising, but the recipient did not receive the email.
Brevo's detailed logs revealed an invalid sender problem.
This showed that provider acceptance and successful inbox
delivery are different states.

I used deterministic calculations instead of relying on
an LLM to estimate costs. I also checked automated test
results and production builds rather than trusting AI
assurances alone.

The project uses AI-generated code substantially, so
I need to continue studying the implementation until I
can independently explain and maintain its components.

## 5. Self-assessment

### Discipline — 5/10

I completed substantial implementation and debugging work,
but my commit history was not sufficiently distributed
across the required five distinct calendar days.

### Code quality — 7/10

The application has typed workload contracts, server-side
validation, separate calculation logic and twenty passing
tests, but model-specific constraints and production error
handling still need further refinement.

### Design sense — 7/10

The consistent navy, teal and lime palette, clear cost
figures, responsive cards and transparent estimates create
a coherent product identity, although mobile accessibility
and performance require a final Lighthouse audit.

### Problem-solving — 7/10

I worked through Git authentication, Gemini schema errors,
database configuration, dependency warnings and email
authorization issues, while using observed error messages
to guide corrections.

### Product thinking — 6/10

The application prioritizes free analysis before lead capture,
editable AI assumptions and honest savings recommendations,
but real customer research and measured product conversion
data remain important gaps.

Overall, the experience showed that a working interface is
only one part of a credible product. Reliable deployment,
evidence-based decisions, genuine customer feedback and
consistent engineering discipline are equally important.

These ratings are provisional reflections and should be
revisited following final verification and customer research.
