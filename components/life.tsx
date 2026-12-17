import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "./section";

/** Photos keep their own shape and stack into columns. */
export function Life() {
  const { heading, photos } = site.life;

  return (
    <Section id="life" title={heading}>
      <ul className="columns-2 gap-4 sm:gap-6 lg:columns-3">
        {photos.map(({ src, alt, width, height, caption }) => (
          <li key={src} className="mb-5 break-inside-avoid sm:mb-7">
            <figure>
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(min-width: 1024px) 340px, 46vw"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="mt-2 text-sm text-muted">
                {caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
