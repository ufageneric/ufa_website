"use client";

import { useId, useState } from "react";
import { bandFor, bands } from "../../data/bands";
import type { PracticeKind } from "../../data/solutions";
import { stateDefaults } from "../../data/state-defaults";

function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap border border-line">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`h-10 px-4 text-sm transition-colors ${
            value === option.id ? "bg-foreground text-background" : "text-muted hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-xs leading-5 text-muted">{children}</p>;
}

function CompareTable({
  caption,
  columns,
  rows,
  highlight = [],
}: {
  caption: string;
  columns: string[];
  rows: [string, ...string[]][];
  highlight?: number[];
}) {
  return (
    <div className="overflow-x-auto border border-line">
      <table className="w-full min-w-[26rem] border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className="px-5 py-4 text-left text-[11px] font-normal uppercase tracking-[0.12em] text-muted">
              Characteristic
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="border-l border-line px-5 py-4 text-right font-serif text-lg font-normal">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...values], index) => (
            <tr key={label} className={`border-t border-line ${highlight.includes(index) ? "bg-accent/10" : ""}`}>
              <th scope="row" className="px-5 py-3.5 text-left font-normal text-muted">
                {label}
              </th>
              {values.map((value, column) => (
                <td key={column} className="border-l border-line px-5 py-3.5 text-right font-mono">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IndexSlider() {
  const id = useId();
  const [index, setIndex] = useState(135);
  const baseline = 3;
  const adjusted = (baseline * index) / 100;
  const scale = (value: number) => `${(value / 5) * 100}%`;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <CompareTable
        caption="Two hypothetical portfolios with comparable borrower characteristics"
        columns={["Portfolio A", "Portfolio B"]}
        highlight={[4, 5]}
        rows={[
          ["UPB", "$100M", "$100M"],
          ["Weighted FICO", "720", "720"],
          ["Weighted LTV", "75%", "75%"],
          ["Baseline default estimate", "3.00%", "3.00%"],
          ["ForeScore default index", "85", "135"],
          ["Illustrative adjusted default estimate", "2.55%", "4.05%"],
        ]}
      />
      <div className="border border-line p-6">
        <label htmlFor={id} className="text-[11px] uppercase tracking-[0.12em] text-muted">
          Adjust the ForeScore default index
        </label>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="font-serif text-5xl leading-none">{index}</span>
          <span className="font-mono text-xs text-muted">{bandFor(index / 100).name}</span>
        </div>
        <input
          id={id}
          type="range"
          min={50}
          max={160}
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
          className="mt-5 w-full accent-[var(--accent)]"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
          <span>50</span>
          <span>Base 100</span>
          <span>160</span>
        </div>
        <dl className="mt-7 space-y-4 text-sm">
          <div>
            <div className="flex justify-between">
              <dt className="text-muted">Baseline model estimate</dt>
              <dd className="font-mono">{baseline.toFixed(2)}%</dd>
            </div>
            <span className="mt-2 block h-2 bg-foreground/40" style={{ width: scale(baseline) }} />
          </div>
          <div>
            <div className="flex justify-between">
              <dt>Illustrative adjusted estimate</dt>
              <dd className="font-mono">{adjusted.toFixed(2)}%</dd>
            </div>
            <span className="mt-2 block h-2 bg-accent transition-[width] duration-300" style={{ width: scale(adjusted) }} />
          </div>
        </dl>
        <Note>
          Illustrative scaling of a baseline model estimate by index ÷ 100. ForeScore complements your
          model; it does not independently determine default probabilities or returns.
        </Note>
      </div>
    </div>
  );
}

type Measure = "default" | "prepayment" | "value";

const poolMeasures: Record<Measure, { label: string; index: [number, number]; share: string; values: [string, string] }> = {
  default: { label: "Default risk", index: [89, 132], share: "Exposure to elevated-risk ZIP codes", values: ["12%", "36%"] },
  prepayment: { label: "Prepayment risk", index: [105, 87], share: "Balance in fast-prepayment ZIP codes", values: ["31%", "14%"] },
  value: { label: "Prospective default", index: [104, 92], share: "Balance with a below-base prospective default index", values: ["22%", "47%"] },
};

function PoolToggle() {
  const [measure, setMeasure] = useState<Measure>("default");
  const current = poolMeasures[measure];
  return (
    <div>
      <Segmented
        label="ForeScore measure"
        value={measure}
        onChange={setMeasure}
        options={(Object.keys(poolMeasures) as Measure[]).map((id) => ({ id, label: poolMeasures[id].label }))}
      />
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <CompareTable
          caption="Two hypothetical loan pools offered for acquisition"
          columns={["Pool A", "Pool B"]}
          highlight={[4, 5]}
          rows={[
            ["Loan count", "500", "500"],
            ["UPB", "$150M", "$150M"],
            ["Weighted FICO", "735", "735"],
            ["Weighted LTV", "72%", "72%"],
            [`Weighted ${current.label.toLowerCase()} index`, String(current.index[0]), String(current.index[1])],
            [current.share, ...current.values],
          ]}
        />
        <div className="border border-line p-6">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{current.label} · weighted index</p>
          <div className="relative mt-6 space-y-6">
            <span className="absolute inset-y-[-8px] left-[62.5%] w-px bg-foreground/40" aria-hidden="true" />
            {(["Pool A", "Pool B"] as const).map((pool, index) => (
              <div key={pool}>
                <div className="flex justify-between text-sm">
                  <span>{pool}</span>
                  <span className="font-mono">{current.index[index]}</span>
                </div>
                <span
                  className={`mt-2 block h-3 transition-[width] duration-300 ${
                    current.index[index] >= 110 ? "bg-accent" : "bg-foreground/50"
                  }`}
                  style={{ width: `${(current.index[index] / 160) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[10px] text-muted">Vertical rule marks the index base of 100.</p>
          <Note>Hypothetical pools for illustration. Not live client data.</Note>
        </div>
      </div>
    </div>
  );
}

const markets = [
  { name: "Market A · Metro core", balance: 640, loans: 2450, vintage: 2021, index: 96 },
  { name: "Market B · Suburban", balance: 520, loans: 2100, vintage: 2022, index: 134 },
  { name: "Market C · Exurban", balance: 310, loans: 1600, vintage: 2019, index: 78 },
  { name: "Market D · Regional", balance: 280, loans: 1350, vintage: 2020, index: 141 },
  { name: "Market E · Coastal", balance: 190, loans: 900, vintage: 2022, index: 118 },
];

function MarketMonitor() {
  const [sort, setSort] = useState<"balance" | "index">("balance");
  const rows = [...markets].sort((a, b) => b[sort] - a[sort]);
  return (
    <div>
      <Segmented
        label="Sort markets"
        value={sort}
        onChange={setSort}
        options={[
          { id: "balance", label: "Rank by balance" },
          { id: "index", label: "Rank by default index" },
        ]}
      />
      <div className="mt-6 overflow-x-auto border border-line">
        <table className="w-full min-w-[40rem] border-collapse text-sm">
          <caption className="sr-only">Illustrative residential mortgage book by market</caption>
          <thead>
            <tr className="text-[11px] uppercase tracking-[0.12em] text-muted">
              <th scope="col" className="px-5 py-4 text-left font-normal">Rank</th>
              <th scope="col" className="px-5 py-4 text-left font-normal">Market</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Balance</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Loans</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Main vintage</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Default index</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((market, rank) => {
              const band = bandFor(market.index / 100);
              return (
                <tr key={market.name} className="border-t border-line">
                  <td className="px-5 py-4 font-mono text-muted">0{rank + 1}</td>
                  <th scope="row" className="px-5 py-4 text-left font-normal">{market.name}</th>
                  <td className="border-l border-line px-5 py-4 text-right font-mono">${market.balance}M</td>
                  <td className="border-l border-line px-5 py-4 text-right font-mono text-muted">
                    {market.loans.toLocaleString("en-US")}
                  </td>
                  <td className="border-l border-line px-5 py-4 text-right font-mono text-muted">{market.vintage}</td>
                  <td className="border-l border-line px-5 py-4 text-right">
                    <span className="inline-flex items-center gap-2.5 font-mono">
                      <span className="h-2.5 w-2.5 border border-foreground/20" style={{ background: band.color }} />
                      {market.index}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Note>Hypothetical book of $1.94B across five markets. Not live client data.</Note>
    </div>
  );
}

const lossRates = {
  baseline: 0.85,
  adverse: 2.4,
} as const;

function formatMillions(value: number) {
  return `$${value.toFixed(1)}M`;
}

function CeclStress() {
  const [scenario, setScenario] = useState<keyof typeof lossRates>("baseline");
  const rate = lossRates[scenario];
  const rows = markets.map((market) => {
    const uniform = (market.balance * rate) / 100;
    const adjusted = uniform * (market.index / 100);
    return { ...market, uniform, adjusted };
  });
  const uniformTotal = rows.reduce((sum, row) => sum + row.uniform, 0);
  const adjustedTotal = rows.reduce((sum, row) => sum + row.adjusted, 0);
  const ranked = [...rows].sort((a, b) => b.adjusted - a.adjusted);
  const balance = markets.reduce((sum, market) => sum + market.balance, 0);

  return (
    <div>
      <Segmented
        label="Illustrative lifetime loss rate"
        value={scenario}
        onChange={setScenario}
        options={[
          { id: "baseline", label: "Baseline · 0.85%" },
          { id: "adverse", label: "Severely adverse · 2.40%" },
        ]}
      />
      <dl className="mt-6 grid border border-line sm:grid-cols-3">
        <div className="px-5 py-5">
          <dt className="text-[11px] uppercase tracking-[0.12em] text-muted">Losses follow balances</dt>
          <dd className="mt-3 font-serif text-4xl leading-none">{formatMillions(uniformTotal)}</dd>
          <dd className="mt-2 text-xs text-muted">{rate.toFixed(2)}% of ${balance.toLocaleString("en-US")}M</dd>
        </div>
        <div className="border-t border-line px-5 py-5 sm:border-l sm:border-t-0">
          <dt className="text-[11px] uppercase tracking-[0.12em] text-muted">Losses follow ForeScore</dt>
          <dd className="mt-3 font-serif text-4xl leading-none">{formatMillions(adjustedTotal)}</dd>
          <dd className="mt-2 text-xs text-muted">Each market scaled by its default index</dd>
        </div>
        <div className="border-t border-line px-5 py-5 sm:border-l sm:border-t-0">
          <dt className="text-[11px] uppercase tracking-[0.12em] text-muted">Difference</dt>
          <dd className="mt-3 font-serif text-4xl leading-none">
            {adjustedTotal >= uniformTotal ? "+" : ""}
            {formatMillions(adjustedTotal - uniformTotal)}
          </dd>
          <dd className="mt-2 text-xs text-muted">
            {(((adjustedTotal - uniformTotal) / uniformTotal) * 100).toFixed(1)}% versus a uniform rate
          </dd>
        </div>
      </dl>
      <div className="mt-6 overflow-x-auto border border-line">
        <table className="w-full min-w-[46rem] border-collapse text-sm">
          <caption className="sr-only">
            Illustrative lifetime credit losses by market, with and without a geographic index
          </caption>
          <thead>
            <tr className="text-[11px] uppercase tracking-[0.12em] text-muted">
              <th scope="col" className="px-5 py-4 text-left font-normal">Market</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Balance</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Index</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Share of book</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Loss, no geography</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Loss with ForeScore</th>
              <th scope="col" className="border-l border-line px-5 py-4 text-right font-normal">Share of losses</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((market) => {
              const band = bandFor(market.index / 100);
              const bookShare = (market.balance / balance) * 100;
              const lossShare = (market.adjusted / adjustedTotal) * 100;
              return (
                <tr key={market.name} className="border-t border-line">
                  <th scope="row" className="px-5 py-4 text-left font-normal">{market.name}</th>
                  <td className="border-l border-line px-5 py-4 text-right font-mono">${market.balance}M</td>
                  <td className="border-l border-line px-5 py-4 text-right">
                    <span className="inline-flex items-center justify-end gap-2.5 font-mono">
                      <span className="h-2.5 w-2.5 border border-foreground/20" style={{ background: band.color }} />
                      {market.index}
                    </span>
                  </td>
                  <td className="border-l border-line px-5 py-4 text-right font-mono text-muted">{bookShare.toFixed(1)}%</td>
                  <td className="border-l border-line px-5 py-4 text-right font-mono text-muted">{formatMillions(market.uniform)}</td>
                  <td className="border-l border-line px-5 py-4 text-right font-mono">{formatMillions(market.adjusted)}</td>
                  <td className="border-l border-line px-5 py-4 text-right font-mono">{lossShare.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Note>
        Illustrative only. Lifetime loss equals balance times the selected rate, then times the default
        index divided by 100. The severely adverse rate is a demonstration input, not a published CCAR
        path and not a CECL methodology. How an index enters a reserve model is the institution’s own work.
      </Note>
    </div>
  );
}

function vector(index: number) {
  return Array.from({ length: 121 }, (_, month) => 9 * (index / 100) * (1 - Math.exp(-month / 14)) * (1 - month / 400));
}

function PrepaySlider() {
  const id = useId();
  const [index, setIndex] = useState(118);
  const x = (month: number) => 44 + (month / 120) * 540;
  const y = (value: number) => 250 - (value / 13) * 225;
  const path = (values: number[]) => values.map((v, m) => `${m ? "L" : "M"}${x(m).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const baseline = vector(100);
  const adjusted = vector(index);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
      <div className="border border-line p-5">
        <svg viewBox="0 0 600 280" className="h-auto w-full" role="img" aria-label={`Illustrative CPR vector at prepayment index ${index} compared with the baseline`}>
          {[0, 4, 8, 12].map((tick) => (
            <g key={tick}>
              <line x1="44" x2="584" y1={y(tick)} y2={y(tick)} stroke="var(--line)" />
              <text x="36" y={y(tick) + 3} textAnchor="end" className="fill-muted font-mono text-[10px]">
                {tick}%
              </text>
            </g>
          ))}
          {[0, 24, 48, 72, 96, 120].map((month) => (
            <text key={month} x={x(month)} y="272" textAnchor="middle" className="fill-muted font-mono text-[10px]">
              {month}M
            </text>
          ))}
          <path d={path(baseline)} fill="none" stroke="var(--foreground)" strokeOpacity="0.5" strokeDasharray="5 5" strokeWidth="1.5" />
          <path d={path(adjusted)} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
        </svg>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
          <li className="flex items-center gap-2">
            <span className="w-5 border-t border-dashed border-foreground/50" aria-hidden="true" />
            Baseline vector · index 100
          </li>
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-accent" aria-hidden="true" />
            Adjusted vector · index {index}
          </li>
        </ul>
      </div>
      <div className="border border-line p-6">
        <label htmlFor={id} className="text-[11px] uppercase tracking-[0.12em] text-muted">
          Collateral prepayment index
        </label>
        <p className="mt-3 font-serif text-5xl leading-none">{index}</p>
        <input
          id={id}
          type="range"
          min={60}
          max={140}
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
          className="mt-5 w-full accent-[var(--accent)]"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
          <span>60</span>
          <span>140</span>
        </div>
        <dl className="mt-7 divide-y divide-line border-y border-line text-sm">
          <div className="flex justify-between py-3">
            <dt className="text-muted">Baseline peak CPR</dt>
            <dd className="font-mono">{Math.max(...baseline).toFixed(1)}%</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt>Adjusted peak CPR</dt>
            <dd className="font-mono">{Math.max(...adjusted).toFixed(1)}%</dd>
          </div>
        </dl>
        <Note>
          Illustrative: baseline vector × index ÷ 100. How indices enter a cash-flow model is set by
          your own methodology.
        </Note>
      </div>
    </div>
  );
}

const lenses = {
  default: {
    label: "Insurer view · default index",
    shares: [6, 18, 34, 24, 13, 5],
    reading: "Higher default indices point to greater potential claim exposure.",
  },
  prepayment: {
    label: "Servicer view · prepayment index",
    shares: [11, 23, 33, 20, 9, 4],
    reading: "Higher prepayment indices point to faster runoff of servicing balances.",
  },
};

function BookToggle() {
  const [lens, setLens] = useState<keyof typeof lenses>("default");
  const current = lenses[lens];
  const elevated = current.shares.slice(3).reduce((sum, share) => sum + share, 0);
  return (
    <div>
      <Segmented
        label="Portfolio lens"
        value={lens}
        onChange={setLens}
        options={[
          { id: "default", label: lenses.default.label },
          { id: "prepayment", label: lenses.prepayment.label },
        ]}
      />
      <div className="mt-6 grid gap-8 border border-line p-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Share of balance by index band</p>
          <div className="mt-4 flex h-10 w-full overflow-hidden border border-foreground/10">
            {bands.map((band, index) => (
              <span
                key={band.id}
                className="h-full transition-[width] duration-300"
                style={{ width: `${current.shares[index]}%`, background: band.color }}
                title={`${band.label}: ${current.shares[index]}%`}
              />
            ))}
          </div>
          <ul className="mt-5 grid grid-cols-3 gap-x-4 gap-y-3 sm:grid-cols-6">
            {bands.map((band, index) => (
              <li key={band.id} className="text-xs">
                <span className="flex items-center gap-1.5 font-mono text-muted">
                  <span className="h-2 w-2 border border-foreground/20" style={{ background: band.color }} />
                  {band.label}
                </span>
                <span className="mt-1 block font-mono text-sm">{current.shares[index]}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Balance at index 110+</p>
          <p className="mt-3 font-serif text-6xl leading-none">{elevated}%</p>
          <p className="mt-4 text-sm leading-6 text-muted">{current.reading}</p>
        </div>
      </div>
      <Note>Hypothetical portfolio for illustration. Not live client data.</Note>
    </div>
  );
}

const scored = Object.values(stateDefaults)
  .filter((state): state is { name: string; score: number } => state.score !== null)
  .map((state) => ({ name: state.name, index: Math.round(state.score * 100) }))
  .sort((a, b) => a.name.localeCompare(b.name));
const byRisk = [...scored].sort((a, b) => b.index - a.index);

function StateBenchmark() {
  const id = useId();
  const [name, setName] = useState("Michigan");
  const state = scored.find((entry) => entry.name === name) ?? scored[0];
  const rank = byRisk.findIndex((entry) => entry.name === state.name) + 1;
  const band = bandFor(state.index / 100);
  const position = (index: number) => `${((index - 40) / 130) * 100}%`;
  return (
    <div className="border border-line p-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <label htmlFor={id} className="text-[11px] uppercase tracking-[0.12em] text-muted">
            Select a state
          </label>
          <select id={id} value={name} onChange={(event) => setName(event.target.value)} className="field mt-3">
            {scored.map((entry) => (
              <option key={entry.name}>{entry.name}</option>
            ))}
          </select>
          <dl className="mt-6 grid grid-cols-3 border-y border-line">
            <div className="py-4">
              <dt className="text-[11px] text-muted">Default index</dt>
              <dd className="mt-2 font-serif text-4xl leading-none">{state.index}</dd>
            </div>
            <div className="border-l border-line py-4 pl-4">
              <dt className="text-[11px] text-muted">Band</dt>
              <dd className="mt-2 flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 border border-foreground/20" style={{ background: band.color }} />
                {band.name}
              </dd>
            </div>
            <div className="border-l border-line py-4 pl-4">
              <dt className="text-[11px] text-muted">Rank by risk</dt>
              <dd className="mt-2 font-mono text-sm">
                {rank} of {scored.length}
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Position among scored jurisdictions</p>
          <div className="relative mt-10 h-16" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
            <div className="absolute inset-y-0 w-px bg-foreground/50" style={{ left: position(100) }}>
              <span className="absolute -top-6 -translate-x-1/2 font-mono text-[10px] text-muted">100</span>
            </div>
            {scored.map((entry) => (
              <span
                key={entry.name}
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all ${
                  entry.name === state.name ? "z-10 h-8 w-1.5 bg-accent" : "h-4 w-px bg-foreground/35"
                }`}
                style={{ left: position(entry.index) }}
              />
            ))}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-muted">
            <span>Lower risk</span>
            <span>Higher risk</span>
          </div>
        </div>
      </div>
      <Note>ForeScore default by state, indexed to 100. Connecticut is not scored.</Note>
    </div>
  );
}

const demos: Record<PracticeKind, () => React.ReactNode> = {
  "index-slider": IndexSlider,
  "pool-toggle": PoolToggle,
  "market-monitor": MarketMonitor,
  "cecl-stress": CeclStress,
  "prepay-slider": PrepaySlider,
  "book-toggle": BookToggle,
  "state-benchmark": StateBenchmark,
};

export function Practice({ kind }: { kind: PracticeKind }) {
  const Demo = demos[kind];
  return <Demo />;
}
