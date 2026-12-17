import { site, type Album } from "@/content/site";
import { AlbumButton } from "./album";
import { PhotoStack } from "./photo-stack";
import { Section } from "./section";

export function Life() {
  const { heading, albums } = site.life;

  return (
    <Section id="life" title={heading}>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-10 lg:grid-cols-5 lg:gap-x-8">
        {albums.map((album) => (
          <li key={album.title}>
            <AlbumStack {...album} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function AlbumStack({ title, photos }: Album) {
  return (
    <AlbumButton
      title={title}
      photos={photos}
      className="group block w-full rounded-xl text-left"
    >
      <PhotoStack
        photos={photos.map(({ src }) => src)}
        sizes="(min-width: 1024px) 240px, 45vw"
      />
      <span className="mt-5 block font-heading text-lg font-extrabold tracking-tight group-hover:text-accent">
        {title}
      </span>
      <span className="block text-sm text-muted">{photos.length} photos</span>
    </AlbumButton>
  );
}
