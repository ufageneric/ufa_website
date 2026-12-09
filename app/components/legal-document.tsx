import Link from "next/link";
import { SiteShell } from "./site-shell";

const related = [
  ["Privacy Policy", "/privacy"],
  ["Terms of Use", "/terms"],
  ["Model disclosures", "/disclosures"],
] as const;

export function LegalDocument({
  eyebrow,
  title,
  lede,
  sections,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  sections: { heading: string; body: React.ReactNode[] }[];
}) {
  return (
    <SiteShell>
      <article className="mx-auto max-w-[760px] px-5 py-16 sm:px-8 sm:py-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{eyebrow}</p>
        <h1 className="mt-5 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted">{lede}</p>
        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          Updated December 9, 2026
        </p>

        <div className="mt-14 space-y-12 border-t border-line pt-14">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-serif text-2xl tracking-tight">{section.heading}</h2>
              {section.body.map((paragraph, index) => (
                <p key={index} className="text-[15px] leading-7 text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <nav aria-label="Related policies" className="mt-16 border-t border-line pt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {related.map(([label, href]) => (
              <li key={href}>
                <Link className="text-muted underline decoration-line underline-offset-4 hover:text-foreground" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </SiteShell>
  );
}
