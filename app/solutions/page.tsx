import type { Metadata } from "next";
import Link from "next/link";
import { CredibilityStrip } from "../components/solutions/credibility-strip";
import { SiteShell } from "../components/site-shell";
import { SolutionIcon } from "../components/solution-icon";
import { solutions } from "../data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "ForeScore geographic mortgage risk intelligence for credit funds, whole-loan buyers, banks, RMBS platforms, insurers, servicers, rating agencies and regulators.",
};

export default function SolutionsPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1120px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <p className="eyebrow uppercase text-muted">Institutional solutions</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <h1 className="font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4.25rem]">
            Built for institutions that manage mortgage risk.
          </h1>
          <p className="text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
            From individual loan acquisitions to multibillion-dollar portfolios, ForeScore delivers
            forward-looking geographic intelligence across the residential mortgage investment
            lifecycle.
          </p>
        </div>
      </section>

      <CredibilityStrip />

      <section className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28">
        <ol className="border-b border-line">
          {solutions.map((solution, index) => (
            <li key={solution.slug} className="border-t border-line">
              <Link
                href={`/solutions/${solution.slug}`}
                className="group grid gap-6 py-10 transition-colors sm:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-10"
              >
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
                <div>
                  <span className="flex items-center gap-3 text-muted">
                    <SolutionIcon slug={solution.slug} />
                    <span className="text-[11px] uppercase tracking-[0.16em]">{solution.value}</span>
                  </span>
                  <h2 className="mt-4 font-serif text-3xl leading-tight transition-colors sm:text-4xl">
                    {solution.title}
                  </h2>
                  <p className="mt-3 max-w-lg text-base leading-7 text-muted">{solution.body}</p>
                </div>
                <ul className="flex flex-wrap gap-2 sm:col-start-2 lg:col-start-auto">
                  {solution.uses.map((use) => (
                    <li key={use.title} className="border border-line px-3 py-1.5 text-xs">
                      {use.title}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex h-12 w-12 items-center justify-center border border-line transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background sm:col-start-2 lg:col-start-auto">
                  <span aria-hidden="true">→</span>
                  <span className="sr-only">View {solution.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="theme-dark">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-28 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Find the right view of your mortgage exposure.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-muted">
              Tell us about your institution and the decisions you want ForeScore to inform.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 shrink-0 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
          >
            Request a Sample Analysis
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
