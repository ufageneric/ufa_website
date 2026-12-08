import type { Metadata } from "next";
import Link from "next/link";
import { CredibilityStrip } from "../components/solutions/credibility-strip";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "University Financial Associates was founded by finance professors on the idea that geography is as important as borrower credit in how a mortgage performs.",
};

const section = "mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28";

const principals = [
  {
    name: "Dennis R. Capozza, Ph.D.",
    role: "Leads UFA’s research",
    body: "Professor Emeritus of Finance at the University of Michigan Ross School of Business. He has published more than 100 peer-reviewed articles on mortgage risk, urban economics and real estate finance, and his consulting work spans Fannie Mae, Freddie Mac, Citicorp and GE Capital.",
  },
  {
    name: "Lawrence M. Benveniste, Ph.D.",
    role: "Finance academic",
    body: "An active academic with deep institutional consulting experience.",
  },
  {
    name: "Ryan D. Israelsen, Ph.D.",
    role: "Finance academic",
    body: "An active academic with deep institutional consulting experience.",
  },
];

const record = [
  ["1990", "Founded by finance professors to advance mortgage risk analytics through local economic research."],
  ["1997", "Mortgage Default in Local Markets published in Real Estate Economics."],
  ["2006", "ForeScore integrated into Fitch Ratings’ life-of-loan mortgage default analytics."],
  ["Today", "ForeScore available to institutional investors for the first time."],
];

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1120px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <p className="eyebrow uppercase text-muted">About UFA</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <h1 className="font-serif text-[2.6rem] leading-[1.06] tracking-[0.004em] text-balance sm:text-6xl lg:text-[4.25rem]">
            Geography matters as much as credit.{" "}
            <span className="italic text-muted">We have studied it for three decades.</span>
          </h1>
          <p className="text-lg leading-8 text-muted lg:text-xl lg:leading-[1.6]">
            University Financial Associates turns peer-reviewed research on local housing and
            economic conditions into ForeScore, a practical measure of mortgage risk for the life
            of the loan.
          </p>
        </div>
      </section>

      <CredibilityStrip />

      <section className="theme-dark">
        <div className={`${section} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <p className="eyebrow uppercase text-muted">Our origin</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
              Founded on a contrarian idea.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-muted">
            <p>
              Two finance professors founded UFA on the conviction that where a borrower lives is
              as important as their credit in determining how a mortgage performs.
            </p>
            <p>
              Mortgage performance is shaped by local economic conditions: employment shocks,
              housing supply, price cycles and migration flows. These forces diverge sharply
              across markets and move independently of national trends.
            </p>
            <p>
              ForeScore is that research made actionable. It produces scores for each ZIP code and
              origination date, indexed to a base of 100, so institutions can carry forward-looking
              location risk directly into their own models.
            </p>
          </div>
        </div>
      </section>

      <section className={section}>
        <p className="eyebrow uppercase text-muted">Leadership</p>
        <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.12] tracking-[0.004em] text-balance sm:text-[3.25rem]">
          Academics with institutional experience.
        </h2>
        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {principals.map((person) => (
            <li key={person.name} className="border-t border-foreground pt-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{person.role}</p>
              <h3 className="mt-4 font-serif text-2xl leading-tight">{person.name}</h3>
              <p className="mt-4 text-base leading-7 text-muted">{person.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="theme-dark">
        <div className={section}>
          <p className="eyebrow uppercase text-muted">Fitch Ratings partnership</p>
          <figure className="mt-10 max-w-4xl">
            <blockquote className="border-l-2 border-accent pl-6 font-serif text-2xl leading-[1.45] sm:pl-10 sm:text-[2.1rem]">
              “UFA has been a strategic partner to Fitch Ratings for over 20 years. In addition to
              providing ForeScores for default, they have consistently demonstrated transparency and
              a solutions-oriented approach. Their insights have helped inform our responses to
              residential mortgage market changes.”
            </blockquote>
            <figcaption className="mt-6 pl-6 text-sm text-muted sm:pl-10">Fitch Ratings</figcaption>
          </figure>
          <p className="mt-14 max-w-2xl text-lg leading-8 text-muted">
            ForeScore was developed with Fitch Ratings to provide the standardized metrics its
            life-of-loan default model required. That relationship shaped the product, and it is
            now available to institutional investors.
          </p>
        </div>
      </section>

      <section className={section}>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow uppercase text-muted">Our record</p>
            <ol className="mt-8 border-t border-line">
              {record.map(([year, text]) => (
                <li key={year} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-6 border-b border-line py-6">
                  <span className="font-serif text-2xl">{year}</span>
                  <span className="text-base leading-7 text-muted">{text}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/research"
              className="mt-6 inline-flex text-sm underline decoration-line underline-offset-4 hover:decoration-foreground"
            >
              Explore our research →
            </Link>
          </div>
          <div className="bg-card p-8 sm:p-10">
            <p className="eyebrow uppercase text-muted">Ann Arbor, Michigan</p>
            <p className="mt-6 font-serif text-3xl leading-tight">
              555 East William Street
              <br />
              Suite 101
              <br />
              Ann Arbor, MI 48104
            </p>
            <p className="mt-6 text-base leading-8 text-muted">
              <a className="hover:text-foreground" href="tel:+17349983314">
                (734) 998-3314
              </a>
              <br />
              <a className="hover:text-foreground" href="mailto:info@ufanet.com">
                info@ufanet.com
              </a>
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-12 items-center bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/80"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
