import { stateDefaults } from "../data/state-defaults";

const readings = Object.values(stateDefaults)
  .filter((state): state is { name: string; score: number } => state.score !== null)
  .map((state) => ({ name: state.name, index: Math.round(state.score * 100) }))
  .sort((a, b) => a.name.localeCompare(b.name));

function Readings({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {readings.map((reading) => {
        const above = reading.index >= 100;
        return (
          <li
            key={reading.name}
            className="flex items-baseline gap-2.5 border-r border-line px-6 text-sm whitespace-nowrap"
          >
            <span className="text-muted">{reading.name}</span>
            <span className="font-mono text-[13px] text-foreground">{reading.index}</span>
            <span className={`text-[10px] ${above ? "text-[#D97706]" : "text-muted"}`} aria-hidden="true">
              {above ? "▲" : "▼"}
            </span>
            <span className="sr-only">{above ? "at or above the base of 100" : "below the base of 100"}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function StateTicker() {
  return (
    <div role="region" aria-label="ForeScore default by state" className="border-t border-line">
      <div className="flex h-16 items-stretch">
        <div className="hidden shrink-0 items-center gap-3 border-r border-line px-5 sm:flex sm:px-8">
          <span className="h-1.5 w-1.5 bg-[#D97706]" aria-hidden="true" />
          <p className="eyebrow uppercase text-foreground">Default index · by state</p>
        </div>
        <div className="ticker relative flex min-w-0 flex-1 items-center overflow-hidden">
          <div className="ticker-track flex">
            <Readings />
            <Readings hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
