"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ArticleImage } from "../../data/research";

export type InsightCard = {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  date: string | null;
  minutes: number;
  thumbnail: ArticleImage;
};

export function InsightGrid({ cards }: { cards: InsightCard[] }) {
  const topics = ["All", ...new Set(cards.map((card) => card.kind))];
  const [topic, setTopic] = useState("All");
  const shown = topic === "All" ? cards : cards.filter((card) => card.kind === topic);

  return (
    <>
      <div role="group" aria-label="Filter by topic" className="mt-10 flex flex-wrap gap-2">
        {topics.map((entry) => (
          <button
            key={entry}
            type="button"
            aria-pressed={topic === entry}
            onClick={() => setTopic(entry)}
            className="h-9 border border-line px-3.5 text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:border-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {entry}
          </button>
        ))}
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((card) => (
          <li key={card.slug}>
            <Link href={`/insights/${card.slug}`} className="group flex h-full flex-col">
              <div className="overflow-hidden border border-line bg-white">
                <Image
                  src={card.thumbnail.src}
                  width={card.thumbnail.width}
                  height={card.thumbnail.height}
                  alt=""
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/10] w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-muted">{card.kind}</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight text-balance">{card.title}</h3>
              <p className="mt-3 line-clamp-3 flex-1 text-base leading-7 text-muted">{card.summary}</p>
              <p className="mt-5 border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                {[card.date, `${card.minutes} min read`].filter(Boolean).join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
