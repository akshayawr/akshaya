import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "./section";

export function About() {
  const { heading, paragraphs, photo } = site.about;

  return (
    <Section id="about" title={heading} level={1}>
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
        <div className="max-w-[60ch] space-y-4 text-lg">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={260}
          height={260}
          className="order-first size-40 rounded-3xl border border-line md:order-last md:ml-auto md:size-64"
        />
      </div>
    </Section>
  );
}
