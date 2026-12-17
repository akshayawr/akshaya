import Image from "next/image";
import { site, type Album } from "@/content/site";
import { AlbumButton } from "./album";
import { Section } from "./section";

export function Life() {
  const { heading, albums } = site.life;

  return (
    <Section id="life" title={heading}>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-4">
        {albums.map((album) => (
          <li key={album.title}>
            <AlbumStack {...album} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** The album's first three photos, stacked. They fan out on hover. */
function AlbumStack({ title, photos }: Album) {
  const [cover, ...behind] = photos.slice(0, 3);

  return (
    <AlbumButton
      title={title}
      photos={photos}
      className="group block w-full rounded-xl text-left"
    >
      <span className="relative mx-2 block aspect-square">
        {behind.reverse().map(({ src }, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 240px, 45vw"
            className={`rounded-xl object-cover brightness-75 motion-safe:transition-transform motion-safe:duration-300 ${
              i === 0
                ? "rotate-6 group-hover:rotate-12"
                : "-rotate-3 group-hover:-rotate-6"
            }`}
          />
        ))}
        <Image
          src={cover.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 240px, 45vw"
          className="rounded-xl object-cover shadow-[0_4px_14px_rgb(0_0_0/0.25)]"
        />
      </span>
      <span className="mt-5 block font-heading text-lg font-extrabold tracking-tight group-hover:text-accent">
        {title}
      </span>
      <span className="block text-sm text-muted">{photos.length} photos</span>
    </AlbumButton>
  );
}
