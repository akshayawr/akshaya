import { site } from "@/content/site";
import { ResumeButton } from "./resume-button";
import { Skyline } from "./skyline";
import { TldrCard } from "./tldr-card";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate border-b border-line pb-44 pt-12 sm:pb-60 sm:pt-20"
    >
      <Skyline />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h1
            id="hero-heading"
            className="text-5xl leading-[1.02] sm:text-6xl xl:text-7xl"
          >
            {site.name}
          </h1>
          <p className="mt-5 max-w-[34ch] text-lg sm:text-xl">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ResumeButton />
            <a
              href="#contact"
              className="rounded-xl border border-line bg-surface px-5 py-3 font-semibold hover:border-current"
            >
              Say hi
            </a>
          </div>
        </div>
        <TldrCard />
      </div>
    </section>
  );
}
