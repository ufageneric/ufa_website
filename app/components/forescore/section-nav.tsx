"use client";

import { useEffect, useState } from "react";

export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[4.5rem] z-30 max-w-full overflow-x-auto border-b border-line bg-background/95 backdrop-blur [scrollbar-width:none] supports-[backdrop-filter]:bg-background/85"
    >
      <ul className="mx-auto flex w-max min-w-full max-w-[1120px] gap-6 px-5 sm:px-8 lg:gap-8">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              className={`relative flex h-12 items-center text-[13px] transition-colors ${
                active === section.id ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {section.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-accent transition-opacity ${
                  active === section.id ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
