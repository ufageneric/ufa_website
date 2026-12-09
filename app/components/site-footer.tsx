import Link from "next/link";

const product = [
  ["ForeScore", "/forescore"],
  ["Institutional Solutions", "/solutions"],
  ["Data Licensing", "/forescore#licensing"],
  ["Request Sample Data", "/forescore#specifications"],
] as const;

const firm = [
  ["About Us", "/about"],
  ["Research", "/research"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
] as const;

const legal = [
  ["Privacy Policy", "/privacy"],
  ["Terms of Use", "/terms"],
  ["Model disclosures", "/disclosures"],
] as const;

function Column({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return (
    <nav aria-label={title}>
      <p className="text-[11px] font-medium uppercase tracking-[0.18em]">{title}</p>
      <ul className="mt-6 space-y-3 text-sm text-muted">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link className="transition-colors hover:text-foreground" href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="theme-dark border-t border-line">
      <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="max-w-sm">
            <p className="font-serif text-[2rem] leading-none tracking-tight">UFA</p>
            <p className="-mr-[0.46em] mt-5 text-[11px] font-medium uppercase tracking-[0.46em] text-muted">
              ForeScore
            </p>
            <p className="mt-6 text-sm leading-7 text-muted">
              Forward-looking mortgage risk intelligence for institutional investors and financial
              institutions.
            </p>
            <p className="mt-3 text-sm text-muted">Research-driven since 1990.</p>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            <Column title="Product" links={product} />
            <Column title="Firm" links={firm} />
            <nav aria-label="Contact" className="sm:col-span-2 lg:col-span-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em]">Contact</p>
              <address className="mt-6 not-italic text-sm leading-7 text-muted">
                <span className="block">
                  206 South Fifth Ave, Suite 195
                  <br />
                  Ann Arbor, MI 48104
                </span>
                <span className="mt-6 flex flex-col gap-2">
                  <a className="w-fit transition-colors hover:text-foreground" href="tel:+17349957172">
                    +1 734 995 7172
                  </a>
                  <a className="w-fit transition-colors hover:text-foreground" href="mailto:info@ufanet.com">
                    info@ufanet.com
                  </a>
                </span>
              </address>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-[1120px] px-5 py-6 text-xs leading-6 text-muted sm:px-8">
          ForeScore indices are scaled to a baseline of 100%. They describe how location changes
          default and prepayment risk relative to that baseline. They are inputs for a licensee’s
          own models, and they are not a probability, a credit score, a valuation, or investment
          advice.{" "}
          <Link className="text-foreground underline decoration-line underline-offset-4" href="/disclosures">
            Read the model disclosures
          </Link>
          .
        </p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 sm:px-8">
          <p className="text-xs text-muted">© 2026 University Financial Associates</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
            {legal.map(([label, href]) => (
              <li key={href}>
                <Link className="transition-colors hover:text-foreground" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
