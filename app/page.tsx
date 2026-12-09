import Image from "next/image";
import Link from "next/link";
import { DefaultMap } from "./components/default-map";
import { MeasureMark } from "./components/measure-mark";
import { SampleReading } from "./components/sample-reading";
import { SiteShell } from "./components/site-shell";
import { StateTicker } from "./components/state-ticker";
import { SolutionIcon } from "./components/solution-icon";
import { ZipLookup } from "./components/zip-lookup";
import { insights } from "./data/insights";
import { solutions } from "./data/solutions";

const comparison = [
  ["Borrower & collateral", "Location & economic outlook"],
  ["FICO, LTV and DTI", "Local economic and housing forecasts"],
  ["Borrower-level credit assessment", "Forward-looking geographic risk"],
];

const accessRows = [
  "Best for",
  "Coverage",
  "Delivery",
  "Perspectives",
  "Use",
] as const;

const accessOptions = [
  {
    title: "On-demand access",
    href: "/forescore#lookup",
    action: "Explore ForeScore",
    values: [
      "Explore ForeScore for individual ZIP codes and origination vintages.",
      "Individual ZIP lookup",
      "Default and prepayment indices",
      "Three analytical perspectives",
      "Targeted mortgage analysis",
    ],
  },
  {
    title: "Enterprise data licensing",
    href: "/forescore#specifications",
    action: "Request sample data",
    values: [
      "Access ForeScore datasets for institution-wide mortgage analysis.",
      "Bulk data delivery",
      "Default and prepayment datasets",
      "Life of Loan, Historical and Prospective",
      "Integration into existing institutional models",
    ],
  },
] as const;

const riskIndices = [
  {
    mark: "default" as const,
    title: "Default Risk",
    body: "Assess geographic differences in mortgage credit performance.",
  },
  {
    mark: "prepayment" as const,
    title: "Prepayment Risk",
    body: "Assess geographic differences in mortgage repayment behavior.",
  },
];

const perspectives = [
  {
    index: "01",
    title: "Life of Loan",
    use: "Mortgage acquisitions",
    body: "Evaluate geographic risk when acquiring mortgages and loan pools.",
  },
  {
    index: "02",
    title: "Historical",
    use: "Model development",
    body: "Incorporate historical geographic intelligence into existing analytical models.",
  },
  {
    index: "03",
    title: "Prospective",
    use: "Portfolio risk management",
    body: "Assess forward-looking risk across existing mortgage exposures.",
  },
];

const record = [
  {
    year: "1990",
    title: "Research-driven foundation",
    body: "UFA founded on academic research in mortgage finance.",
  },
  {
    year: "2006",
    title: "Institutional adoption",
    body: "ForeScore integrated into Fitch Ratings’ mortgage risk analytics.",
  },
  {
    year: "Today",
    title: "Mortgage risk intelligence",
    body: "Forward-looking geographic intelligence for institutional portfolios.",
  },
];

const [study, ...recentInsights] = insights;

const evidence = [
  { label: "Sample", value: "47,000 randomly sampled mortgage originations" },
  { label: "Method", value: "25 groups by average credit score and ForeScore" },
  { label: "Observed", value: "Realized defaults over the following seven years" },
];

const scale = [
  { figure: "100M+", label: "Predictive risk scores" },
  { figure: "30 Years", label: "Forecast horizon" },
  { figure: "ZIP-Level", label: "Geographic precision" },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1120px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <p className="eyebrow uppercase text-muted">
          ForeScore · location risk
        </p>
        <h1 className="mt-6 max-w-[11em] font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:max-w-none sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
          See the next credit cycle
          <br />
          <span className="italic">before it hits your portfolio.</span>
        </h1>
        <div className="mt-12 grid items-stretch gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
          <div>
            <p className="max-w-xl text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
              ZIP-level default and prepayment indices for every loan —
              built on 35 years of mortgage research.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#lookup"
                className="inline-flex h-12 items-center justify-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
              >
                Look up a ZIP code
              </a>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center border border-line bg-transparent px-5 text-sm font-medium transition-colors hover:border-foreground"
              >
                Talk to us
              </Link>
            </div>
            <div className="mt-12 border-t border-line pt-8 lg:mt-14">
              <dl className="grid grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-8">
                {scale.map((item) => (
                  <div key={item.figure}>
                    <dt className="font-serif text-[1.65rem] leading-none tracking-[-0.02em] sm:text-4xl">
                      {item.figure}
                    </dt>
                    <dd className="mt-3 max-w-[12rem] text-sm leading-5 text-muted">{item.label}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 max-w-md text-sm leading-6 text-muted">
                Supporting Fitch Ratings’ mortgage credit risk analytics since 2006.
              </p>
            </div>
          </div>
          <SampleReading />
        </div>
        <div className="mt-14 sm:mt-16">
          <ZipLookup />
        </div>
      </section>

      <section id="advantage" className="theme-dark">
        <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28 lg:py-40">
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-[600px]">
              <p className="eyebrow uppercase text-muted">
                The ForeScore advantage
              </p>
              <h2 className="mt-5 font-serif text-5xl leading-[1.12] tracking-[0.004em] sm:text-[3.5rem]">
                Your model knows
                <br />
                the borrower.
                <span className="mt-3 block italic text-muted">
                  ForeScore knows
                  <br />
                  the market.
                </span>
              </h2>
              <div className="mt-8 space-y-4 text-lg leading-[1.7] text-muted lg:text-xl lg:leading-[1.6]">
                <p>
                  Traditional credit metrics assess the borrower. ForeScore adds forward-looking
                  intelligence on local economic conditions, housing markets and geographic risk.
                </p>
                <p>Together, they provide a more complete view of mortgage performance.</p>
              </div>
            </div>
            <div className="border border-line">
              <div className="grid grid-cols-2 border-b border-line">
                <p className="px-5 py-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted sm:px-6">
                  Traditional underwriting
                </p>
                <p className="border-l border-line bg-card px-5 py-4 text-[11px] font-medium uppercase tracking-[0.16em] sm:px-6">
                  ForeScore intelligence
                </p>
              </div>
              {comparison.map(([traditional, forescore], index) => (
                <div
                  key={traditional}
                  className={`grid grid-cols-2 ${index === comparison.length - 1 ? "" : "border-b border-line"}`}
                >
                  <p className="px-5 py-5 text-sm leading-6 sm:px-6">{traditional}</p>
                  <p className="border-l border-line bg-card px-5 py-5 text-sm leading-6 sm:px-6">
                    {forescore}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="map">
        <div className="mx-auto max-w-[1120px] px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-40">
          <p className="eyebrow uppercase text-muted">
            Default outlook
          </p>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl lg:text-[3.5rem]">
              Where default risk sits.
            </h2>
            <p className="max-w-md text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6] lg:justify-self-end">
              ForeScore default by state, indexed to 100. Color runs from very low, below
              70, to very high, 150 and above.
            </p>
          </div>
          <DefaultMap />
          <aside
            aria-labelledby="evidence-heading"
            className="mt-6 grid border border-line lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
          >
            <div className="theme-dark flex flex-col justify-between gap-10 p-7 sm:p-10">
              <p className="eyebrow uppercase text-muted">Research-backed intelligence</p>
              <div>
                <p className="font-serif text-[6.5rem] leading-[0.85] tracking-[-0.02em] text-accent sm:text-[8.5rem]">
                  5×
                </p>
                <p className="mt-5 max-w-[16rem] text-[11px] font-medium uppercase tracking-[0.16em]">
                  Observed default risk differentiation
                </p>
              </div>
            </div>
            <div className="p-7 sm:p-10">
              <h3
                id="evidence-heading"
                className="font-serif text-3xl leading-[1.15] tracking-tight text-balance sm:text-4xl"
              >
                Similar credit profiles. <span className="italic text-muted">Different mortgage outcomes.</span>
              </h3>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                Research indicates that geographic differences can materially influence mortgage
                default risk, even among borrowers within comparable credit-score groups.
              </p>
              <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
                {evidence.map((item) => (
                  <div key={item.label} className="bg-background p-5">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-sm leading-6">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href={`/insights/${study.slug}`}
                  className="group/cta inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium underline decoration-line underline-offset-4 hover:decoration-foreground"
                >
                  Explore the research
                  <span aria-hidden="true" className="transition-transform group-hover/cta:translate-x-1">
                    →
                  </span>
                </Link>
                <p className="max-w-xs text-xs leading-5 text-muted sm:text-right">
                  Source: UFA, <cite className="not-italic">“{study.title}”</cite>
                </p>
              </div>
            </div>
          </aside>
        </div>
        <StateTicker />
      </section>

      <section id="measures" className="theme-dark">
        <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28 lg:py-40">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="eyebrow uppercase text-muted">ForeScore intelligence</p>
              <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl lg:text-[3.5rem]">
                Two risk indices.
                <span className="block italic text-muted">Three analytical perspectives.</span>
              </h2>
            </div>
            <Link
              href="/forescore"
              className="group/cta inline-flex h-12 items-center gap-3 self-start border border-foreground/40 px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background lg:self-end"
            >
              Explore ForeScore
              <span aria-hidden="true" className="transition-transform group-hover/cta:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <ol className="mt-16 grid gap-10 md:grid-cols-2 md:gap-8">
            {riskIndices.map((measure) => (
              <li key={measure.title} className="group flex flex-col">
                <div className="overflow-hidden border border-line bg-[radial-gradient(120%_90%_at_80%_0%,#262626_0%,#0a0a0a_70%)] px-4 pb-3 pt-5 transition-colors duration-300 group-hover:border-foreground/40">
                  <MeasureMark kind={measure.mark} />
                </div>
                <h3 className="mt-7 font-serif text-[1.75rem] leading-tight tracking-tight lg:text-[2rem]">
                  {measure.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-7 text-muted">{measure.body}</p>
              </li>
            ))}
          </ol>

          <ol className="mt-16 grid gap-px border border-line bg-line md:grid-cols-3">
            {perspectives.map((item) => (
              <li key={item.title} className="bg-background p-7 sm:p-8">
                <p className="font-mono text-xs text-accent">
                  {item.index} · {item.title}
                </p>
                <h3 className="mt-5 font-serif text-2xl leading-tight">{item.use}</h3>
                <p className="mt-3 text-base leading-7 text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="proof">
        <div className="mx-auto max-w-[1120px] px-5 pt-20 sm:px-8 sm:pt-28 lg:pt-40">
          <p className="eyebrow uppercase text-muted">
            Our track record
          </p>
          <div className="mt-6 grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
            <h2 className="font-serif text-5xl leading-[1.04] tracking-[0.004em] sm:text-7xl lg:text-[5.25rem]">
              Decades of research.
              <span className="block italic text-muted">Institutional trust.</span>
            </h2>
            <Link
              href="/research"
              className="group/cta inline-flex h-12 items-center gap-3 self-start border border-foreground/40 px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background lg:mb-3 lg:self-end"
            >
              Explore Our Research
              <span aria-hidden="true" className="transition-transform group-hover/cta:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="relative mt-16 sm:mt-20 lg:mt-24">
          <div className="absolute inset-x-0 top-0 hidden h-px bg-foreground sm:block" aria-hidden="true" />
          <ol className="mx-auto grid max-w-[1120px] gap-10 px-5 sm:grid-cols-3 sm:gap-8 sm:px-8">
            {record.map((item, index) => (
              <li key={item.year} className="relative border-t border-foreground pt-8 sm:border-t-0 sm:pt-12">
                <span
                  className={`absolute -top-[5px] left-0 hidden h-2.5 w-2.5 sm:block ${
                    index === record.length - 1 ? "bg-[#D97706]" : "bg-foreground"
                  }`}
                  aria-hidden="true"
                />
                <p className="font-serif text-6xl leading-none tracking-[0.004em] lg:text-[5.5rem]">
                  {item.year}
                </p>
                <h3 className="mt-8 text-[11px] font-medium uppercase tracking-[0.18em]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xs text-base leading-7 text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:pb-40">
          <figure className="grid border border-line lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <figcaption className="border-b border-line p-7 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="eyebrow uppercase text-muted">
                Fitch Ratings
              </p>
              <h3 className="mt-5 font-serif text-3xl leading-[1.15] tracking-tight text-balance sm:text-4xl">
                Embedded in Fitch Ratings.
              </h3>
              <div className="mt-6 space-y-4 text-base leading-7 text-muted">
                <p>
                  Through its collaboration with Fitch Ratings, ForeScore was developed to
                  provide standardized metrics that their life-of-loan default model demanded.
                </p>
                <p>
                  That relationship shaped the product — translating three decades of mortgage
                  research into a practical metric for measuring the local economic components
                  of future mortgage risk.
                </p>
                <p>It is now available to institutional investors for the first time.</p>
              </div>
            </figcaption>
            <blockquote className="flex flex-col justify-between bg-foreground px-7 py-8 text-background sm:px-10 sm:py-10 lg:px-12 lg:py-12">
              <p className="font-serif text-[1.55rem] italic leading-[1.38] tracking-[-0.02em] text-balance sm:text-[1.8rem]">
                “UFA has been a strategic partner to Fitch Ratings for over 20 years. In
                addition to providing ForeScores for default, they have consistently
                demonstrated transparency and a solutions-oriented approach. Their insights
                have helped inform our responses to residential mortgage market changes.”
              </p>
              <footer className="mt-10 border-t border-background/20 pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em]">G. Bailey</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-background/55">
                  Fitch Ratings
                </p>
              </footer>
            </blockquote>
          </figure>
        </div>
      </section>

      <section id="insights" className="border-t border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28 lg:py-40">
          <p className="eyebrow uppercase text-muted">Insights</p>
          <div className="mt-5 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <h2 className="max-w-2xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl lg:text-[3.5rem]">
              Market intelligence <span className="italic text-muted">on local mortgage risk.</span>
            </h2>
            <Link
              href="/insights"
              className="group/cta inline-flex h-12 items-center gap-3 self-start border border-foreground/40 px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background lg:self-end"
            >
              All insights
              <span aria-hidden="true" className="transition-transform group-hover/cta:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
            <Link
              href={`/insights/${study.slug}`}
              className="group grid gap-8 bg-background p-7 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center"
            >
              <div className="overflow-hidden border border-line bg-white p-3">
                <Image
                  src={study.thumbnail.src}
                  width={study.thumbnail.width}
                  height={study.thumbnail.height}
                  alt=""
                  sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 100vw"
                  className="aspect-[6/5] h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  Featured · {study.kind}
                </p>
                <h3 className="mt-4 font-serif text-3xl leading-[1.15] tracking-tight text-balance">
                  {study.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-muted">{study.summary}</p>
                <span className="mt-7 inline-flex h-11 items-center gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors group-hover:bg-foreground/80">
                  Read the insight <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
            <ul className="grid gap-px bg-line">
              {recentInsights.slice(0, 2).map((entry) => (
                <li key={entry.slug} className="bg-background">
                  <Link
                    href={`/insights/${entry.slug}`}
                    className="group flex h-full flex-col p-7 transition-colors hover:bg-card sm:p-8"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                      {entry.kind}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight">{entry.title}</h3>
                    <p className="mt-auto flex items-center justify-between pt-6 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                      <span>{[entry.date, `${entry.minutes} min read`].filter(Boolean).join(" · ")}</span>
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="clients" className="theme-dark">
        <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28 lg:py-40">
          <p className="eyebrow uppercase text-muted">
            Institutional solutions
          </p>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl lg:text-[3.5rem]">
              Built for institutions that manage mortgage risk.
            </h2>
            <p className="max-w-md text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6] lg:justify-self-end">
              From individual loan acquisitions to multibillion-dollar portfolios, ForeScore
              delivers forward-looking geographic intelligence across the residential mortgage
              investment lifecycle.
            </p>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="group flex h-full flex-col border border-line bg-background p-7 transition duration-200 hover:border-foreground hover:bg-card motion-safe:hover:-translate-y-0.5"
                >
                  <SolutionIcon slug={solution.slug} />
                  <h3 className="mt-6 font-serif text-2xl leading-tight tracking-tight">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-muted">{solution.body}</p>
                  <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    Key applications
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {solution.applications.map((application) => (
                      <li key={application} className="text-sm leading-6">
                        {application}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 text-sm underline decoration-line underline-offset-4 group-hover:decoration-foreground">
                    View solution
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="access">
        <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28 lg:py-40">
          <p className="eyebrow uppercase text-muted">
            Flexible data access
          </p>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl lg:text-[3.5rem]">
              From a single ZIP code to your entire portfolio.
            </h2>
            <p className="max-w-md text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6] lg:justify-self-end">
              Access ForeScore through individual geographic queries or enterprise data
              licensing designed around your institution&apos;s analytical requirements.
            </p>
          </div>

          <div className="mt-14 hidden border border-line md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                On-demand access compared with enterprise data licensing
              </caption>
              <thead>
                <tr>
                  <th className="w-[24%] border-b border-line p-6" scope="col">
                    <span className="sr-only">Comparison</span>
                  </th>
                  {accessOptions.map((option) => (
                    <th
                      key={option.title}
                      scope="col"
                      className="border-b border-l border-line p-6 align-bottom font-normal last:bg-card"
                    >
                      <span className="block font-serif text-2xl tracking-tight text-foreground">
                        {option.title}
                      </span>
                      <Link
                        href={option.href}
                        className="mt-4 inline-flex text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
                      >
                        {option.action}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {accessRows.map((label, index) => (
                  <tr key={label}>
                    <th
                      scope="row"
                      className="border-t border-line px-6 py-5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted"
                    >
                      {label}
                    </th>
                    {accessOptions.map((option) => (
                      <td
                        key={option.title}
                        className="border-t border-l border-line px-6 py-5 text-sm leading-6 last:bg-card"
                      >
                        {option.values[index]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid gap-4 md:hidden">
            {accessOptions.map((option) => (
              <article
                key={option.title}
                className="border border-line p-7 last:bg-card"
              >
                <h3 className="font-serif text-2xl tracking-tight">{option.title}</h3>
                <dl className="mt-6 space-y-5">
                  {accessRows.map((label, index) => (
                    <div key={label}>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                        {label}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-6">{option.values[index]}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={option.href}
                  className="mt-8 inline-flex text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
                >
                  {option.action}
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section className="theme-dark">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-28 lg:py-40 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[0.004em] sm:text-6xl">
              What risks are hidden in your portfolio?
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
              Discover what ForeScore can reveal about your mortgage exposure.
            </p>
          </div>
          <Link
            href="/forescore#specifications"
            className="inline-flex h-12 shrink-0 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
          >
            Request Sample Data
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
