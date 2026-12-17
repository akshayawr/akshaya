import Image from "next/image";
import { site, type Album } from "@/content/site";
import { AlbumButton } from "./album";
import { Section } from "./section";

export function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <ul>
        {site.leadership.map(
          ({ number, unit, role, org, dates, text, photos }) => (
            <li
              key={role}
              className="grid items-center gap-x-12 gap-y-5 border-t border-line py-8 md:grid-cols-[1fr_22rem]"
            >
              <div>
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-heading text-4xl font-extrabold tracking-tight text-accent">
                    {number}
                  </span>
                  <span className="font-semibold">{unit}</span>
                </p>
                <h3 className="mt-3 text-xl">{role}</h3>
                <p className="text-muted">{org}</p>
                <p className="mt-2 max-w-[56ch]">{text}</p>
                <p className="mt-2 font-mono text-sm text-muted">{dates}</p>
              </div>
              {photos.length > 0 && <RolePhotos title={role} photos={photos} />}
            </li>
          ),
        )}
      </ul>
    </Section>
  );
}

/** One photo shows as it is. More than one opens as an album. */
function RolePhotos({ title, photos }: Album) {
  const [cover] = photos;
  const picture = (
    <Image
      src={cover.src}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      sizes="(min-width: 768px) 352px, 92vw"
      className="aspect-[3/2] w-full rounded-xl object-cover"
    />
  );

  if (photos.length === 1) return picture;

  return (
    <AlbumButton
      title={title}
      photos={photos}
      className="group relative block w-full rounded-xl"
    >
      {picture}
      <span className="absolute bottom-3 right-3 rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent group-hover:bg-accent-hover">
        See all {photos.length} photos
      </span>
    </AlbumButton>
  );
}
