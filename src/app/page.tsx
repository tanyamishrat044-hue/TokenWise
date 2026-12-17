import Link from "next/link";

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Open-weight",
];

const steps = [
  {
    number: "01",
    title: "Understand your usage",
    description:
      "Add your current AI models, monthly requests and token consumption.",
  },
  {
    number: "02",
    title: "Discover opportunities",
    description:
      "Explore model alternatives, prompt caching, batching and intelligent routing.",
  },
  {
    number: "03",
    title: "Make informed decisions",
    description:
      "Get a transparent savings report with actionable recommendations.",
  },
];

const features = [
  {
    title: "Quality-aware recommendations",
    description:
      "Find cost-effective models based on your workload and quality requirements.",
  },
  {
    title: "Transparent calculations",
    description:
      "Understand the pricing assumptions and reasoning behind every recommendation.",
  },
  {
    title: "Privacy by design",
    description:
      "Explore savings without creating an account or providing your email upfront.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1120] text-slate-100 selection:bg-teal-300 selection:text-slate-950">

      {/* Navigation */}

      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-xl font-black text-slate-950">
              T
            </div>

            <span className="text-2xl font-bold tracking-tight">
              token<span className="text-teal-400">wise.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#how-it-works" className="hover:text-white">
              How it works
            </a>
            <a href="#features" className="hover:text-white">
              Features
            </a>
          </div>

          <Link
            href="/optimizer"
            className="rounded-lg border border-teal-400/50 px-5 py-3 text-sm font-semibold text-teal-300 transition hover:bg-teal-400 hover:text-slate-950"
          >
            Start optimizing ↗
          </Link>

        </nav>
      </header>

      {/* Hero Section */}

      <section className="relative overflow-hidden">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,0.12),transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-28">

          {/* Hero Text */}

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-teal-300">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              BUILT FOR AI-FIRST TEAMS
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Less spend.
              <span className="mt-2 block text-teal-400">
                More intelligence.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400">
              Understand your AI spending, discover smarter models,
              and uncover cost-saving opportunities without
              compromising the quality your product needs.
            </p>

            <Link
              href="/optimizer"
              className="mt-9 inline-flex items-center gap-4 rounded-xl bg-teal-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-teal-300"
            >
              Analyze my AI spend
              <span aria-hidden="true">→</span>
            </Link>

            <p className="mt-5 text-sm text-slate-400">
              Free analysis · No account required
            </p>
          </div>

          {/* Illustrative Dashboard */}

          <div className="rounded-3xl border border-white/10 bg-[#131E30] p-6 shadow-2xl sm:p-8">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Cost intelligence
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Monthly overview
                </h2>
              </div>

              <span className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-400">
                Example report
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-2xl bg-[#0B1120] p-4 sm:p-5">
                <p className="text-xs text-slate-400 sm:text-sm">
                  Current cost
                </p>
                <p className="mt-3 text-2xl font-bold sm:text-3xl">
                  $2,480
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  per month
                </p>
              </div>

              <div className="rounded-2xl border border-lime-400/20 bg-lime-400/5 p-4 sm:p-5">
                <p className="text-xs text-slate-400 sm:text-sm">
                  Optimized cost
                </p>
                <p className="mt-3 text-2xl font-bold text-lime-400 sm:text-3xl">
                  $1,120
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  per month
                </p>
              </div>

            </div>

            {/* Cost Comparison */}

            <div className="mt-8 space-y-5">

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Current spend</span>
                  <span>$2,480</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-full rounded-full bg-slate-500" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Optimized spend</span>
                  <span>$1,120</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[45.16%] rounded-full bg-gradient-to-r from-teal-500 to-teal-300" />
                </div>
              </div>

            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-sm text-slate-400">
                  Potential annual savings
                </p>
                <p className="mt-2 text-3xl font-bold text-lime-400">
                  $16,320
                </p>
              </div>

              <span className="rounded-lg bg-lime-400/10 px-4 py-3 text-sm font-semibold text-lime-400">
                ↓ 54.8% lower
              </span>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              Illustrative figures only. Actual savings depend on
              workload, model pricing and optimization eligibility.
            </p>

          </div>
        </div>
      </section>

      {/* AI Providers */}

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-10">

        <p className="mb-8 text-center text-xs font-semibold tracking-[0.2em] text-slate-400">
          COMPARE MODELS ACROSS THE AI ECOSYSTEM
        </p>

        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
          {providers.map((provider) => (
            <div
              key={provider}
              className="text-lg font-semibold tracking-tight text-slate-300"
            >
              {provider}
            </div>
          ))}
        </div>

      </section>

      {/* How It Works */}

      <section
        id="how-it-works"
        className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24"
      >
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-teal-400">
          01 / THE PROCESS
        </p>

        <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Three steps to smarter spending.
        </h2>

        <p className="mt-5 max-w-xl leading-relaxed text-slate-400">
          No complicated spreadsheets. Just your workload,
          transparent calculations and practical recommendations.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-white/10 bg-[#131E30] p-8 transition hover:border-teal-400/40"
            >
              <span className="text-5xl font-bold text-teal-400/70">
                {step.number}
              </span>

              <h3 className="mt-8 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-4 leading-relaxed text-slate-400">
                {step.description}
              </p>
            </article>
          ))}

        </div>
      </section>

      {/* Features */}

      <section
        id="features"
        className="border-y border-white/10 bg-[#101827]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">

          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-teal-400">
              02 / WHY TOKENWISE
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Every token counts.
            </h2>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
              Your AI budget should support innovation,
              not disappear into unnecessary infrastructure costs.
            </p>
          </div>

          <div className="space-y-5">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="flex items-start gap-4 rounded-xl border border-white/10 p-5"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-teal-400"
                >
                  ✓
                </span>

                <div>
                  <h3 className="font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="rounded-3xl border border-teal-400/20 bg-gradient-to-br from-teal-400/10 to-[#131E30] px-6 py-16 text-center">

          <h2 className="text-4xl font-bold tracking-tight">
            Ready to rethink your AI spend?
          </h2>

          <p className="mx-auto mt-5 max-w-lg leading-relaxed text-slate-400">
            Discover what your workloads could cost with
            smarter model and infrastructure choices.
          </p>

          <Link
            href="/optimizer"
            className="mt-8 inline-block rounded-xl bg-teal-400 px-8 py-4 font-bold text-slate-950 transition hover:bg-teal-300"
          >
            Calculate my savings →
          </Link>

        </div>
      </section>

      {/* Footer */}

      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8">

          <span className="text-xl font-bold">
            token<span className="text-teal-400">wise.</span>
          </span>

          <p className="text-sm text-slate-400">
            Built for smarter AI infrastructure spending.
          </p>

          <p className="text-sm text-slate-400">
            © 2026 TokenWise
          </p>

        </div>
      </footer>

    </main>
  );
}