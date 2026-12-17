import { site } from "@/content/site";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-5">
        {site.skills.map(({ group, items }) => (
          <div key={group} className="sm:flex sm:items-baseline">
            <dt className="mb-2 font-semibold sm:mb-0 sm:w-32 sm:shrink-0">
              {group}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-surface px-3 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
