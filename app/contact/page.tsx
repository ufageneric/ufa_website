import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendlyEmbed, calendlyUrl } from "../components/calendly-embed";
import { ContactForm } from "../components/contact-form";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: "Talk to us",
  description:
    "Write about ForeScore licensing and sample data, or schedule a 30-minute briefing with University Financial Associates.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-[1120px] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">Talk to us</p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-[0.004em] sm:text-5xl">
            Get a reading, or license the feed.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted">
            Look up individual ZIP codes on demand, or license full data feeds for your portfolio and
            models.
          </p>
          <dl className="mt-10 space-y-5 text-sm leading-6">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Email</dt>
              <dd className="mt-1">
                <a className="underline decoration-line underline-offset-4" href="mailto:forescore@ufanet.com">
                  forescore@ufanet.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Phone</dt>
              <dd className="mt-1">
                <a className="underline decoration-line underline-offset-4" href="tel:+17349957172">
                  (734) 995-7172
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <Suspense fallback={<div className="h-96 border border-line bg-card" aria-hidden="true" />}>
          <ContactForm />
        </Suspense>
      </section>

      <section aria-labelledby="schedule-heading" className="border-t border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <div>
              <h2
                id="schedule-heading"
                className="font-serif text-2xl tracking-tight sm:text-[1.75rem]"
              >
                Or schedule 30 minutes
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                A short briefing on ForeScore, a sample extract, or how the indices fit your models.
              </p>
            </div>
            <a
              className="shrink-0 text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-foreground"
              href={calendlyUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open calendar
            </a>
          </div>
          <div className="mt-8">
            <CalendlyEmbed />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
