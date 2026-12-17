import Image from "next/image";
import { site } from "@/content/site";

/** Where each photo sits in the pile, in the same order as heroPhotos. */
const spots = [
  "left-0 top-[3%] w-[55%] aspect-[4/3] -rotate-3",
  "left-[59%] top-0 w-[37%] aspect-[3/4] rotate-3",
  "left-[5%] top-[49%] w-[32%] aspect-[3/4] -rotate-2",
  "left-[40%] top-[55%] w-[54%] aspect-[4/3] rotate-2",
];

/** A loose pile of photos. Hovering one straightens it and brings it forward. */
export function PhotoPile() {
  return (
    <ul className="relative aspect-[10/9] w-full">
      {site.heroPhotos.map(({ src, alt, caption }, i) => (
        <li
          key={src}
          className={`absolute hover:z-10 hover:rotate-0 motion-safe:transition-transform motion-safe:duration-300 ${spots[i]}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            preload={i < 2}
            sizes="(min-width: 1024px) 300px, 55vw"
            className="rounded-lg object-cover shadow-[0_6px_18px_rgb(0_0_0/0.28)]"
          />
          {/* Captions sit on the outer edge, so the overlap never hides them. */}
          <span
            className={`absolute left-3 rounded-md bg-surface px-2 py-0.5 text-xs font-semibold sm:text-sm ${i < 2 ? "-top-2" : "-bottom-2"}`}
          >
            {caption}
          </span>
        </li>
      ))}
    </ul>
  );
}
