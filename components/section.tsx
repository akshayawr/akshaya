/** Shared frame for every section. Use level 1 for the title of a page. */
export function Section({
  id,
  title,
  level = 2,
  children,
}: {
  id: string;
  title: string;
  level?: 1 | 2;
  children: React.ReactNode;
}) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`mx-auto max-w-6xl px-4 sm:px-8 ${
        level === 1 ? "pt-12 sm:pt-16" : "pt-16 sm:pt-24"
      }`}
    >
      <Heading
        id={`${id}-heading`}
        className={level === 1 ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}
      >
        {title}
      </Heading>
      <div className="mt-6 sm:mt-8">{children}</div>
    </section>
  );
}
