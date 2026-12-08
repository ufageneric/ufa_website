import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CredibilityStrip } from "../components/solutions/credibility-strip";
import { SiteShell } from "../components/site-shell";
import { articles } from "../data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Published studies, peer-reviewed papers and the academic history behind UFA’s approach to local mortgage risk.",
};

const section = "mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28";

const papers = [
  {
    year: "1997",
    title: "Mortgage Default in Local Markets",
    journal: "Real Estate Economics",
    body: "Econometric models linking local housing and economic conditions to mortgage performance.",
    href: "https://doi.org/10.1111/1540-6229.00731",
  },
  {
    year: "2011",
    title: "Deconstructing a Mortgage Meltdown",
    journal: "Journal of Money, Credit and Banking",
    body: "A methodology for decomposing underwriting quality from the economic conditions behind the 2008 crisis.",
    href: "/research/deconstructing-a-mortgage-meltdown",
  },
  {
    year: "2011",
    title: "The Great Surge in Mortgage Defaults 2006–2009",
    journal: "Journal of Housing Economics",
    body: "An analysis of the emerging mortgage credit risks behind the housing market stress of 2006–2009.",
    href: "https://doi.org/10.1016/j.jhe.2011.04.005",
  },
];

const record = [
  ["Late 1980s", "Academic default research", "Research preceding the firm identified rising mortgage default risk ahead of the late-1980s housing downturn."],
  ["1990", "Research-driven foundation", "UFA was established by finance academics to advance mortgage risk analytics through local economic research."],
  ["1997", "Geographic risk modeling", "Mortgage Default in Local Markets published in Real Estate Economics."],
  ["2006", "Institutional integration", "ForeScore integrated into Fitch Ratings’ mortgage credit risk analytics."],
  ["2006–09", "Housing market stress", "UFA’s research identified emerging mortgage credit risks during the housing market cycle."],
  ["Today", "Institutional mortgage intelligence", "ForeScore delivers location-specific risk intelligence for investment, valuation and risk management."],
];

function Cover({ image, sizes, className = "" }: { image: (typeof articles)[number]["thumbnail"]; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-white ${className}`}>
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt=""
        sizes={sizes}
        className="aspect-[16/10] h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export default function ResearchPage() {
  const [featured, ...library] = articles;

  return (
    <SiteShell>
      <section className="mx-auto max-w-[1120px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <p className="eyebrow uppercase text-muted">Research</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <h1 className="font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4.25rem]">
            The research <span className="italic text-muted">behind ForeScore.</span>
          </h1>
          <p className="text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
            Published studies, peer-reviewed papers and the academic history behind UFA’s approach
            to local mortgage risk.
          </p>
        </div>
      </section>

      <CredibilityStrip />

      <section className="theme-dark">
        <Link
          href={`/research/${featured.slug}`}
          className={`${section} group grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16`}
        >
          <div>
            <p className="eyebrow uppercase text-accent">Latest paper</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.1] tracking-[0.004em] text-balance sm:text-[3.4rem]">
              {featured.title}
            </h2>
            {featured.subtitle ? (
              <p className="mt-5 font-serif text-2xl italic leading-snug text-muted">{featured.subtitle}</p>
            ) : null}
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted">{featured.summary}</p>
            <span className="mt-10 inline-flex h-12 items-center gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors group-hover:bg-foreground/80">
              Read the paper <span aria-hidden="true">→</span>
            </span>
            <span className="ml-5 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {featured.minutes} min read
            </span>
          </div>
          <Cover image={featured.thumbnail} sizes="(min-width: 1024px) 480px, 100vw" className="border border-line p-3" />
        </Link>
      </section>

      <section className={section}>
        <p className="eyebrow uppercase text-muted">Research library</p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] sm:text-[3.25rem]">
          Studies and perspectives.
        </h2>
        <ol className="mt-14 border-b border-line">
          {library.map((entry, index) => (
            <li key={entry.slug} className="border-t border-line">
              <Link
                href={`/research/${entry.slug}`}
                className="group grid gap-6 py-10 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[3rem_15rem_minmax(0,1fr)_auto] lg:items-center lg:gap-10"
              >
                <span className="hidden font-mono text-xs text-muted lg:block">0{index + 1}</span>
                <Cover image={entry.thumbnail} sizes="(min-width: 1024px) 240px, (min-width: 640px) 192px, 100vw" className="border border-line" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{entry.kind}</p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">{entry.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-7 text-muted">{entry.summary}</p>
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                    {[entry.author, entry.date, `${entry.minutes} min read`].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span className="hidden h-12 w-12 items-center justify-center border border-line transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background lg:inline-flex">
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="theme-dark">
        <div className={section}>
          <p className="eyebrow uppercase text-muted">Peer-reviewed publications</p>
          <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
            Published in peer-reviewed journals.
          </h2>
          <ul className="mt-14 grid gap-px bg-line md:grid-cols-3">
            {papers.map((paper) => {
              const external = paper.href.startsWith("http");
              return (
                <li key={paper.href} className="flex flex-col bg-background p-8 sm:p-10">
                  <p className="font-serif text-6xl text-accent">{paper.year}</p>
                  <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-muted">{paper.journal}</p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight">{paper.title}</h3>
                  <p className="mt-4 flex-1 text-base leading-7 text-muted">{paper.body}</p>
                  {external ? (
                    <a
                      href={paper.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 self-start text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
                    >
                      View publication ↗
                    </a>
                  ) : (
                    <Link
                      href={paper.href}
                      className="mt-8 self-start text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
                    >
                      Read the study →
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow uppercase text-muted">Research record</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Decades of research. <span className="italic text-muted">Institutional trust.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-muted">
              Built on academic research. Refined through economic cycles. Applied to institutional
              mortgage risk models.
            </p>
          </div>
          <ol className="border-t border-line">
            {record.map(([year, title, body], index) => (
              <li key={year} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8">
                <span className={`font-serif text-2xl ${index === record.length - 1 ? "text-accent" : ""}`}>
                  {year}
                </span>
                <div>
                  <h3 className="text-base font-normal">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-muted">{body}</p>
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
              Put the research to work.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted">
              ForeScore turns three decades of research on local housing and economic conditions into
              a measure your models can use.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
            >
              Talk to us
            </Link>
            <Link
              href="/forescore"
              className="inline-flex h-12 items-center border border-line px-5 text-sm transition-colors hover:border-foreground"
            >
              Explore ForeScore
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
