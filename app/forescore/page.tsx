import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: "ForeScore",
  description:
    "ZIP-level default, prepayment and home-value forecasts for the life of a mortgage.",
};

const workflow = [
  { index: "01", title: "Access", body: "Obtain ForeScore data." },
  { index: "02", title: "Match", body: "Match by ZIP code and origination date." },
  { index: "03", title: "Integrate", body: "Incorporate risk indices into existing models." },
  { index: "04", title: "Analyze", body: "Evaluate portfolio risk and performance." },
];

const specification = [
  { label: "Geography", value: "ZIP code" },
  { label: "Vintage", value: "Loan origination date" },
  { label: "Horizon", value: "30 years" },
  { label: "Measures", value: "Default, prepayment, and home value" },
  { label: "Index base", value: "100" },
];

const reading = [
  { label: "Default risk", value: "118" },
  { label: "Prepayment risk", value: "86" },
  { label: "Home value outlook", value: "94" },
];

const measures = [
  {
    index: "01",
    title: "Default risk",
    body: "Anticipate geographic differences in mortgage default risk across loan vintages, housing markets and economic cycles.",
    applications: [
      "Credit risk assessment",
      "Whole-loan and RMBS valuation",
      "Expected credit loss and CECL estimation",
      "Portfolio risk monitoring",
    ],
  },
  {
    index: "02",
    title: "Prepayment risk",
    body: "Forecast location-specific mortgage prepayment behavior and its implications for portfolio cash flows, investment returns and duration.",
    applications: [
      "Mortgage cash-flow forecasting",
      "RMBS investment analysis",
      "Mortgage servicing rights valuation",
      "Portfolio duration management",
    ],
  },
  {
    index: "03",
    title: "Home value outlook",
    body: "Assess future collateral values and local housing market trajectories using forward-looking economic intelligence.",
    applications: [
      "Collateral valuation",
      "Loss severity estimation",
      "Geographic concentration analysis",
      "Portfolio stress testing",
    ],
  },
];

export default function ForeScorePage() {
  return (
    <SiteShell>
      <article className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
          ForeScore
        </p>
        <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.1] tracking-[0.004em] text-balance sm:text-5xl">
          Forward-looking intelligence for the life of every mortgage.
        </h1>
        <div className="mt-8 max-w-2xl space-y-4 text-lg leading-8 text-muted">
          <p>
            ForeScore quantifies location-specific mortgage risk at the ZIP code level,
            differentiated by loan origination date and extending across the full 30-year life
            of a mortgage.
          </p>
          <p>
            Employment shocks, housing supply, migration patterns and home price cycles vary
            significantly across local markets. Historical data reveals where risk has been.
            ForeScore predicts where it is going.
          </p>
        </div>
        <ol className="mt-14 grid border border-line lg:grid-cols-3">
          {measures.map((measure) => (
            <li
              key={measure.index}
              className="flex flex-col border-b border-line p-7 last:border-b-0 sm:p-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p className="font-mono text-xs text-muted">{measure.index}</p>
              <h2 className="mt-4 font-serif text-3xl tracking-tight">{measure.title}</h2>
              <p className="mt-4 text-base leading-7 text-muted">{measure.body}</p>
              <div className="mt-8 border-t border-line pt-5 lg:mt-auto lg:pt-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  Key applications
                </p>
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

        <div className="mt-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            Model integration
          </p>
          <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.12] tracking-[0.004em]">
            Four steps from a data feed to a portfolio view.
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step) => (
              <li key={step.index} className="border border-line p-7">
                <p className="font-mono text-xs text-muted">{step.index}</p>
                <h3 className="mt-4 font-serif text-2xl tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 grid gap-12 border-t border-line pt-16 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl tracking-tight">How a loan is matched</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Each loan is joined on two keys: ZIP code and origination date. The match
              returns life-of-loan series for default, prepayment, and home value, each
              indexed to 100. Those series sit beside FICO, LTV, and DTI in the model the
              institution already runs.
            </p>
            <dl className="mt-8 border-t border-line">
              {specification.map((item) => (
                <div key={item.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-6">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="border border-line bg-card p-7 sm:p-8">
            <figcaption className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Illustrative reading
            </figcaption>
            <p className="mt-4 font-mono text-xs text-muted">48104 · March 2006</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Not a live score. Live indices are licensed. A loan from this ZIP and vintage
              would carry the three readings below into the existing credit model.
            </p>
            <dl className="mt-8 space-y-5">
              {reading.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between border-b border-line pb-3">
                  <dt className="text-sm">{item.label}</dt>
                  <dd className="font-serif text-3xl leading-none">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-muted">Index base 100 · Life of loan</p>
          </figure>
        </div>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/#lookup"
            className="inline-flex h-12 items-center justify-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
          >
            Look up a ZIP code
          </Link>
          <Link
            href="/contact"
            className="inline-flex text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
          >
            Talk to us
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
