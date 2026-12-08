import { bandFor, bands } from "../../data/bands";
import type { HeroKind } from "../../data/solutions";
import { stateDefaults } from "../../data/state-defaults";
import { statePaths } from "../../data/state-paths";

function Panel({
  label,
  note = "Illustrative — not live client data",
  children,
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="border border-line bg-card">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em]">{label}</span>
        <span className="text-right font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{note}</span>
      </figcaption>
      {children}
    </figure>
  );
}

function Metrics({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
      {items.map(([label, value], index) => (
        <div
          key={label}
          className={`border-line px-5 py-4 ${index % 2 ? "border-l" : ""} ${index > 1 ? "border-t sm:border-t-0" : ""} ${
            index === 2 ? "sm:border-l" : ""
          }`}
        >
          <dt className="text-[11px] leading-4 text-muted">{label}</dt>
          <dd className="mt-2 whitespace-nowrap font-serif text-[1.65rem] leading-none">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function BandBars({ shares, title }: { shares: number[]; title: string }) {
  return (
    <div className="px-5 py-5">
      <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {bands.map((band, index) => (
          <li key={band.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-xs">
            <span className="font-mono text-muted">{band.label}</span>
            <span className="h-2.5 bg-foreground/[0.06]">
              <span
                className="block h-full border border-foreground/10"
                style={{ width: `${(shares[index] / Math.max(...shares)) * 100}%`, background: band.color }}
              />
            </span>
            <span className="text-right font-mono">{shares[index]}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const exposure: Record<string, number> = {
  "06": 0.95, "48": 0.75, "12": 0.85, "36": 0.5, "34": 0.6, "17": 0.5, "13": 0.4, "04": 0.45,
  "08": 0.3, "53": 0.3, "37": 0.35, "26": 0.45, "39": 0.3, "42": 0.35, "51": 0.25, "32": 0.3,
};

function PortfolioDashboard() {
  return (
    <Panel label="Residential credit portfolio">
      <Metrics
        items={[
          ["Unpaid principal balance", "$500M"],
          ["ZIP codes covered", "840"],
          ["Weighted default index", "118"],
          ["Weighted prepayment index", "92"],
        ]}
      />
      <div className="grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="border-b border-line px-5 py-5 sm:border-b-0 sm:border-r">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Geographic exposure</p>
          <svg viewBox="0 0 960 600" className="mt-3 h-auto w-full" aria-hidden="true">
            {statePaths.map((state) => (
              <path
                key={state.fips}
                d={state.d}
                fill={exposure[state.fips] ? "var(--foreground)" : "var(--line)"}
                fillOpacity={exposure[state.fips] ?? 1}
                stroke="var(--card)"
                strokeWidth="1.5"
              />
            ))}
          </svg>
          <p className="mt-3 flex items-baseline justify-between border-t border-line pt-3 text-xs text-muted">
            Exposure to elevated-risk markets (index 130+)
            <span className="font-serif text-xl text-foreground">24%</span>
          </p>
        </div>
        <BandBars title="Balance by default index band" shares={[3, 10, 30, 33, 16, 8]} />
      </div>
    </Panel>
  );
}

const tape = [
  { id: "Loan 001", fico: 740, ltv: "75%", def: 82, pre: 94 },
  { id: "Loan 002", fico: 740, ltv: "75%", def: 126, pre: 108 },
  { id: "Loan 003", fico: 740, ltv: "75%", def: 148, pre: 87 },
  { id: "Loan 004", fico: 740, ltv: "75%", def: 91, pre: 102 },
];

function IndexCell({ value }: { value: number }) {
  const elevated = value >= 110;
  return (
    <td className={`border-l border-line px-4 py-4 text-right font-mono ${elevated ? "bg-accent/15 text-foreground" : ""}`}>
      {value}
      {elevated ? <span className="ml-1.5 text-[10px] text-accent">▲</span> : null}
    </td>
  );
}

function LoanTape() {
  return (
    <Panel label="Loan tape · enriched with ForeScore">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] border-collapse text-sm">
          <thead>
            <tr className="text-[11px] uppercase tracking-[0.1em] text-muted">
              <th scope="col" className="px-4 py-3 text-left font-normal">Loan</th>
              <th scope="col" className="border-l border-line px-4 py-3 text-right font-normal">FICO</th>
              <th scope="col" className="border-l border-line px-4 py-3 text-right font-normal">LTV</th>
              <th scope="col" className="border-l border-line px-4 py-3 text-right font-normal text-foreground">Default index</th>
              <th scope="col" className="border-l border-line px-4 py-3 text-right font-normal text-foreground">Prepayment index</th>
            </tr>
          </thead>
          <tbody>
            {tape.map((loan) => (
              <tr key={loan.id} className="border-t border-line">
                <th scope="row" className="px-4 py-4 text-left font-mono font-normal">{loan.id}</th>
                <td className="border-l border-line px-4 py-4 text-right font-mono text-muted">{loan.fico}</td>
                <td className="border-l border-line px-4 py-4 text-right font-mono text-muted">{loan.ltv}</td>
                <IndexCell value={loan.def} />
                <IndexCell value={loan.pre} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-5 py-4 text-xs leading-5 text-muted">
        Identical borrower characteristics. Four different local markets. Highlighted cells sit at
        110 or above on an index base of 100.
      </p>
    </Panel>
  );
}

function BankMonitor() {
  return (
    <Panel label="Residential mortgage book">
      <Metrics
        items={[
          ["Mortgage balance", "$1.94B"],
          ["Loans", "8,400"],
          ["ZIP codes in footprint", "310"],
          ["Balance at index 110+", "30%"],
        ]}
      />
      <BandBars title="Balance by default index band" shares={[9, 24, 37, 18, 9, 3]} />
    </Panel>
  );
}

function cpr(index: number) {
  return Array.from({ length: 121 }, (_, month) => 9 * (index / 100) * (1 - Math.exp(-month / 14)) * (1 - month / 400));
}

function CashflowChart() {
  const x = (month: number) => 40 + (month / 120) * 340;
  const y = (value: number) => 200 - (value / 11) * 180;
  const line = (values: number[]) => values.map((v, m) => `${m ? "L" : "M"}${x(m).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const groups = [
    { label: "Group A · prepayment index 112", values: cpr(112), accent: true },
    { label: "Group B · prepayment index 84", values: cpr(84), accent: false },
  ];
  return (
    <Panel label="Collateral pool · CPR vectors">
      <Metrics
        items={[
          ["Collateral balance", "$425M"],
          ["Loans", "1,380"],
          ["States represented", "38"],
          ["Weighted default index", "109"],
        ]}
      />
      <div className="px-5 py-5">
        <svg viewBox="0 0 400 230" className="h-auto w-full" aria-hidden="true">
          {[0, 5, 10].map((tick) => (
            <g key={tick}>
              <line x1="40" x2="380" y1={y(tick)} y2={y(tick)} stroke="var(--line)" />
              <text x="32" y={y(tick) + 3} textAnchor="end" className="fill-muted font-mono text-[9px]">
                {tick}%
              </text>
            </g>
          ))}
          {[0, 36, 72, 108].map((month) => (
            <text key={month} x={x(month)} y="220" textAnchor="middle" className="fill-muted font-mono text-[9px]">
              {month}M
            </text>
          ))}
          {groups.map((group) => (
            <path
              key={group.label}
              d={line(group.values)}
              fill="none"
              stroke={group.accent ? "var(--accent)" : "var(--foreground)"}
              strokeWidth="2"
            />
          ))}
        </svg>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
          {groups.map((group) => (
            <li key={group.label} className="flex items-center gap-2">
              <span className={`h-0.5 w-5 ${group.accent ? "bg-accent" : "bg-foreground"}`} aria-hidden="true" />
              {group.label}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

const concentrations = [
  { market: "Market A", rif: "$142M", index: 131 },
  { market: "Market B", rif: "$118M", index: 97 },
  { market: "Market C", rif: "$96M", index: 144 },
  { market: "Market D", rif: "$88M", index: 82 },
  { market: "Market E", rif: "$74M", index: 118 },
];

function ExposureList() {
  return (
    <Panel label="Insured portfolio · risk in force">
      <Metrics
        items={[
          ["Risk in force", "$1.9B"],
          ["Policies", "41,200"],
          ["Weighted default index", "108"],
          ["Share at index 110+", "21%"],
        ]}
      />
      <div className="px-5 py-5">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Largest concentrations</p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {concentrations.map((row) => (
            <li key={row.market} className="grid grid-cols-[5rem_4rem_minmax(0,1fr)_2.5rem] items-center gap-3 py-3 text-xs">
              <span>{row.market}</span>
              <span className="font-mono text-muted">{row.rif}</span>
              <span className="relative h-2 bg-foreground/[0.06]">
                <span className="absolute inset-y-[-3px] left-[62.5%] w-px bg-foreground/40" aria-hidden="true" />
                <span
                  className="block h-full"
                  style={{ width: `${(row.index / 160) * 100}%`, background: bandFor(row.index / 100).color }}
                />
              </span>
              <span className="text-right font-mono">{row.index}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Vertical rule marks the index base of 100.</p>
      </div>
    </Panel>
  );
}

function BenchmarkHistogram() {
  const scored = Object.values(stateDefaults)
    .filter((state): state is { name: string; score: number } => state.score !== null)
    .map((state) => ({ name: state.name, index: Math.round(state.score * 100) }))
    .sort((a, b) => a.index - b.index);
  const counts = bands.map((band) => scored.filter((state) => bandFor(state.index / 100).id === band.id).length);
  const peak = Math.max(...counts);
  const median = scored[Math.floor(scored.length / 2)].index;
  return (
    <Panel label="ForeScore default by state" note="Indexed to 100 · Connecticut unscored">
      <Metrics
        items={[
          ["Scored jurisdictions", String(scored.length)],
          ["Median index", String(median)],
          [`Lowest · ${scored[0].name}`, String(scored[0].index)],
          [`Highest · ${scored[scored.length - 1].name}`, String(scored[scored.length - 1].index)],
        ]}
      />
      <div className="px-5 py-5">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Jurisdictions by band</p>
        <div className="mt-4 grid h-40 grid-cols-6 items-end gap-2 border-b border-foreground/30">
          {bands.map((band, index) => (
            <div key={band.id} className="flex h-full flex-col justify-end">
              <span className="mb-1.5 text-center font-mono text-xs">{counts[index]}</span>
              <span
                className="block border border-foreground/10"
                style={{ height: `${(counts[index] / peak) * 80}%`, background: band.color }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-6 gap-2">
          {bands.map((band) => (
            <span key={band.id} className="text-center font-mono text-[10px] text-muted">
              {band.label}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

const visuals: Record<HeroKind, () => React.ReactNode> = {
  portfolio: PortfolioDashboard,
  "loan-tape": LoanTape,
  "bank-monitor": BankMonitor,
  cashflow: CashflowChart,
  exposure: ExposureList,
  benchmark: BenchmarkHistogram,
};

export function HeroVisual({ kind }: { kind: HeroKind }) {
  const Visual = visuals[kind];
  return <Visual />;
}
