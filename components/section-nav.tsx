"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Section links, with the one you're reading highlighted. */
export function SectionNav({ className = "" }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const { id } of site.nav) {
        const section = document.getElementById(id);
        if (!section) continue;
        const reached =
          section.getBoundingClientRect().top <= window.innerHeight * 0.4;
        if (reached || atBottom) current = id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <nav aria-label="Sections" className={className}>
      <ul className="flex justify-between sm:justify-start sm:gap-2">
        {site.nav.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="block border-b-2 border-transparent py-2 text-sm font-medium text-muted hover:text-text aria-[current]:border-amber aria-[current]:text-text sm:mx-2"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
