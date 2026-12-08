import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody, outline } from "../../components/research/article-body";
import { SiteShell } from "../../components/site-shell";
import { articles, getArticle } from "../../data/research";

export const instant = false;

export function generateStaticParams() {
  return articles.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getArticle(slug);
  if (!entry) return {};
  return { title: entry.title, description: entry.summary };
}

const container = "mx-auto max-w-[1120px] px-5 sm:px-8";

export default async function ArticlePage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const entry = getArticle(slug);
  if (!entry) notFound();
  const sections = outline(entry.blocks);
  const others = articles.filter((other) => other.slug !== entry.slug);
  const details = [entry.author, entry.date, entry.citation, `${entry.minutes} min read`].filter(Boolean);

  return (
    <SiteShell>
      <header className={`${container} pb-16 pt-10 sm:pb-20 sm:pt-12`}>
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/research" className="hover:text-foreground">
                Research
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {entry.kind}
            </li>
          </ol>
        </nav>
        <p className="eyebrow mt-14 uppercase text-accent">{entry.kind}</p>
        <h1 className="mt-6 max-w-4xl font-serif text-[2.5rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4rem]">
          {entry.title}
        </h1>
        {entry.subtitle ? (
          <p className="mt-5 font-serif text-2xl italic text-muted sm:text-3xl">{entry.subtitle}</p>
        ) : null}
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">{entry.summary}</p>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </header>

      <div className={`${container} grid grid-cols-1 gap-12 pb-24 sm:pb-32 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20`}>
        {sections.length > 2 ? (
          <aside className="hidden lg:block">
            <nav aria-label="Contents" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <p className="eyebrow uppercase text-muted">Contents</p>
              <ol className="mt-5 space-y-3 border-l border-line text-sm">
                {sections.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="-ml-px block border-l border-transparent pl-4 leading-snug text-muted transition-colors hover:border-foreground hover:text-foreground">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        ) : (
          <div className="hidden lg:block" />
        )}
        <article className="max-w-[44rem]">
          <ArticleBody blocks={entry.blocks} />
        </article>
      </div>

      <section className="theme-dark">
        <div className={`${container} py-20 sm:py-28`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow uppercase text-muted">Continue reading</p>
              <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] sm:text-[3.25rem]">
                More from UFA research.
              </h2>
            </div>
            <Link
              href="/research"
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
            >
              All research →
            </Link>
          </div>
          <ul className="mt-14 grid gap-px bg-line md:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug} className="bg-background">
                <Link href={`/research/${other.slug}`} className="group flex h-full flex-col p-7 sm:p-8">
                  <div className="overflow-hidden bg-white">
                    <Image
                      src={other.thumbnail.src}
                      width={other.thumbnail.width}
                      height={other.thumbnail.height}
                      alt=""
                      sizes="(min-width: 768px) 340px, 100vw"
                      className="aspect-[16/10] w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-muted">{other.kind}</p>
                  <h3 className="mt-3 flex-1 font-serif text-2xl leading-tight">{other.title}</h3>
                  <span className="mt-6 text-sm text-muted transition-colors group-hover:text-foreground">
                    Read · {other.minutes} min →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
