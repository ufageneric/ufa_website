import beyondTheBorrower from "./research/beyond-the-borrower.json";
import deconstructing from "./research/deconstructing-a-mortgage-meltdown.json";
import lossHistory from "./research/historical-loss-data.json";
import unifiedTheory from "./research/unified-theory-of-real-estate-pricing.json";

export type ArticleImage = { src: string; width: number; height: number };

export type Block =
  | { t: "p" | "h2" | "h3" | "fig" | "caption" | "quote" | "source"; html: string }
  | { t: "li"; list: string; html: string }
  | { t: "eq"; tex: string; n: number }
  | ({ t: "img"; alt: string } & ArticleImage)
  | { t: "table"; rows: string[][] };

type ArticleData = {
  date: string | null;
  thumbnail: ArticleImage;
  blocks: Block[];
};

export type Article = ArticleData & {
  slug: string;
  kind: string;
  title: string;
  subtitle?: string;
  summary: string;
  author?: string;
  citation?: string;
  minutes: number;
  seo?: { title: string; description: string; keywords: string[] };
};

export function readingMinutes(blocks: Block[]) {
  const words = blocks
    .map((block) => ("html" in block ? block.html.replace(/<[^>]+>/g, "") : ""))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 230));
}

function article(data: ArticleData, meta: Omit<Article, keyof ArticleData | "minutes">): Article {
  return { ...data, ...meta, minutes: readingMinutes(data.blocks) };
}

export const articles: Article[] = [
  article(unifiedTheory as ArticleData, {
    slug: "unified-theory-of-real-estate-pricing",
    kind: "Research paper",
    title: "Toward a Unified Theory of Real Estate Pricing",
    subtitle: "Why price dynamics need fundamental value",
    summary:
      "Price models say prices revert to fundamental value but rarely define it. This paper draws on urban economics to supply that anchor.",
  }),
  article(lossHistory as ArticleData, {
    slug: "historical-loss-data",
    kind: "Credit risk",
    title: "Your Loss History Comes From the Safest Decade on Record",
    summary:
      "Historical mortgage loss data may underestimate future credit risk as deteriorating economic conditions expose vulnerabilities masked by exceptionally favorable markets.",
    author: "Dennis Capozza",
  }),
  article(deconstructing as ArticleData, {
    slug: "deconstructing-a-mortgage-meltdown",
    kind: "Peer-reviewed study",
    title: "Deconstructing a Mortgage Meltdown",
    summary:
      "The peer-reviewed study decomposing the 2008 crisis into two forces — underwriting quality and economic conditions — and how each contributed independently to the collapse.",
    citation: "Journal of Money, Credit and Banking, 2011",
  }),
  article(beyondTheBorrower as ArticleData, {
    slug: "beyond-the-borrower",
    kind: "Perspective",
    title: "Beyond the Borrower: How Place Exposes Mortgage Risk",
    summary:
      "Dennis Capozza on the three decades of research — and one personal encounter with a 22% mortgage rate — that led to ForeScore.",
    author: "Dennis Capozza",
  }),
];

export function getArticle(slug: string) {
  return articles.find((entry) => entry.slug === slug);
}
