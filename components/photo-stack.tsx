import Image from "next/image";

/** Up to three photos in a stack, the first on top. They fan out on hover. */
export function PhotoStack({
  photos,
  sizes,
  focus,
  className = "aspect-square",
}: {
  photos: string[];
  sizes: string;
  focus?: "top";
  className?: string;
}) {
  const [cover, ...behind] = photos.slice(0, 3);

  return (
    <span className={`relative mx-2 block ${className}`}>
      {behind.reverse().map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes={sizes}
          className={`rounded-xl object-cover brightness-75 motion-safe:transition-transform motion-safe:duration-300 ${
            i === 0
              ? "rotate-6 group-hover:rotate-12"
              : "-rotate-3 group-hover:-rotate-6"
          }`}
        />
      ))}
      <Image
        src={cover}
        alt=""
        fill
        sizes={sizes}
        className={`rounded-xl object-cover shadow-[0_4px_14px_rgb(0_0_0/0.25)] ${
          focus === "top" ? "object-top" : ""
        }`}
      />
    </span>
  );
}
