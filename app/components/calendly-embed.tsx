"use client";

import Script from "next/script";

export const calendlyUrl = "https://calendly.com/capozza-ufanet/30min";

const embedUrl =
  `${calendlyUrl}?hide_gdpr_banner=1&hide_event_type_details=1&hide_landing_page_details=1` +
  "&background_color=ffffff&text_color=000000&primary_color=d97706";

export function CalendlyEmbed() {
  return (
    <div className="overflow-hidden border border-line bg-card">
      <div
        className="calendly-inline-widget w-full"
        data-url={embedUrl}
        style={{ minWidth: "320px", height: "660px" }}
      />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <noscript>
        <div className="flex items-center justify-center px-6 py-16 text-center">
          <p className="max-w-sm text-sm leading-6 text-muted">
            <a
              className="text-foreground underline decoration-line underline-offset-4"
              href={calendlyUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open the 30-minute booking page
            </a>
            .
          </p>
        </div>
      </noscript>
    </div>
  );
}
