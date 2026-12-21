# TokenWise — Product Metrics

## North Star metric

Qualified completed savings reports per week.

A qualified report represents a completed workload analysis
with a plausible meaningful savings opportunity, especially
estimated monthly savings exceeding $1,000.

This metric connects genuine user value with Meterline's
hypothetical lead-generation objective. Daily active users
would be inappropriate because AI infrastructure reviews
are occasional rather than daily activities.

## Three input metrics

### 1. Optimizer completion rate

Completed reports divided by visitors who start the optimizer.

This measures whether workload entry, AI extraction and
manual alternatives are understandable and usable.

### 2. High-savings report rate

Reports estimating monthly savings above $1,000 divided
by all completed reports.

This helps evaluate whether distribution reaches customers
with relevant infrastructure problems. Savings should never
be inflated to improve this metric.

### 3. Qualified consultation conversion rate

Voluntary consultation requests divided by high-savings
completed reports.

This measures whether recommendations create sufficient
trust to encourage further discussions with Meterline.

## Initial instrumentation

Proposed anonymous product events:

- optimizer_started
- intake_requested
- intake_succeeded
- intake_failed
- report_generated
- report_shared
- lead_submitted
- consultation_requested

Track conversion rates, error categories and aggregate savings
bands without storing raw prompt descriptions in analytics.

Private lead information must remain separate from public
report data.

Existing database tables provide a starting point for tracking
saved reports and voluntary lead submissions. A complete
analytics pipeline has not yet been implemented.

## Decision thresholds

These are proposed targets, not measured production results.

If fewer than 40% of optimizer starters complete a report,
investigate workload entry friction and AI extraction failures.

If fewer than 10% of completed reports contain meaningful
savings, reconsider audience targeting and workload fit.

If qualified consultation conversion remains below 10%
after sufficient traffic, investigate recommendation
credibility and the consultation offer.

The priority during the first month is credible customer
learning rather than maximizing raw website traffic.
