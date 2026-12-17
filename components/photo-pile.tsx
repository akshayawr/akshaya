"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";

/** Where each photo sits, in the same order as each hand in heroPhotos. */
const spots = [
  "left-0 top-[2%] w-[53%] aspect-[4/3] -rotate-3",
  "left-[51%] top-[9%] w-[48%] aspect-[4/3] rotate-3",
  "left-[5%] top-[46%] w-[34%] aspect-[3/4] -rotate-2",
  "left-[41%] top-[54%] w-[54%] aspect-[4/3] rotate-2",
];

/** Where each photo flies in from when a new hand is dealt. */
const from = [
  { x: -120, y: -80, rotate: -25 },
  { x: 120, y: -80, rotate: 25 },
  { x: -120, y: 90, rotate: -20 },
  { x: 120, y: 90, rotate: 20 },
];

const touchQuery = "(pointer: coarse)";

function useIsTouch() {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(touchQuery);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => matchMedia(touchQuery).matches,
    () => true,
  );
}

/** A pile of photos you can pick up and throw around, or shuffle. */
export function PhotoPile() {
  const area = useRef<HTMLDivElement>(null);
  const [hand, setHand] = useState(0);
  // The photo touched last goes on top.
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const isTouch = useIsTouch();
  const photos = site.heroPhotos[hand];

  function bringToFront(i: number) {
    setOrder((current) => [...current.filter((n) => n !== i), i]);
  }

  function shuffle() {
    setHand((current) => (current + 1) % site.heroPhotos.length);
    setOrder([0, 1, 2, 3]);
  }

  return (
    <div>
      <div ref={area} className="relative aspect-[10/9] w-full">
        <AnimatePresence initial={false}>
          {photos.map(({ src, alt, caption }, i) => (
            <m.div
              key={src}
              // Sideways only on touch, so a swipe up still scrolls the page.
              drag={isTouch ? "x" : true}
              dragConstraints={area}
              dragElastic={0.25}
              whileHover={{ scale: 1.04 }}
              whileDrag={{ scale: 1.08 }}
              onPointerDown={() => bringToFront(i)}
              initial={{ ...from[i], opacity: 0, scale: 0.8 }}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
              exit={{ ...from[i], opacity: 0, scale: 0.8 }}
              transition={{
                type: "spring",
                stiffness: 170,
                damping: 19,
                delay: i * 0.05,
              }}
              style={{ zIndex: order.indexOf(i) }}
              className={`absolute cursor-grab select-none active:cursor-grabbing ${spots[i]}`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                draggable={false}
                preload={hand === 0 && i < 2}
                sizes="(min-width: 1024px) 300px, 55vw"
                className="rounded-lg object-cover shadow-[0_6px_18px_rgb(0_0_0/0.28)]"
              />
              {caption && (
                // Captions sit on the outer edge, so the overlap doesn't hide them.
                <span
                  className={`absolute left-3 rounded-md bg-surface px-2 py-0.5 text-xs font-semibold sm:text-sm ${i < 2 ? "-top-2" : "-bottom-2"}`}
                >
                  {caption}
                </span>
              )}
            </m.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-2 flex items-center justify-center gap-4">
        <p className="text-sm text-muted">Drag them around, or</p>
        <button
          type="button"
          onClick={shuffle}
          className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-semibold hover:border-current motion-safe:transition-transform motion-safe:active:scale-90"
        >
          Shuffle photos
        </button>
      </div>
    </div>
  );
}
