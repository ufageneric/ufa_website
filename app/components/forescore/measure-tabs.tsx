"use client";

import { useRef, useState } from "react";
import { MeasureMark } from "../measure-mark";

const measures = [
  {
    id: "default",
    mark: "default" as const,
    tab: "Default Risk",
    title: "Geographic differences in mortgage default risk",
    body: "Quantifies how location affects the probability that loans in a given place will default in the future.",
    applications: [
      "Credit risk analysis",
      "Mortgage acquisition analysis",
      "Expected loss model inputs",
      "Portfolio credit exposure",
    ],
  },
  {
    id: "prepayment",
    mark: "prepayment" as const,
    tab: "Prepayment Risk",
    title: "Geographic differences in mortgage prepayment behavior",
    body: "ForeScore Prepayment measures how place influences the likelihood that borrowers will repay or refinance ahead of schedule.",
    applications: [
      "Cash-flow modeling inputs",
      "Duration analysis",
      "RMBS valuation inputs",
      "MSR valuation inputs",
    ],
  },
];

function useTabs(prefix: string) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + measures.length) % measures.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  function tabProps(index: number) {
    return {
      ref: (element: HTMLButtonElement | null) => {
        refs.current[index] = element;
      },
      id: `${prefix}-tab-${index}`,
      role: "tab" as const,
      type: "button" as const,
      "aria-selected": index === active,
      "aria-controls": `${prefix}-panel`,
      tabIndex: index === active ? 0 : -1,
      onClick: () => setActive(index),
    };
  }

  return { active, onKeyDown, tabProps };
}

export function MeasureTabs() {
  const { active, onKeyDown, tabProps } = useTabs("measure");
  const measure = measures[active];

  return (
    <div className="border border-line">
      <div role="tablist" aria-label="Risk measure" onKeyDown={onKeyDown} className="grid grid-cols-2 border-b border-line">
        {measures.map((entry, index) => (
          <button
            key={entry.id}
            {...tabProps(index)}
            className={`relative flex h-16 items-center justify-center border-line px-4 text-sm transition-colors sm:text-base [&:not(:first-child)]:border-l ${
              index === active ? "bg-card text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {entry.tab}
            {index === active ? <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" /> : null}
          </button>
        ))}
      </div>
      <div
        id="measure-panel"
        role="tabpanel"
        aria-labelledby={`measure-tab-${active}`}
        className="grid gap-px bg-line lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
      >
        <div className="bg-background p-6 sm:p-10">
          <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{measure.title}</h3>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{measure.body}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-muted">Institutional applications</p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {measure.applications.map((application) => (
              <li key={application} className="flex gap-3 text-sm leading-6">
                <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" />
                {application}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center bg-[radial-gradient(120%_90%_at_80%_0%,#262626_0%,#0a0a0a_70%)] p-4 sm:p-6">
          <MeasureMark kind={measure.mark} />
          <p className="mt-2 px-2 text-xs text-muted">Illustrative life-of-loan path · not a live score</p>
        </div>
      </div>
    </div>
  );
}
