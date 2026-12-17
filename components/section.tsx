/** Shared frame for every section below the hero. */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-4 pt-20 sm:px-8 sm:pt-28"
    >
      <h2 id={`${id}-heading`} className="text-3xl sm:text-4xl">
        {title}
      </h2>
      <div className="mt-6 sm:mt-8">{children}</div>
    </section>
  );
}
