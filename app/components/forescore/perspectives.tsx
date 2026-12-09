"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const perspectives = [
  {
    id: "lol",
    tab: "Life of Loan",
    title: "Evaluate mortgage acquisitions.",
    body: "Assess geographic default and prepayment risk when evaluating individual mortgages or acquiring loan pools.",
    audience:
      "Particularly relevant to whole-loan buyers, aggregators, mortgage REITs and residential credit funds.",
    applications: [
      "Whole-loan acquisitions",
      "Loan-pool due diligence",
      "Relative value analysis",
      "Geographic risk assessment",
      "Investment selection",
    ],
    solution: { href: "/solutions/whole-loan-acquisitions", label: "Explore whole-loan solutions" },
    reading: { default: 229, prepayment: 53 },
  },
  {
    id: "historical",
    tab: "Historical",
    title: "Build geographic intelligence into your models.",
    body: "Use historical ForeScore indices to incorporate geographic risk into model development, calibration and historical performance analysis.",
    audience:
      "Particularly relevant to quantitative analysts, data scientists, model development teams and rating agencies.",
    applications: [
      "Model development",
      "Historical calibration",
      "Geographic risk overlays",
      "Quantitative research",
      "Model validation",
    ],
    solution: { href: "/solutions/ratings-regulatory", label: "Explore ratings solutions" },
    reading: { default: 232, prepayment: 53 },
  },
  {
    id: "prospective",
    tab: "Prospective",
    title: "Understand the risk that lies ahead.",
    body: "Evaluate forward-looking geographic default and prepayment risk across existing mortgage exposures.",
    audience:
      "Particularly relevant to portfolio managers, chief risk officers, mortgage insurers and servicing teams.",
    applications: [
      "Portfolio risk management",
      "Geographic concentration analysis",
      "Forward-looking credit assessment",
      "Portfolio monitoring",
      "Default and prepayment sensitivity",
    ],
    solution: { href: "/solutions/insurance-servicing", label: "Explore insurance and servicing" },
    reading: { default: 64, prepayment: 32 },
  },
];

export function Perspectives() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const perspective = perspectives[active];

  function onKeyDown(event: React.KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + perspectives.length) % perspectives.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="border border-line">
      <div
        role="tablist"
        aria-label="Analytical perspective"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 border-b border-line"
      >
        {perspectives.map((entry, index) => (
          <button
            key={entry.id}
            ref={(element) => {
              refs.current[index] = element;
            }}
            id={`perspective-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls="perspective-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={`relative flex h-14 items-center justify-center border-line px-2 text-center text-xs transition-colors sm:h-16 sm:text-sm [&:not(:first-child)]:border-l ${
              index === active ? "bg-card text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {entry.tab}
            {index === active ? <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" /> : null}
          </button>
        ))}
      </div>

      <div
        id="perspective-panel"
        role="tabpanel"
        aria-labelledby={`perspective-tab-${active}`}
        className="grid gap-px bg-line lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
      >
        <div className="bg-background p-6 sm:p-10">
          <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{perspective.title}</h3>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{perspective.body}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-muted">Primary applications</p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {perspective.applications.map((application) => (
              <li key={application} className="flex gap-3 text-sm leading-6">
                <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" />
                {application}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm leading-6 text-muted">{perspective.audience}</p>
          <Link
            href={perspective.solution.href}
            className="mt-6 inline-flex text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
          >
            {perspective.solution.label} →
          </Link>
        </div>

        <figure className="bg-card p-6 sm:p-8">
          <figcaption className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-muted">ZIP 90210 · January 2007</span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-accent">{perspective.tab}</span>
          </figcaption>
          <dl className="mt-8 space-y-6" aria-live="polite">
            <div className="flex items-baseline justify-between border-b border-line pb-4">
              <dt className="text-sm">Default Risk</dt>
              <dd className="font-serif text-5xl leading-none tracking-tight">{perspective.reading.default}%</dd>
            </div>
            <div className="flex items-baseline justify-between border-b border-line pb-4">
              <dt className="text-sm">Prepayment Risk</dt>
              <dd className="font-serif text-5xl leading-none tracking-tight">{perspective.reading.prepayment}%</dd>
            </div>
          </dl>
          <p className="mt-6 text-xs text-muted">Illustrative data · not a live score</p>
        </figure>
      </div>
    </div>
  );
}
