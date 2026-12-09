"use client";

import { useState } from "react";
import { bandFor, bands } from "../data/bands";
import { stateDefaults } from "../data/state-defaults";
import { statePaths } from "../data/state-paths";

const unscored = "#E8E8E8";

function readingFor(fips: string) {
  const state = stateDefaults[fips];
  if (!state || state.score == null) {
    return {
      name: state?.name ?? "Unscored",
      index: null as number | null,
      band: null,
    };
  }
  return {
    name: state.name,
    index: Math.round(state.score * 100),
    band: bandFor(state.score),
  };
}

const stateOptions = Object.keys(stateDefaults)
  .map((fips) => ({ fips, ...readingFor(fips) }))
  .sort((a, b) => a.name.localeCompare(b.name));

export function DefaultMap() {
  const [activeFips, setActiveFips] = useState<string | null>(null);
  const [activeBand, setActiveBand] = useState<string | null>(null);
  const active = activeFips ? readingFor(activeFips) : null;

  const counts = Object.fromEntries(
    bands.map((band) => [
      band.id,
      Object.values(stateDefaults).filter(
        (state) => state.score != null && bandFor(state.score).id === band.id,
      ).length,
    ]),
  );

  return (
    <figure className="mt-12 border border-line bg-card">
      <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-6">
        <div className="flex items-end justify-between gap-6 sm:contents">
          <div className="sm:order-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              {active?.band?.name ?? (active ? "Not scored" : "State")}
            </p>
            <p className="mt-1 font-serif text-2xl tracking-tight" aria-live="polite">
              {active?.name ?? "Select a state"}
            </p>
          </div>
          {active?.index != null ? (
            <p className="font-serif text-4xl leading-none tracking-tight sm:order-3 sm:text-5xl">{active.index}</p>
          ) : null}
        </div>
        <div className="relative sm:order-2 sm:ml-auto sm:w-64">
          <select
            aria-label="Choose a state"
            value={activeFips ?? ""}
            onChange={(event) => setActiveFips(event.target.value || null)}
            className="h-11 w-full cursor-pointer appearance-none border border-line bg-background pl-3 pr-9 text-sm outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
          >
            <option value="">Choose a state</option>
            {stateOptions.map((option) => (
              <option key={option.fips} value={option.fips}>
                {option.name} · {option.index ?? "Not scored"}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 12 12"
            className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-muted"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>
      </div>
      <svg
        viewBox="0 0 960 600"
        className="h-auto w-full"
        role="group"
        aria-label="United States map of ForeScore default by state"
      >
        <defs>
          <pattern id="unscored-hatch" width="7" height="7" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill={unscored} />
            <path d="M0 7 L7 0" stroke="#C8C8C8" strokeWidth="1" />
          </pattern>
        </defs>
        {statePaths.map((state) => {
          const reading = readingFor(state.fips);
          const color = reading.band?.color ?? "url(#unscored-hatch)";
          const dimmed = activeBand != null && reading.band?.id !== activeBand;
          const selected = activeFips === state.fips;
          const label = reading.index == null
            ? `${reading.name}, not scored`
            : `${reading.name}, ForeScore default ${reading.index}, ${reading.band?.name}`;
          return (
            <path
              key={state.fips}
              d={state.d}
              fill={color}
              fillOpacity={dimmed ? 0.28 : 1}
              stroke={selected ? "#000000" : "#BDBDBD"}
              strokeWidth={selected ? 1.6 : 0.7}
              vectorEffect="non-scaling-stroke"
              className="cursor-pointer outline-none"
              tabIndex={0}
              role="button"
              aria-label={label}
              onMouseEnter={() => setActiveFips(state.fips)}
              onFocus={() => setActiveFips(state.fips)}
              onClick={() => setActiveFips(state.fips)}
            >
              <title>{label}</title>
            </path>
          );
        })}
      </svg>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line px-5 py-5 sm:grid-cols-3 sm:px-6 lg:grid-cols-6">
        {bands.map((band) => (
          <li key={band.id}>
            <button
              type="button"
              className="flex w-full items-start gap-2 text-left"
              onMouseEnter={() => setActiveBand(band.id)}
              onMouseLeave={() => setActiveBand(null)}
              onFocus={() => setActiveBand(band.id)}
              onBlur={() => setActiveBand(null)}
              aria-pressed={activeBand === band.id}
            >
              <span
                className="mt-0.5 h-3.5 w-3.5 shrink-0 border border-line"
                style={{ backgroundColor: band.color }}
              />
              <span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.12em]">
                  {band.label}
                </span>
                <span className="block text-xs text-muted">
                  {band.name} · {counts[band.id]}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  );
}
