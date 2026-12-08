import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "../../components/research/article-layout";
import { getInsight, insights } from "../../data/insights";
import { absolute, isoDate, siteName } from "../../site";

export const instant = false;

export function generateStaticParams() {
  return insights.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getInsight(slug);
  if (!entry) return {};
  const title = entry.seo?.title ?? entry.title;
  const description = entry.seo?.description ?? entry.summary;
  const path = `/insights/${entry.slug}`;
  const image = { url: entry.thumbnail.src, width: entry.thumbnail.width, height: entry.thumbnail.height, alt: entry.title };
  return {
    title,
    description,
    keywords: entry.seo?.keywords,
    authors: entry.author ? [{ name: entry.author }] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName,
      locale: "en_US",
      title,
      description,
      publishedTime: isoDate(entry.date),
      authors: entry.author ? [entry.author] : undefined,
      section: entry.kind,
      tags: entry.seo?.keywords,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const entry = getInsight(slug);
  if (!entry) notFound();
  const index = insights.indexOf(entry);
  const others = [...insights.slice(index + 1), ...insights.slice(0, index)].slice(0, 3);
  const url = absolute(`/insights/${entry.slug}`);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: entry.title,
      description: entry.seo?.description ?? entry.summary,
      image: absolute(entry.thumbnail.src),
      datePublished: isoDate(entry.date),
      author: entry.author ? { "@type": "Person", name: entry.author } : undefined,
      publisher: { "@type": "Organization", name: siteName, url: absolute("/") },
      mainEntityOfPage: url,
      articleSection: entry.kind,
      keywords: entry.seo?.keywords.join(", "),
      timeRequired: `PT${entry.minutes}M`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
        { "@type": "ListItem", position: 2, name: "Insights", item: absolute("/insights") },
        { "@type": "ListItem", position: 3, name: entry.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <ArticleLayout
        entry={entry}
        others={others}
        section={{ href: "/insights", label: "Insights", heading: "More insights." }}
      />
    </>
  );
}
