import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CredibilityStrip } from "../components/solutions/credibility-strip";
import { SiteShell } from "../components/site-shell";
import { siteName } from "../site";

const title = "ForeScore: ZIP-Level Mortgage Default and Prepayment Risk";
const description =
  "Credit score measures the borrower. ForeScore measures the place: forward-looking default and prepayment scores by ZIP code and origination month.";

export const metadata: Metadata = {
  title: { absolute: `${title} · UFA` },
  description,
  keywords: ["ForeScore", "mortgage default risk", "prepayment risk", "ZIP code risk", "location risk", "mortgage analytics"],
  alternates: { canonical: "/forescore" },
  openGraph: { type: "website", url: "/forescore", siteName, locale: "en_US", title, description },
};

const section = "mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28";
const briefing = "https://calendly.com/capozza-ufanet/30min";

const facts = [
  { figure: "ZIP × month", label: "Scores for each ZIP code and origination month" },
  { figure: "100 million", label: "Observations behind the data" },
  { figure: "Quarterly", label: "Updated every quarter" },
  { figure: "30 years", label: "Forecast across the full mortgage horizon" },
];

const measures = [
  {
    title: "ForeScore Default",
    body: "Quantifies how place affects the probability that loans in a given location will default in the future.",
    applications: ["Credit risk assessment", "Whole-loan and RMBS valuation", "Expected credit loss and CECL estimation", "Portfolio risk monitoring"],
  },
  {
    title: "ForeScore Prepayment",
    body: "Measures how place influences the likelihood that borrowers will repay their loans ahead of schedule in the future.",
    applications: ["Mortgage cash-flow forecasting", "RMBS investment analysis", "Mortgage servicing rights valuation", "Portfolio duration management"],
  },
  {
    title: "Home value outlook",
    body: "Assesses future collateral values and local housing market trajectories using forward-looking economic intelligence.",
    applications: ["Collateral valuation", "Loss severity estimation", "Geographic concentration analysis", "Portfolio stress testing"],
  },
];

const readings = [
  { value: 80, label: "More favorable conditions", note: "20% more favorable than the historical average" },
  { value: 130, label: "Less favorable conditions", note: "30% less favorable than the historical average" },
];

const uses = [
  {
    title: "Portfolio concentration risk management",
    body: "Risk managers and chief credit officers map geographic exposure across their mortgage holdings, identifying concentrations in deteriorating markets before delinquencies surface and before regulators ask.",
  },
  {
    title: "Secondary market investment and MBS valuation",
    body: "Investors assess the geographic risk distribution of loan pools at the ZIP code level, adjusting default and prepayment assumptions by location for more accurate pool pricing and capital allocation.",
  },
  {
    title: "Loan servicing and portfolio surveillance",
    body: "Servicers use quarterly updates to identify the parts of their portfolio in markets where conditions are weakening, enabling proactive intervention before borrowers miss payments.",
  },
  {
    title: "Mortgage insurance",
    body: "Insurers assess the geographic concentration of their insured portfolio, supporting more accurate reserve estimation and more disciplined underwriting where local conditions are deteriorating.",
  },
];

const pipeline = [
  { title: "Economic, housing and demographic data", body: "Local inputs assembled at the ZIP code level." },
  { title: "Proprietary econometric model", body: "A model of local economies that forecasts conditions forward." },
  { title: "Regular update", body: "Inputs and forecasts refreshed every quarter." },
  { title: "ForeScores", body: "Forward-looking scores across the full 30-year mortgage horizon." },
];

const workflow = [
  { title: "Access", body: "Receive the quarterly ForeScore data file." },
  { title: "Match", body: "Join each loan on ZIP code and origination date." },
  { title: "Integrate", body: "Apply the scores in existing default, prepayment and pricing models." },
  { title: "Analyze", body: "Evaluate portfolio risk and performance by place." },
];

function Gauge({ value, label, note }: (typeof readings)[number]) {
  const position = ((value - 50) / 100) * 100;
  const left = Math.min(position, 50);
  return (
    <figure className="border border-line bg-card p-7 sm:p-8">
      <figcaption className="text-[11px] uppercase tracking-[0.16em] text-muted">{label}</figcaption>
      <p className="mt-5 font-serif text-6xl leading-none">{value}</p>
      <div className="relative mt-8 h-2 bg-line" aria-hidden="true">
        <div className="absolute inset-y-0 bg-accent" style={{ left: `${left}%`, width: `${Math.abs(position - 50)}%` }} />
        <div className="absolute -inset-y-2 left-1/2 w-px bg-foreground" />
        <div className="absolute -top-1.5 h-5 w-1 -translate-x-1/2 bg-accent" style={{ left: `${position}%` }} />
      </div>
      <div className="mt-3 flex justify-between font-mono text-xs text-muted" aria-hidden="true">
        <span>50</span>
        <span>100</span>
        <span>150</span>
      </div>
      <p className="mt-6 text-sm leading-6 text-muted">{note}</p>
    </figure>
  );
}

function Heatmap() {
  return (
    <figure className="mt-14 border border-line bg-white p-4 sm:p-8">
      <Image
        src="/insights/credit-scores-location-mortgage-risk/figure-1.png"
        width={1920}
        height={1638}
        alt="Heatmap of average realized default rates by credit score and ForeScore Default. Rates range from 0.2% for the highest credit scores in the most favorable places to 29% for the lowest credit scores in the least favorable places."
        sizes="(min-width: 1120px) 1056px, 100vw"
        className="mx-auto h-auto w-full max-w-3xl"
      />
    </figure>
  );
}

export default function ForeScorePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1120px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <p className="eyebrow uppercase text-muted">ForeScore</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <h1 className="font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4.25rem]">
            Credit score measures the borrower. <span className="italic text-muted">ForeScore measures the place.</span>
          </h1>
          <p className="text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
            Place is the evolving economic, housing and demographic environment that shapes both
            collateral value and borrower behavior throughout the life of a loan.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={briefing}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
          >
            Request a briefing
          </a>
          <Link
            href="/#lookup"
            className="inline-flex h-12 items-center border border-line px-5 text-sm transition-colors hover:border-foreground"
          >
            Look up a ZIP code
          </Link>
        </div>
      </section>

      <CredibilityStrip items={facts} label="ForeScore data" />

      <section className={section}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="eyebrow uppercase text-muted">The scores</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Where risk is headed, <span className="italic text-muted">not where it has been.</span>
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-muted lg:pt-14">
            <p>
              Most geographic risk tools are descriptive: they show where defaults and losses have
              historically been concentrated. ForeScore data are predictive. They forecast local
              economic conditions forward over the full remaining life of a mortgage loan.
            </p>
            <p>
              Scores are model-ready for each ZIP code and origination date. Scenarios such as the
              CCAR “severely adverse” scenario are also available.
            </p>
          </div>
        </div>
        <ol className="mt-14 grid border border-line lg:grid-cols-3">
          {measures.map((measure, index) => (
            <li
              key={measure.title}
              className="flex flex-col border-b border-line p-7 last:border-b-0 sm:p-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p className="font-mono text-xs text-muted">0{index + 1}</p>
              <h3 className="mt-4 font-serif text-3xl leading-tight">{measure.title}</h3>
              <p className="mt-4 text-base leading-7 text-muted">{measure.body}</p>
              <div className="mt-8 border-t border-line pt-5 lg:mt-auto lg:pt-6">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Key applications</p>
                <ul className="mt-4 space-y-2.5">
                  {measure.applications.map((application) => (
                    <li key={application} className="text-sm leading-6">
                      {application}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="theme-dark">
        <div className={`${section} grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16`}>
          <div>
            <p className="eyebrow uppercase text-accent">Reading the index</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Indexed around 100. <span className="italic text-muted">Ready for your model.</span>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-muted">
              <p>
                A ForeScore of 80 in a given ZIP indicates conditions 20% more favorable than the
                historical average. A score of 130 indicates conditions 30% less favorable.
              </p>
              <p>
                Apply the deviation from par to your existing risk estimates and your model reflects
                the future location risk your portfolio faces. Or incorporate the data directly into
                your model for fuller risk assessment. No software to license, no model rebuild.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {readings.map((reading) => (
              <Gauge key={reading.value} {...reading} />
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="eyebrow uppercase text-muted">The evidence</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Independent dimensions <span className="italic text-muted">of mortgage risk.</span>
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-muted lg:pt-14">
            <p>
              The test of any risk variable is whether it adds information beyond what you already
              measure. ForeScore does.
            </p>
            <p>
              The table cross-classifies realized default rates by borrower credit score and
              ForeScore across 47,000 mortgage originations, with defaults observed over seven
              years. Neither variable subsumes the other; each explains variation the other leaves
              unexplained.
            </p>
          </div>
        </div>

        <Heatmap />

        <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
          <div className="bg-background p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Weakest credit</p>
            <p className="mt-4 font-serif text-5xl leading-none">8% → 29%</p>
            <p className="mt-5 text-base leading-7 text-muted">
              Default rates for the lowest credit score group, from the most favorable places to the
              least favorable.
            </p>
          </div>
          <div className="bg-background p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Superprime</p>
            <p className="mt-4 font-serif text-5xl leading-none">0.2% → 4%</p>
            <p className="mt-5 text-base leading-7 text-muted">
              Even among borrowers who rarely default, place is a powerful discriminator. This is
              where ignoring place leads to the most consequential mispricing.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <p className="text-lg leading-8 text-muted">
            The commercial impact is measurable. In UFA’s analysis of more than 30 million mortgage
            loans, incorporating ForeScore improved pool valuation.
          </p>
          <dl className="grid grid-cols-2 gap-8">
            <div>
              <dt className="font-serif text-6xl leading-none text-accent sm:text-7xl">130 bps</dt>
              <dd className="mt-4 text-sm leading-6 text-muted">Baseline integration</dd>
            </div>
            <div>
              <dt className="font-serif text-6xl leading-none text-accent sm:text-7xl">380 bps</dt>
              <dd className="mt-4 text-sm leading-6 text-muted">Fuller model application</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="theme-dark">
        <div className={section}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow uppercase text-muted">ForeScore in practice</p>
              <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
                Local economic risk touches every stage of the mortgage lifecycle.
              </h2>
            </div>
            <Link
              href="/solutions"
              className="shrink-0 text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
            >
              Solutions by institution →
            </Link>
          </div>
          <ol className="mt-14 grid gap-px bg-line md:grid-cols-2">
            {uses.map((use, index) => (
              <li key={use.title} className="bg-background p-8 sm:p-10">
                <p className="font-mono text-xs text-accent">0{index + 1}</p>
                <h3 className="mt-5 font-serif text-2xl leading-tight sm:text-3xl">{use.title}</h3>
                <p className="mt-4 text-base leading-7 text-muted">{use.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <p className="eyebrow uppercase text-muted">How ForeScore is built</p>
        <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
          A proprietary econometric model <span className="italic text-muted">of local economies.</span>
        </h2>
        <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {pipeline.map((step, index) => (
            <li key={step.title} className="relative bg-background p-7 sm:p-8">
              <p className="font-mono text-xs text-muted">0{index + 1}</p>
              <h3 className={`mt-4 font-serif text-2xl leading-tight ${index === pipeline.length - 1 ? "text-accent" : ""}`}>
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
              {index < pipeline.length - 1 ? (
                <span aria-hidden="true" className="absolute right-6 top-7 hidden text-muted lg:block">
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line">
        <div className={`${section} grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow uppercase text-muted">Getting started</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              A quarterly data file. <span className="italic text-muted">No integration project.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-muted">
              ForeScore is delivered as ZIP-code-level scores that integrate directly into your
              existing models and systems.
            </p>
          </div>
          <ol className="border-t border-line">
            {workflow.map((step, index) => (
              <li key={step.title} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8">
                <span className="font-mono text-xs text-muted sm:pt-2">0{index + 1}</span>
                <div>
                  <h3 className="font-serif text-2xl">{step.title}</h3>
                  <p className="mt-2 text-base leading-7 text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-dark">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-28 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              See ForeScore on your portfolio.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted">
              First engagements begin with a methodology briefing and a sample analysis on a
              representative portfolio or loan pool. All engagements are confidential.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={briefing}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
            >
              Request a briefing
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center border border-line px-5 text-sm transition-colors hover:border-foreground"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
