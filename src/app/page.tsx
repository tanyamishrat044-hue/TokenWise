import Link from "next/link";

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Together AI",
];

const steps = [
  {
    number: "01",
    title: "Understand your usage",
    description:
      "Describe your workload using AI or enter your model and token usage manually.",
  },
  {
    number: "02",
    title: "Discover opportunities",
    description:
      "Compare model alternatives, prompt caching, batching and intelligent routing.",
  },
  {
    number: "03",
    title: "Make informed decisions",
    description:
      "Review transparent recommendations and save or share your savings report.",
  },
];

const features = [
  {
    title: "Quality-aware recommendations",
    description:
      "Find cost-effective alternatives based on your task and quality requirements.",
  },
  {
    title: "Transparent calculations",
    description:
      "See the pricing assumptions, estimated savings and trade-offs behind each recommendation.",
  },
  {
    title: "Privacy-conscious design",
    description:
      "Explore savings without creating an account or providing your email upfront.",
  },
];

const faqs = [
  {
    question: "Is my data stored?",
    answer:
      "Manual workloads are saved in your browser. Reports and contact details are stored when you choose to save them. AI descriptions are sent to Gemini for extraction, so avoid entering confidential information or API keys. Shared reports do not expose your email or company name.",
  },
  {
    question: "How accurate is this?",
    answer:
      "Estimates use published API prices and documented workload assumptions. Actual savings vary with usage, cache eligibility and model quality. Test recommended models with real workloads before migrating.",
  },
  {
    question: "Is TokenWise free?",
    answer:
      "Yes. You can calculate and compare workloads without creating an account. Natural language intake has usage limits to prevent abuse.",
  },
  {
    question: "Which AI providers can I compare?",
    answer:
      "TokenWise includes OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and open-weight models hosted by Together AI.",
  },
  {
    question: "Will TokenWise change my AI model automatically?",
    answer:
      "No. TokenWise is a decision-support tool. It provides recommendations and cost estimates, while you retain control over your API configuration.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1120] text-slate-100 selection:bg-teal-300 selection:text-slate-950">

      <header className="border-b border-white/10">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5"
        >

          <Link href="/" className="flex items-center gap-3">

            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-xl font-black text-slate-950">
              T
            </span>

            <span className="text-2xl font-bold tracking-tight">
              token<span className="text-teal-400">wise.</span>
            </span>

          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#how-it-works" className="hover:text-teal-300">
              How it works
            </a>
            <a href="#features" className="hover:text-teal-300">
              Features
            </a>
            <a href="#faq" className="hover:text-teal-300">
              FAQ
            </a>
          </div>

          <Link
            href="/optimizer"
            className="rounded-lg border border-teal-400/50 px-5 py-3 text-sm font-semibold text-teal-300 transition hover:bg-teal-400 hover:text-slate-950"
          >
            Start optimizing
          </Link>

        </nav>
      </header>

      <section className="relative overflow-hidden">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,0.12),transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-28">

          <div>

            <p className="mb-6 text-sm font-semibold text-teal-300">
              AI COST OPTIMIZATION
            </p>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Less spend.
              <span className="mt-2 block text-teal-400">
                More intelligence.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
              Compare AI models and pricing strategies to estimate
              savings for your workload, without losing sight of
              quality requirements.
            </p>

            <Link
              href="/optimizer"
              className="mt-9 inline-flex items-center gap-4 rounded-xl bg-teal-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-teal-300"
            >
              Analyze my AI spend
              <span aria-hidden="true">{"\u2192"}</span>
            </Link>

            <p className="mt-5 text-sm text-slate-400">
              Free analysis {"\u00B7"} No account required
            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-[#131E30] p-6 shadow-2xl sm:p-8">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">
                Monthly overview
              </h2>

              <span className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-300">
                Example report
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">

              <div className="rounded-2xl bg-[#0B1120] p-4 sm:p-5">
                <p className="text-xs text-slate-300 sm:text-sm">
                  Current cost
                </p>
                <p className="mt-3 text-2xl font-bold sm:text-3xl">
                  $2,480
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  per month
                </p>
              </div>

              <div className="rounded-2xl border border-lime-400/20 bg-lime-400/5 p-4 sm:p-5">
                <p className="text-xs text-slate-300 sm:text-sm">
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

            <div className="mt-8 space-y-5">

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">
                    Current spend
                  </span>
                  <span>$2,480</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-full rounded-full bg-slate-500"/>
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">
                    Optimized spend
                  </span>
                  <span>$1,120</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[45.16%] rounded-full bg-teal-400"/>
                </div>
              </div>

            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">

              <div>
                <p className="text-sm text-slate-300">
                  Potential annual savings
                </p>
                <p className="mt-2 text-3xl font-bold text-lime-400">
                  $16,320
                </p>
              </div>

              <span className="rounded-lg bg-lime-400/10 px-4 py-3 text-sm font-semibold text-lime-400">
                54.8% lower
              </span>

            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              Illustrative figures only. Actual savings depend on
              workload, pricing and optimization eligibility.
            </p>

          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-10">

        <h2 className="mb-8 text-center text-sm font-semibold text-slate-300">
          Compare six AI providers
        </h2>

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

      <section
        id="how-it-works"
        className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24"
      >

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Three steps to smarter spending.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (

            <article
              key={step.number}
              className="rounded-2xl border border-white/10 bg-[#131E30] p-8 transition hover:border-teal-400/40"
            >

              <span className="text-4xl font-bold text-teal-400">
                {step.number}
              </span>

              <h3 className="mt-5 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-4 leading-relaxed text-slate-300">
                {step.description}
              </p>

            </article>

          ))}
        </div>

      </section>

      <section
        id="features"
        className="border-y border-white/10 bg-[#101827]"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">

          <div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Every token counts.
            </h2>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">
              Your AI budget should support innovation,
              not unnecessary infrastructure spending.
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
                  {"\u2713"}
                </span>

                <div>
                  <h3 className="font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>

              </article>

            ))}
          </div>

        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">

        <blockquote className="rounded-2xl border border-teal-400/20 bg-[#131E30] p-8">

          <p className="text-xl leading-relaxed text-slate-100">
            &ldquo;Seeing the trade-offs before switching models
            would help our team prioritize what to test.&rdquo;
          </p>

          <footer className="mt-4 text-sm text-slate-400">
            Illustrative testimonial — fictional, not actual customer feedback.
          </footer>

        </blockquote>

      </section>

      <section
        id="faq"
        className="mx-auto max-w-4xl scroll-mt-8 px-6 py-16"
      >

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Frequently asked questions
        </h2>

        <div className="mt-8 space-y-3">

          {faqs.map((faq) => (

            <details
              key={faq.question}
              className="rounded-xl border border-white/10 bg-[#131E30] p-5"
            >

              <summary className="cursor-pointer font-semibold text-slate-100">
                {faq.question}
              </summary>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {faq.answer}
              </p>

            </details>

          ))}

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="rounded-3xl border border-teal-400/20 bg-gradient-to-br from-teal-400/10 to-[#131E30] px-6 py-16 text-center">

          <h2 className="text-4xl font-bold tracking-tight">
            Ready to rethink your AI spend?
          </h2>

          <p className="mx-auto mt-5 max-w-lg leading-relaxed text-slate-300">
            Discover what your workloads could cost with
            smarter model and infrastructure choices.
          </p>

          <Link
            href="/optimizer"
            className="mt-8 inline-block rounded-xl bg-teal-400 px-8 py-4 font-bold text-slate-950 transition hover:bg-teal-300"
          >
            Calculate my savings {"\u2192"}
          </Link>

        </div>

      </section>

      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8">

          <span className="text-xl font-bold">
            token<span className="text-teal-400">wise.</span>
          </span>

          <p className="text-sm text-slate-400">
            Built for smarter AI infrastructure spending.
          </p>

          <p className="text-sm text-slate-400">
            {"\u00A9"} 2026 TokenWise
          </p>

        </div>

      </footer>

    </main>
  );
}