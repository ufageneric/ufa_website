import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CredibilityStrip } from "../../components/solutions/credibility-strip";
import { HeroVisual } from "../../components/solutions/hero-visual";
import { Practice } from "../../components/solutions/practice";
import { SiteShell } from "../../components/site-shell";
import { SolutionIcon } from "../../components/solution-icon";
import { getSolution, solutions } from "../../data/solutions";

export const instant = false;

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.lead[0],
  };
}

const container = "mx-auto max-w-[1120px] px-5 sm:px-8";
const section = `${container} py-20 sm:py-28 lg:py-32`;
const heading = "font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl";

function external(href: string) {
  return href.startsWith("http");
}

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform group-hover/cta:translate-x-1">
      →
    </span>
  );
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  const others = solutions.filter((entry) => entry.slug !== solution.slug);

  return (
    <SiteShell>
      <section className={`${container} pb-20 pt-10 sm:pb-24 sm:pt-12`}>
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/solutions" className="hover:text-foreground">
                Solutions
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {solution.title}
            </li>
          </ol>
        </nav>
        <div className="mt-14 grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-3 uppercase text-muted">
              <SolutionIcon slug={solution.slug} />
              {solution.eyebrow}
            </p>
            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[3.4rem]">
              {solution.headline[0]}
              <span className="block italic text-muted">{solution.headline[1]}</span>
            </h1>
            <div className="mt-8 max-w-xl space-y-4 text-lg leading-8 text-muted">
              {solution.lead.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact"
                className="group/cta inline-flex h-12 items-center justify-center gap-3 whitespace-nowrap bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
              >
                {solution.cta}
                <Arrow />
              </Link>
              <Link
                href="/forescore"
                className="group/cta inline-flex h-12 items-center justify-center gap-3 whitespace-nowrap border border-line px-5 text-sm font-medium transition-colors hover:border-foreground"
              >
                Explore ForeScore
                <Arrow />
              </Link>
            </div>
          </div>
          <HeroVisual kind={solution.hero} />
        </div>
      </section>

      <CredibilityStrip />

      <section className="theme-dark">
        <div className={`${section} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <p className="eyebrow uppercase text-muted">{solution.challenge.eyebrow}</p>
            <h2 className={`mt-5 ${heading}`}>{solution.challenge.heading}</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-muted lg:pt-12 lg:text-xl lg:leading-[1.6]">
            {solution.challenge.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className={section}>
          <p className="eyebrow uppercase text-muted">Key applications</p>
          <h2 className={`mt-5 max-w-2xl ${heading}`}>Where ForeScore informs the decision.</h2>
          <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {solution.uses.map((use, index) => (
              <li key={use.title} className="border-t border-line pt-8">
                <span className="font-mono text-xs text-accent">0{index + 1}</span>
                {use.eyebrow ? (
                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    {use.eyebrow}
                  </p>
                ) : null}
                <h3 className={`${use.eyebrow ? "mt-2" : "mt-4"} font-serif text-2xl leading-tight`}>{use.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted">{use.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-dark">
        <div className={section}>
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
            <div>
              <p className="eyebrow uppercase text-muted">ForeScore in practice</p>
              <h2 className={`mt-5 ${heading}`}>{solution.practice.heading}</h2>
            </div>
            <p className="text-lg leading-8 text-muted">{solution.practice.body}</p>
          </div>
          <div className="mt-12">
            <Practice kind={solution.practice.kind} />
          </div>
          <p className="mt-10 max-w-3xl border-l-2 border-accent pl-6 font-serif text-xl leading-[1.5] sm:text-2xl">
            {solution.practice.takeaway}
          </p>
        </div>
      </section>

      <section>
        <div className={section}>
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="eyebrow uppercase text-muted">Model integration</p>
              <h2 className={`mt-5 max-w-2xl ${heading}`}>{solution.integration.heading}</h2>
            </div>
            <Link
              href="/forescore"
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
            >
              Data specifications →
            </Link>
          </div>
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
            <span className="absolute inset-x-0 top-[5px] hidden h-px bg-foreground sm:block" aria-hidden="true" />
            {solution.integration.steps.map((step, index) => (
              <li key={step.title} className="relative border-t border-foreground pt-8 sm:border-t-0 sm:pt-10">
                <span
                  className={`absolute left-0 top-0 hidden h-2.5 w-2.5 sm:block ${
                    index === solution.integration.steps.length - 1 ? "bg-accent" : "bg-foreground"
                  }`}
                  aria-hidden="true"
                />
                <p className="font-mono text-xs text-muted">0{index + 1}</p>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{step.title}</h3>
                <p className="mt-3 max-w-xs text-base leading-7 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-2xl border-t border-line pt-6 text-sm leading-6 text-muted">
            ForeScore indices complement borrower metrics such as FICO, LTV and DTI. Each index is
            set to a base of 100 and covers the 30-year life of the loan, delivered through
            on-demand access or enterprise data licensing.
          </p>
        </div>
      </section>

      <section className="theme-dark">
        <div className={`${section} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16`}>
          <div>
            <p className="eyebrow uppercase text-muted">Research and evidence</p>
            <p className="mt-8 font-serif text-7xl leading-none text-accent sm:text-8xl lg:text-[7.5rem]">
              {solution.evidence.figure}
            </p>
          </div>
          <div className="lg:pt-14">
            <p className="font-serif text-2xl leading-[1.35] sm:text-3xl">{solution.evidence.finding}</p>
            <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
              Source: {solution.evidence.source}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <Link
                href={solution.evidence.href}
                target={external(solution.evidence.href) ? "_blank" : undefined}
                className="underline decoration-line underline-offset-4 hover:decoration-foreground"
              >
                Read the study →
              </Link>
              <Link href="/research" className="underline decoration-line underline-offset-4 hover:decoration-foreground">
                Our research record →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className={section}>
          <p className="eyebrow uppercase text-muted">Related insights</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {solution.insights.map((insight) => (
              <li key={insight.title}>
                <Link
                  href={insight.href}
                  target={external(insight.href) ? "_blank" : undefined}
                  className="group flex h-full flex-col border border-line p-7 transition-colors hover:border-foreground sm:p-8"
                >
                  <h3 className="font-serif text-2xl leading-snug text-balance">{insight.title}</h3>
                  <p className="mt-4 flex-1 text-base leading-7 text-muted">{insight.body}</p>
                  <span className="mt-8 text-sm underline decoration-line underline-offset-4 group-hover:decoration-foreground">
                    {external(insight.href) ? "Read on ufanet.com →" : "Read the research →"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <nav aria-label="Other solutions" className="mt-20 border-t border-line pt-8">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Other solutions</p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/solutions/${entry.slug}`}
                    className="flex items-center gap-3 text-sm underline decoration-transparent underline-offset-4 hover:decoration-foreground"
                  >
                    <SolutionIcon slug={entry.slug} />
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="theme-dark">
        <div
          className={`${container} flex flex-col items-start gap-8 py-20 sm:py-28 md:flex-row md:items-end md:justify-between`}
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              {solution.close.heading}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-muted">{solution.close.body}</p>
          </div>
          <Link
            href="/contact"
            className="group/cta inline-flex h-12 shrink-0 items-center gap-3 bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
          >
            {solution.cta}
            <Arrow />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
