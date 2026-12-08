const credibility = [
  { figure: "Since 2006", label: "Supporting Fitch Ratings’ mortgage credit risk analytics" },
  { figure: "1990", label: "Founded on academic mortgage research" },
  { figure: "30 years", label: "Life-of-loan forecast horizon" },
  { figure: "ZIP-level", label: "Matched by ZIP code and origination date" },
];

export function CredibilityStrip({
  items = credibility,
  label = "Institutional credibility",
}: {
  items?: { figure: string; label: string }[];
  label?: string;
}) {
  return (
    <section aria-label={label} className="border-y border-line">
      <dl className="mx-auto grid max-w-[1120px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.figure}
            className={`py-7 ${index % 2 ? "border-l border-line pl-5 sm:pl-8" : "pr-5"} ${
              index > 1 ? "border-t border-line lg:border-t-0" : ""
            } ${index === 2 ? "lg:border-l lg:pl-8" : ""} ${index ? "lg:pl-8" : ""}`}
          >
            <dt className="font-serif text-3xl leading-none">{item.figure}</dt>
            <dd className="mt-3 max-w-[15rem] text-sm leading-5 text-muted">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
