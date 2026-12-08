import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "../../components/research/article-layout";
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

export default async function ResearchArticlePage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const entry = getArticle(slug);
  if (!entry) notFound();

  return (
    <ArticleLayout
      entry={entry}
      others={articles.filter((other) => other.slug !== entry.slug)}
      section={{ href: "/research", label: "Research", heading: "More from UFA research." }}
    />
  );
}
