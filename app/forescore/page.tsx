import katex from "katex";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IndexSlider } from "../components/forescore/index-slider";
import { IntegrationCalculator } from "../components/forescore/integration-calculator";
import { MeasureTabs } from "../components/forescore/measure-tabs";
import { Perspectives } from "../components/forescore/perspectives";
import { SectionNav } from "../components/forescore/section-nav";
import { CredibilityStrip } from "../components/solutions/credibility-strip";
import { SiteShell } from "../components/site-shell";
import { ZipLookup } from "../components/zip-lookup";
import { siteName } from "../site";

const title = "ForeScore: ZIP-Level Mortgage Default and Prepayment Indices";
const description =
  "Proprietary ZIP-level default and prepayment indices with life-of-loan, historical and prospective perspectives for institutional mortgage risk management.";

export const metadata: Metadata = {
  title: { absolute: `${title} · UFA` },
  description,
  keywords: [
    "ForeScore",
    "mortgage default risk",
    "prepayment risk",
    "ZIP code risk",
    "location risk",
    "mortgage analytics",
  ],
  alternates: { canonical: "/forescore" },
  openGraph: { type: "website", url: "/forescore", siteName, locale: "en_US", title, description },
};

const container = "mx-auto max-w-[1120px] px-5 sm:px-8";
const section = `${container} py-20 sm:py-28`;
const briefing = "https://calendly.com/capozza-ufanet/30min";
const study = "/insights/credit-scores-location-mortgage-risk";

const sections = [
  { id: "index", label: "Index" },
  { id: "measures", label: "Measures" },
  { id: "perspectives", label: "Perspectives" },
  { id: "integration", label: "Integration" },
  { id: "specifications", label: "Specifications" },
  { id: "evidence", label: "Research" },
  { id: "licensing", label: "Licensing" },
];

const facts = [
  { figure: "ZIP × month", label: "Scores for each ZIP code and origination month" },
  { figure: "Six outputs", label: "Default and prepayment across three perspectives" },
  { figure: "360 months", label: "Rolling origination coverage" },
  { figure: "30 years", label: "Forecast across the full mortgage horizon" },
];

const formula = katex.renderToString(
  String.raw`2.00\% \times 0.64 = 1.28\%`,
  { displayMode: true, throwOnError: false },
);

const workflow = [
  ["Match", "Match mortgage records by ZIP code and origination date."],
  ["Enrich", "Enrich existing datasets with ForeScore default and prepayment indices."],
  ["Apply", "Incorporate the appropriate analytical perspective into existing models and workflows."],
];

const specifications = [
  ["Asset class", "US residential mortgages"],
  ["Geographic granularity", "ZIP code"],
  ["Origination granularity", "Monthly"],
  ["Origination coverage", "Rolling 360 months"],
  ["Core risk measures", "Default and Prepayment"],
  ["Analytical perspectives", "Life of Loan, Historical, Prospective"],
  ["Outputs per ZIP and vintage", "Six index values"],
  ["Index baseline", "100%"],
  ["Forecast horizon", "Up to 30 years"],
  ["Update frequency", "Quarterly"],
  ["Scenario availability", "Baseline and CCAR severely adverse scenarios"],
  ["Delivery", "On-demand lookup and enterprise bulk data"],
  ["Delivery formats", "CSV and related tabular formats"],
];

const samplePreview = [
  ["90210", "2007-01", "229%", "232%", "64%", "53%", "53%", "32%"],
];

const dictionary = [
  ["ZIP code", "Geographic identifier"],
  ["Origination year", "Mortgage origination year"],
  ["Origination month", "Mortgage origination month"],
  ["Default — Life of Loan", "Life-of-loan geographic default index"],
  ["Default — Historical", "Historical geographic default index"],
  ["Default — Prospective", "Prospective geographic default index"],
  ["Prepayment — Life of Loan", "Life-of-loan geographic prepayment index"],
  ["Prepayment — Historical", "Historical geographic prepayment index"],
  ["Prepayment — Prospective", "Prospective geographic prepayment index"],
  ["Forecast vintage", "Applicable dataset release date"],
];

const licensing = [
  {
    title: "On-demand access",
    href: "#lookup",
    action: "Look up a ZIP code",
    rows: [
      ["Best for", "Individual analysis and product exploration"],
      ["Coverage", "Individual ZIP codes"],
      ["Access", "Web-based lookup"],
      ["Perspectives", "Life of Loan, Historical, Prospective"],
      ["Measures", "Default and Prepayment"],
    ],
  },
  {
    title: "Enterprise data licensing",
    href: "/contact",
    action: "Talk to us",
    rows: [
      ["Best for", "Institutional portfolios and proprietary risk models"],
      ["Coverage", "Comprehensive licensed datasets"],
      ["Access", "Bulk data delivery"],
      ["Coverage depth", "Historical and prospective coverage"],
      ["Measures", "Six indices per ZIP code and origination vintage"],
    ],
  },
];

const steps = [
  ["Briefing", "A methodology briefing with the UFA team."],
  ["Sample analysis", "A sample run against a representative portfolio or loan pool."],
  ["Match", "Join each loan on ZIP code and origination month."],
  ["Apply", "Incorporate the appropriate perspective into existing models."],
];

function Heading({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-16">
      <div>
        <p className="eyebrow uppercase text-muted">{eyebrow}</p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
          {title} {accent ? <span className="italic text-muted">{accent}</span> : null}
        </h2>
      </div>
      {children ? <div className="space-y-5 text-lg leading-8 text-muted">{children}</div> : null}
    </div>
  );
}

export default function ForeScorePage() {
  return (
    <SiteShell>
      <section id="overview" className={`${container} pb-16 pt-16 sm:pb-20 sm:pt-24`}>
        <p className="eyebrow uppercase text-muted">ForeScore®</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <h1 className="font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4rem]">
            Geographic intelligence <span className="italic text-muted">across the mortgage lifecycle.</span>
          </h1>
          <p className="text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
            Proprietary ZIP-level default and prepayment indices designed to complement institutional
            mortgage acquisition, modeling and portfolio risk management.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#specifications"
            className="inline-flex h-12 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
          >
            Request sample data
          </a>
          <a
            href="#index"
            className="inline-flex h-12 items-center border border-line px-5 text-sm transition-colors hover:border-foreground"
          >
            Explore ForeScore
          </a>
        </div>
        <div className="mt-14">
          <ZipLookup variant="product" />
        </div>
      </section>

      <SectionNav sections={sections} />

      <CredibilityStrip items={facts} label="ForeScore data" />

      <section id="index" className={`${section} scroll-mt-14`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow uppercase text-muted">Understanding ForeScore</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              A standardized measure <span className="italic text-muted">of geographic risk.</span>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-muted">
              <p>
                ForeScore expresses mortgage default and prepayment risk relative to a standardized
                baseline of 100%.
              </p>
              <p>
                Move the index, or select a row in the table, to see how a reading translates. The
                scale extends above 150% because observed scores can.
              </p>
            </div>
          </div>
          <IndexSlider />
        </div>
      </section>

      <section id="measures" className="theme-dark scroll-mt-14">
        <div className={section}>
          <Heading eyebrow="Two core risk indices" title="Default and prepayment" accent="intelligence.">
            <p>
              Each licensed file delivers both measures for every ZIP code and origination month,
              across life-of-loan, historical and prospective perspectives.
            </p>
          </Heading>
          <div className="mt-14">
            <MeasureTabs />
          </div>
        </div>
      </section>

      <section id="perspectives" className={`${section} scroll-mt-14`}>
        <Heading eyebrow="Three analytical perspectives" title="One dataset." accent="Three institutional applications.">
          <p>
            The same ZIP and origination vintage produces three views of geographic risk. Switch the
            tabs to see how the reading, applications and audience change.
          </p>
        </Heading>
        <div className="mt-14">
          <Perspectives />
        </div>
      </section>

      <section id="integration" className="theme-dark scroll-mt-14">
        <div className={section}>
          <Heading eyebrow="Model integration" title="Your models." accent="Enhanced with geographic intelligence.">
            <p>
              ForeScore provides standardized geographic default and prepayment indices that
              institutions incorporate into their existing analytical frameworks. UFA does not need
              to rebuild your model for standard delivery.
            </p>
          </Heading>
          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-3">
            {workflow.map(([step, body], index) => (
              <li key={step} className="bg-background p-7 sm:p-8">
                <p className="font-mono text-xs text-accent">0{index + 1}</p>
                <h3 className="mt-4 font-serif text-2xl">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <IntegrationCalculator formula={<div dangerouslySetInnerHTML={{ __html: formula }} />} />
          </div>
        </div>
      </section>

      <section id="specifications" className={`${section} scroll-mt-14`}>
        <Heading eyebrow="Data specifications" title="Institutional-grade" accent="mortgage intelligence.">
          <p>
            What institutions receive when they license ForeScore: the keys, the six outputs and the
            delivery model.
          </p>
        </Heading>
        <div className="mt-14 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <table className="w-full min-w-0 border-t border-line text-left">
            <caption className="sr-only">ForeScore data specifications</caption>
            <tbody>
              {specifications.map(([label, value]) => (
                <tr key={label} className="border-b border-line">
                  <th
                    scope="row"
                    className="w-[42%] py-4 pr-6 align-top text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
                  >
                    {label}
                  </th>
                  <td className="py-4 text-sm leading-6">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <aside className="min-w-0 self-start overflow-hidden border border-line bg-card lg:sticky lg:top-36">
            <div className="border-b border-line p-6 sm:p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Sample dataset preview</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight">ZIP 90210 · January 2007</h3>
              <div className="mt-6 overflow-x-auto">
                <table className="w-max min-w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-line text-[10px] uppercase tracking-[0.1em] text-muted">
                      {["ZIP", "Orig.", "Def LOL", "Def Hist.", "Def Prosp.", "Prep LOL", "Prep Hist.", "Prep Prosp."].map(
                        (label) => (
                          <th key={label} scope="col" className="px-2 py-2 font-medium">
                            {label}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {samplePreview.map((row) => (
                      <tr key={row.join("-")}>
                        {row.map((cell, index) => (
                          <td key={`${index}-${cell}`} className="px-2 py-2 font-mono">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-muted">Sample extract · 12 rows · 2026Q4</p>
              <div className="mt-6 grid gap-2">
                <a
                  href="/forescore/forescore-sample.csv"
                  download
                  className="inline-flex h-11 items-center justify-between bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
                >
                  Download sample dataset <span className="font-mono text-xs">CSV ↓</span>
                </a>
                <a
                  href="/forescore/forescore-data-dictionary.csv"
                  download
                  className="inline-flex h-11 items-center justify-between border border-line bg-background px-4 text-sm transition-colors hover:border-foreground"
                >
                  View data dictionary <span className="font-mono text-xs">CSV ↓</span>
                </a>
              </div>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Data dictionary</p>
              <dl className="mt-4 divide-y divide-line">
                {dictionary.map(([field, meaning]) => (
                  <div key={field} className="py-3">
                    <dt className="text-sm">{field}</dt>
                    <dd className="mt-1 text-xs leading-5 text-muted">{meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section id="evidence" className="theme-dark scroll-mt-14">
        <div className={section}>
          <Heading eyebrow="Research and methodology" title="Independent dimensions" accent="of mortgage risk.">
            <p>
              Across a random sample of 47,000 mortgage originations, grouped by credit score and
              ForeScore and observed for seven years, neither variable subsumes the other.
            </p>
          </Heading>
          <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <figure className="bg-white p-4 sm:p-8">
              <Image
                src="/insights/credit-scores-location-mortgage-risk/figure-1.png"
                width={1920}
                height={1638}
                alt="Heatmap of average realized default rates by credit score and ForeScore Default."
                sizes="(min-width: 1024px) 580px, 100vw"
                className="h-auto w-full"
              />
            </figure>
            <div className="grid bg-background">
              <dl className="grid grid-cols-2 border-b border-line">
                <div className="border-r border-line p-6 sm:p-8">
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Weakest credit</dt>
                  <dd className="mt-3 whitespace-nowrap font-serif text-3xl leading-none xl:text-4xl">8% → 29%</dd>
                </div>
                <div className="p-6 sm:p-8">
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Superprime</dt>
                  <dd className="mt-3 whitespace-nowrap font-serif text-3xl leading-none xl:text-4xl">0.2% → 4%</dd>
                </div>
              </dl>
              <dl className="grid grid-cols-2 border-b border-line">
                <div className="border-r border-line p-6 sm:p-8">
                  <dt className="font-serif text-5xl leading-none text-accent">130 bps</dt>
                  <dd className="mt-3 text-sm leading-6 text-muted">Pool valuation, baseline integration</dd>
                </div>
                <div className="p-6 sm:p-8">
                  <dt className="font-serif text-5xl leading-none text-accent">380 bps</dt>
                  <dd className="mt-3 text-sm leading-6 text-muted">Pool valuation, fuller application</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-x-6 gap-y-3 p-6 text-sm sm:p-8">
                <Link href={study} className="underline decoration-line underline-offset-4 hover:decoration-foreground">
                  Read the study →
                </Link>
                <Link href="/research" className="underline decoration-line underline-offset-4 hover:decoration-foreground">
                  All research →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="licensing" className={`${section} scroll-mt-14`}>
        <Heading eyebrow="Enterprise data licensing" title="From a single ZIP code" accent="to your entire portfolio.">
          <p>
            Standard delivery is a licensed data file that institutions join to their own tapes.
            Customized portfolio valuation and client-specific model development remain private
            institutional discussions, not the default engagement.
          </p>
        </Heading>
        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2">
          {licensing.map((option, index) => (
            <article
              key={option.title}
              className={`flex flex-col p-7 sm:p-10 ${index ? "bg-card" : "bg-background"}`}
            >
              <h3 className="font-serif text-3xl leading-tight">{option.title}</h3>
              <dl className="mt-8 flex-1 divide-y divide-line border-y border-line">
                {option.rows.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 py-3">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{label}</dt>
                    <dd className="text-sm leading-6">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={option.href}
                className="mt-8 self-start text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
              >
                {option.action} →
              </Link>
            </article>
          ))}
        </div>
        <ol className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([step, body], index) => (
            <li key={step} className="bg-background p-7">
              <p className="font-mono text-xs text-muted">0{index + 1}</p>
              <h3 className="mt-4 font-serif text-2xl">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </li>
          ))}
        </ol>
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
