import { site } from "@/content/site";
import { Section } from "./section";

export function Now() {
  return (
    <Section id="now" title="Now">
      <p className="font-mono text-sm text-muted">{site.now.date}</p>
      <ul className="mt-3 space-y-2 text-lg">
        {site.now.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </Section>
  );
}
