const accent = "#F5B544";
const baseline = 250;

const prepayment = Array.from({ length: 22 }, (_, i) => {
  const x = 38 + i * 15.8;
  const height = 18 + 168 * Math.exp(-(((i - 8) / 5.2) ** 2));
  return { x, top: baseline - height };
});

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <>
      {[60, 123, 186, baseline].map((y) => (
        <line
          key={y}
          x1="32"
          x2="376"
          y1={y}
          y2={y}
          stroke="#fff"
          strokeOpacity={y === baseline ? 0.28 : 0.08}
        />
      ))}
      <text x="32" y="30" fill="#fff" fillOpacity="0.55" fontSize="11" letterSpacing="1.6">
        {label}
      </text>
      {children}
      <g fill="#fff" fillOpacity="0.4" fontSize="11" fontFamily="var(--font-geist-mono)">
        <text x="32" y="274">0</text>
        <text x="147" y="274">10</text>
        <text x="261" y="274">20</text>
        <text x="376" y="274" textAnchor="end">
          30 YRS
        </text>
      </g>
    </>
  );
}

function DefaultChart() {
  const lead = "M32 246C90 244 130 230 170 196S250 112 300 92 360 80 376 78";
  return (
    <Frame label="CUMULATIVE DEFAULT">
      <defs>
        <linearGradient id="default-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.32" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M32 247C100 246 150 238 190 218S270 176 320 166 366 160 376 159"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.28"
        strokeWidth="1.25"
      />
      <path
        d="M32 246C96 245 140 234 180 208S262 146 312 132 364 124 376 123"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.4"
        strokeWidth="1.25"
      />
      <path d={`${lead}L376 ${baseline}H32Z`} fill="url(#default-fill)" />
      <path d={lead} fill="none" stroke={accent} strokeWidth="2.25" strokeLinecap="round" />
      <circle cx="376" cy="78" r="4.5" fill={accent} />
      <text x="364" y="62" textAnchor="end" fill="#fff" fontSize="13" fontFamily="var(--font-geist-mono)">
        118
      </text>
    </Frame>
  );
}

function PrepaymentChart() {
  const line = prepayment
    .map((bar, i) => `${i === 0 ? "M" : "L"}${(bar.x + 4.5).toFixed(1)} ${bar.top.toFixed(1)}`)
    .join("");
  const peak = prepayment[8];
  return (
    <Frame label="PREPAYMENT SPEED">
      {prepayment.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={bar.top}
          width="9"
          height={baseline - bar.top}
          fill="#fff"
          fillOpacity="0.16"
        />
      ))}
      <path d={line} fill="none" stroke={accent} strokeWidth="2.25" strokeLinejoin="round" />
      <circle cx={peak.x + 4.5} cy={peak.top} r="4.5" fill={accent} />
      <text
        x={peak.x + 16}
        y={peak.top + 4}
        fill="#fff"
        fontSize="13"
        fontFamily="var(--font-geist-mono)"
      >
        86
      </text>
    </Frame>
  );
}

function ValueChart() {
  return (
    <Frame label="HOME VALUE PATH">
      <defs>
        <linearGradient id="value-fill" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={accent} stopOpacity="0.36" />
          <stop offset="1" stopColor={accent} stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M210 146C260 126 320 104 376 86L376 176C320 164 260 154 210 146Z"
        fill="url(#value-fill)"
      />
      <path
        d="M32 214C64 210 88 196 116 194S164 176 188 160 204 150 210 146"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M210 146C260 138 320 124 376 122"
        fill="none"
        stroke={accent}
        strokeWidth="2.25"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <line x1="210" x2="210" y1="44" y2={baseline} stroke="#fff" strokeOpacity="0.35" strokeDasharray="3 4" />
      <text x="218" y="56" fill="#fff" fillOpacity="0.6" fontSize="11" letterSpacing="1.6">
        TODAY
      </text>
      <circle cx="376" cy="122" r="4.5" fill={accent} />
      <text x="364" y="108" textAnchor="end" fill="#fff" fontSize="13" fontFamily="var(--font-geist-mono)">
        94
      </text>
    </Frame>
  );
}

const charts = {
  default: DefaultChart,
  prepayment: PrepaymentChart,
  value: ValueChart,
};

export function MeasureMark({ kind }: { kind: keyof typeof charts }) {
  const Chart = charts[kind];
  return (
    <svg
      viewBox="0 0 400 290"
      className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <Chart />
    </svg>
  );
}
