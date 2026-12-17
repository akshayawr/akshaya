import { site } from "@/content/site";
import { LinkedInIcon } from "./icons";
import { PhotoPile } from "./photo-pile";
import { ResumeButton } from "./resume-button";

const secondaryButton =
  "inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 font-semibold hover:border-current";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-2 lg:gap-16"
    >
      <div>
        <h1
          id="hero-heading"
          className="text-5xl leading-[1.02] sm:text-6xl xl:text-7xl"
        >
          {site.name}
        </h1>
        <p className="mt-5 max-w-[34ch] text-balance text-lg sm:text-xl">{site.tagline}</p>
        <p className="mt-2 max-w-[40ch] text-balance text-muted">{site.lookingFor}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ResumeButton />
          <a href={site.links.linkedin} className={secondaryButton}>
            <LinkedInIcon />
            LinkedIn
          </a>
          <a href="#contact" className={secondaryButton}>
            Say hi
          </a>
        </div>
      </div>
      <PhotoPile />
    </section>
  );
}
