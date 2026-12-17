import type { CSSProperties } from "react";
import { site } from "@/content/site";

/** Splits text into letters that appear one by one, without breaking words across lines. */
function TypedText({ text, start }: { text: string; start: number }) {
  const words = text.split(" ");
  const starts = words.map(
    (_, w) => start + words.slice(0, w).join(" ").length + (w ? 1 : 0),
  );

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className="whitespace-nowrap">
              {Array.from(word).map((char, c) => (
                <span
                  key={c}
                  className="type-char"
                  style={{ "--i": starts[w] + c } as CSSProperties}
                >
                  {char}
                </span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

/** A chat bubble in the format of the dailyTLDR morning brief. */
export function TldrCard() {
  const { title, time, bullets } = site.tldr;
  const starts = bullets.map((_, b) =>
    bullets.slice(0, b).reduce((sum, { text }) => sum + text.length + 12, 0),
  );

  return (
    <section
      aria-labelledby="tldr-heading"
      className="relative rounded-3xl rounded-bl-none border border-line bg-surface p-5 sm:p-7"
    >
      {/* Bubble tail */}
      <svg
        viewBox="0 0 20 20"
        width="20"
        height="20"
        aria-hidden="true"
        className="absolute -bottom-px -left-[19px] hidden text-line sm:block"
      >
        <path
          d="M20 0v19.5H1C11 18 19.5 12 19.5 0"
          fill="var(--surface)"
          stroke="currentColor"
        />
        <path d="M20 0v19" stroke="var(--surface)" strokeWidth="2" />
      </svg>

      <h2 id="tldr-heading" className="text-lg text-accent-text">
        {title}
      </h2>
      <ul className="mt-4 space-y-4">
        {bullets.map(({ emoji, text }, b) => (
          <li key={text} className="flex gap-3 leading-snug sm:text-lg sm:leading-snug">
            <span
              aria-hidden="true"
              className="type-char"
              style={{ "--i": Math.max(0, starts[b] - 4) } as CSSProperties}
            >
              {emoji}
            </span>
            <span>
              <TypedText text={text} start={starts[b]} />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-right font-mono text-xs text-muted">
        {time}
      </p>
    </section>
  );
}
