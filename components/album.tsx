"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Album } from "@/content/site";

/** Slight tilts, so an open album looks stuck in by hand. */
const tilts = ["-rotate-1", "rotate-1", "rotate-[0.6deg]", "-rotate-[1.4deg]"];

/**
 * Wraps its children in a button that opens the album full screen.
 * A native <dialog> handles Escape, focus and the background for us.
 */
export function AlbumButton({
  title,
  photos,
  className = "",
  children,
}: Album & { className?: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Photos are only added once opened, so closed albums cost nothing to load.
  const [opened, setOpened] = useState(false);

  // Next.js keeps visited pages alive in the background. Close the album when
  // its page goes away, or it would keep the next page from scrolling.
  useEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  function open() {
    setOpened(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={className}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        onClose={() =>
          dialog.current?.querySelectorAll("video").forEach((v) => v.pause())
        }
        aria-label={`${title} photos`}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        className="m-auto max-h-[92dvh] w-[min(68rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-2xl bg-bg text-text backdrop:bg-black/70"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-bg px-5 py-3 sm:px-8">
          <p className="font-heading text-2xl font-extrabold tracking-tight">
            {title}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-lg border border-line bg-surface px-4 py-2 font-semibold hover:border-current"
          >
            Close
          </button>
        </div>
        {opened && (
          <ul className="gap-6 p-5 sm:columns-2 sm:p-8 lg:columns-3">
            {photos.map(({ src, alt, width, height, caption, video }, i) => (
              <li
                key={src}
                style={{ "--i": Math.min(i, 8) } as CSSProperties}
                className={`album-photo mb-7 break-inside-avoid transition-transform hover:rotate-0 ${tilts[i % tilts.length]}`}
              >
                <figure>
                  {video ? (
                    <video
                      src={video}
                      poster={src}
                      width={width}
                      height={height}
                      controls
                      playsInline
                      preload="none"
                      aria-label={alt}
                      className="h-auto w-full rounded-lg"
                    />
                  ) : (
                    <Image
                      src={src}
                      alt={alt}
                      width={width}
                      height={height}
                      sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw"
                      className="h-auto w-full rounded-lg shadow-[0_4px_14px_rgb(0_0_0/0.22)]"
                    />
                  )}
                  {caption && (
                    <figcaption className="mt-2 text-sm">{caption}</figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        )}
      </dialog>
    </>
  );
}
