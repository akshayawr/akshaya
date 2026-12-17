import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Leadership } from "@/components/leadership";
import { Life } from "@/components/life";
import { MotionProvider } from "@/components/motion-provider";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { site } from "@/content/site";

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Leadership />
        <Skills />
        <Life />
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
