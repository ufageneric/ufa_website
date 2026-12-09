"use client";

export function Range({
  id,
  value,
  onChange,
  label,
  valueText,
  min = 50,
  max = 250,
}: {
  id: string;
  value: number;
  onChange: (value: number) => void;
  label: string;
  valueText: string;
  min?: number;
  max?: number;
}) {
  const position = ((value - min) / (max - min)) * 100;
  const baseline = ((100 - min) / (max - min)) * 100;

  return (
    <div>
      <div className="relative">
        <div
          className="h-3 w-full"
          style={{ background: "linear-gradient(90deg, #fbf3e4 0%, #f5b544 40%, #b45309 100%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute -top-2 bottom-[-0.5rem] w-px bg-foreground/60"
          style={{ left: `${baseline}%` }}
          aria-hidden="true"
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          aria-label={label}
          aria-valuetext={valueText}
          className="peer absolute inset-x-0 -top-3 z-10 h-9 w-full cursor-pointer opacity-0"
        />
        <div
          className="pointer-events-none absolute -top-2.5 h-8 w-1.5 -translate-x-1/2 bg-foreground outline-offset-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-foreground"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="mt-4 flex justify-between font-mono text-xs text-muted" aria-hidden="true">
        <span>{min}%</span>
        <span>100%</span>
        <span>{max}%</span>
      </div>
    </div>
  );
}
