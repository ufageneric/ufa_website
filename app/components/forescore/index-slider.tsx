"use client";

import { useState } from "react";
import { Range } from "./range";

export function describe(value: number) {
  if (value === 100) return "Baseline";
  const gap = Math.abs(value - 100);
  return value < 100 ? `${gap}% below baseline` : `${gap}% above baseline`;
}

const examples = [
  { value: 50, reading: "50% below baseline" },
  { value: 80, reading: "20% below baseline" },
  { value: 100, reading: "Baseline" },
  { value: 130, reading: "30% above baseline" },
  { value: 229, reading: "129% above baseline" },
];

export function IndexSlider() {
  const [value, setValue] = useState(229);

  return (
    <figure className="border border-line bg-card">
      <figcaption className="flex items-center justify-between border-b border-line px-5 py-3 sm:px-7">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          Illustrative ForeScore index
        </span>
        <span className="font-mono text-[11px] text-muted">Baseline 100%</span>
      </figcaption>
      <div className="px-5 py-7 sm:px-7 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <output htmlFor="index-slider" className="font-serif text-7xl leading-none tracking-tight sm:text-8xl">
            {value}%
          </output>
          <p className="max-w-[16rem] text-right text-sm leading-6 text-muted" aria-live="polite">
            {describe(value)}
            {value === 229 ? (
              <span className="mt-1 block">2.29× the applicable baseline</span>
            ) : null}
          </p>
        </div>
        <div className="mt-10">
          <Range
            id="index-slider"
            value={value}
            onChange={setValue}
            label="Illustrative ForeScore index"
            valueText={`${value}%, ${describe(value)}`}
            min={50}
            max={250}
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>Lower relative risk</span>
          <span>Higher relative risk</span>
        </div>
      </div>
      <table className="w-full border-t border-line text-left text-sm">
        <caption className="sr-only">Index interpretation</caption>
        <thead>
          <tr className="border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
            <th scope="col" className="px-5 py-3 font-medium sm:px-7">
              ForeScore index
            </th>
            <th scope="col" className="px-5 py-3 font-medium sm:px-7">
              Interpretation
            </th>
          </tr>
        </thead>
        <tbody>
          {examples.map((example) => (
            <tr
              key={example.value}
              className={`border-b border-line last:border-0 ${value === example.value ? "bg-background" : ""}`}
            >
              <td className="px-5 py-3 font-mono sm:px-7">
                <button type="button" className="hover:text-accent" onClick={() => setValue(example.value)}>
                  {example.value}%
                </button>
              </td>
              <td className="px-5 py-3 text-muted sm:px-7">{example.reading}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line px-5 py-4 text-sm leading-6 sm:px-7">
        A score of 229% does not mean a mortgage has a 229% probability of default. It is a relative
        index of 2.29 times the applicable baseline.
      </p>
    </figure>
  );
}
