import type { MetadataRoute } from "next";
import { insights } from "./data/insights";
import { articles } from "./data/research";
import { solutions } from "./data/solutions";
import { absolute, isoDate } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/forescore",
    "/solutions",
    "/research",
    "/insights",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/disclosures",
  ].map((path) => ({
    url: absolute(path),
    priority: path === "/" ? 1 : 0.8,
  }));

  return [
    ...pages,
    ...solutions.map((solution) => ({ url: absolute(`/solutions/${solution.slug}`), priority: 0.7 })),
    ...[...insights.map((entry) => ({ entry, base: "/insights" })), ...articles.map((entry) => ({ entry, base: "/research" }))].map(
      ({ entry, base }) => ({
        url: absolute(`${base}/${entry.slug}`),
        lastModified: isoDate(entry.date),
        priority: 0.7,
        images: [absolute(entry.thumbnail.src)],
      }),
    ),
  ];
}
