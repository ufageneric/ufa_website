"use client";

import { useState } from "react";
import { Range } from "./range";

const models = [
  { id: "default", label: "Default risk", unit: "Cumulative default estimate", baseline: "2.00" },
  { id: "prepayment", label: "Prepayment risk", unit: "Annual prepayment estimate", baseline: "8.00" },
] as const;

function format(value: number) {
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function IntegrationCalculator({ formula }: { formula: React.ReactNode }) {
  const [modelId, setModelId] = useState<(typeof models)[number]["id"]>("default");
  const [baselines, setBaselines] = useState<Record<string, string>>({ default: "2.00", prepayment: "8.00" });
  const [index, setIndex] = useState(64);
  const model = models.find((entry) => entry.id === modelId) ?? models[0];
  const raw = baselines[model.id];
  const baseline = Number(raw);
  const valid = raw.trim() !== "" && Number.isFinite(baseline) && baseline >= 0 && baseline <= 100;
  const factor = index / 100;
  const adjusted = valid ? baseline * factor : null;

  return (
    <div className="border border-line bg-card">
      <div role="tablist" aria-label="Model" className="grid grid-cols-2 border-b border-line">
        {models.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={entry.id === model.id}
            onClick={() => setModelId(entry.id)}
            className={`relative h-12 border-line text-sm transition-colors last:border-l ${
              entry.id === model.id ? "bg-background text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {entry.label}
            {entry.id === model.id ? (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />
            ) : null}
          </button>
        ))}
      </div>

      <div className="grid gap-px bg-line lg:grid-cols-2">
        <div className="space-y-9 bg-card p-6 sm:p-8">
          <div>
            <label htmlFor="baseline" className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Existing {model.label.toLowerCase()} estimate (%)
            </label>
            <div className="mt-3 flex h-12 items-center border border-line bg-background focus-within:border-foreground">
              <input
                id="baseline"
                inputMode="decimal"
                value={raw}
                onChange={(event) =>
                  setBaselines((current) => ({ ...current, [model.id]: event.target.value.replace(/[^\d.]/g, "") }))
                }
                aria-invalid={!valid}
                aria-describedby="baseline-help"
                className="h-full w-full bg-transparent px-3 font-mono text-base outline-none"
              />
              <span className="pr-3 font-mono text-sm text-muted">%</span>
            </div>
            <p id="baseline-help" className="mt-2 text-xs text-muted">
              {valid ? model.unit : "Enter a percentage between 0 and 100."}
            </p>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="integration-index" className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Prospective ForeScore
              </label>
              <output htmlFor="integration-index" className="font-serif text-3xl leading-none">
                {index}%
              </output>
            </div>
            <div className="mt-6">
              <Range
                id="integration-index"
                value={index}
                onChange={setIndex}
                label="Prospective ForeScore"
                valueText={`${index}%`}
                min={50}
                max={250}
              />
            </div>
          </div>
        </div>

        <dl className="grid content-start bg-background">
          <div className="border-b border-line p-6 sm:px-8">
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Baseline estimate</dt>
            <dd className="mt-2 font-mono text-2xl">{valid ? `${format(baseline)}%` : "—"}</dd>
          </div>
          <div className="border-b border-line p-6 sm:px-8">
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Illustrative adjusted estimate
            </dt>
            <dd className="mt-2 font-serif text-6xl leading-none tracking-tight text-accent" aria-live="polite">
              {adjusted == null ? "—" : `${format(adjusted)}%`}
            </dd>
          </div>
          <div className="p-6 sm:px-8">
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Adjustment factor</dt>
            <dd className="mt-2 font-mono text-2xl">{factor.toFixed(2)}</dd>
          </div>
        </dl>
      </div>

      <div className="border-t border-line px-6 py-6 sm:px-8">
        <div className="overflow-x-auto text-lg">{formula}</div>
        <p className="mt-4 max-w-3xl text-xs leading-5 text-muted">
          Simplified illustration of a proportional adjustment. Actual implementation requires
          appropriate baseline alignment, calibration and validation to avoid double-counting
          geographic effects already present in the client&apos;s model.
        </p>
      </div>
    </div>
  );
}
