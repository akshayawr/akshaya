import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/content/site";

// Phase 2 replaces these with the real sections.
const upNext = ["about", "projects", "leadership"];

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-amber px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        {site.nav
          .filter(({ id }) => upNext.includes(id))
          .map(({ id, label }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="mx-auto min-h-[45svh] max-w-6xl px-4 py-20 sm:px-8"
            >
              <h2 id={`${id}-heading`} className="text-3xl sm:text-4xl">
                {label}
              </h2>
              <p className="mt-3 text-muted">Placeholder. Coming in Phase 2.</p>
            </section>
          ))}
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 text-sm text-muted sm:px-8">
          <p>
            {site.footer.builtBy} Last updated {site.footer.lastUpdated}.
          </p>
          <a
            href="#top"
            className="py-2 font-medium text-text underline decoration-line underline-offset-4 hover:decoration-current"
          >
            Back to top
          </a>
        </div>
      </footer>
    </MotionProvider>
  );
}
