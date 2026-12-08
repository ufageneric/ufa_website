import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InsightGrid } from "../components/research/insight-grid";
import { SiteShell } from "../components/site-shell";
import { insights } from "../data/insights";
import { siteName } from "../site";

const title = "Mortgage Risk Insights and Housing Market Analysis";
const description =
  "Analysis of mortgage default risk, credit scores, local home price cycles and housing supply from UFA, the team behind ForeScore.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/insights" },
  openGraph: {
    type: "website",
    url: "/insights",
    siteName,
    locale: "en_US",
    title,
    description,
    images: [{ ...insights[0].thumbnail, url: insights[0].thumbnail.src, alt: insights[0].title }],
  },
};

const section = "mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28";

export default function InsightsPage() {
  const [featured, ...rest] = insights;
  const cards = rest.map(({ slug, kind, title, summary, date, minutes, thumbnail }) => ({
    slug,
    kind,
    title,
    summary,
    date,
    minutes,
    thumbnail,
  }));

  return (
    <SiteShell>
      <section className="mx-auto max-w-[1120px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <p className="eyebrow uppercase text-muted">Insights</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <h1 className="font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4.25rem]">
            Market intelligence <span className="italic text-muted">on local mortgage risk.</span>
          </h1>
          <p className="text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
            Research, insights and updates on mortgage risk and housing markets.
          </p>
        </div>
      </section>

      <section className="theme-dark">
        <Link
          href={`/insights/${featured.slug}`}
          className={`${section} group grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16`}
        >
          <div>
            <p className="eyebrow uppercase text-accent">Featured · {featured.kind}</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.1] tracking-[0.004em] text-balance sm:text-[3.4rem]">
              {featured.title}
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted">{featured.summary}</p>
            <span className="mt-10 inline-flex h-12 items-center gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors group-hover:bg-foreground/80">
              Read the insight <span aria-hidden="true">→</span>
            </span>
            <span className="ml-5 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {[featured.date, `${featured.minutes} min read`].filter(Boolean).join(" · ")}
            </span>
          </div>
          <div className="overflow-hidden border border-line bg-white p-3">
            <Image
              src={featured.thumbnail.src}
              width={featured.thumbnail.width}
              height={featured.thumbnail.height}
              alt=""
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-[16/10] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </Link>
      </section>

      <section className={section}>
        <p className="eyebrow uppercase text-muted">All insights</p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] sm:text-[3.25rem]">
          Notes on housing, credit and place.
        </h2>
        <InsightGrid cards={cards} />
      </section>

      <section className="theme-dark">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-28 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Go deeper in the research.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted">
              The peer-reviewed studies and papers behind these insights.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/research"
              className="inline-flex h-12 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
            >
              Explore research
            </Link>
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
