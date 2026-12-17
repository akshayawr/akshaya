import Link from "next/link";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { PageNav } from "./page-nav";
import { ThemeToggle } from "./theme-toggle";

const iconLink =
  "grid size-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-text sm:size-10";

/**
 * Resume, LinkedIn, GitHub and email stay one tap away at every width.
 * On phones the page links wrap to a second row instead of hiding in a menu.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-1 px-4 pt-2 sm:px-8 md:py-2">
        <Link
          href="/"
          className="mr-auto py-2 font-heading font-extrabold md:mr-6"
        >
          {site.shortName}
          <span className="sr-only">, home</span>
        </Link>

        <PageNav className="order-last w-full md:order-none md:mr-auto md:w-auto" />

        <a href={site.links.github} aria-label="GitHub" className={iconLink}>
          <GitHubIcon />
        </a>
        <a href={site.links.linkedin} aria-label="LinkedIn" className={iconLink}>
          <LinkedInIcon />
        </a>
        <a
          href={`mailto:${site.links.email}`}
          aria-label={`Email ${site.shortName}`}
          className={iconLink}
        >
          <MailIcon />
        </a>
        <ThemeToggle />
        <a
          href={site.links.resume}
          target="_blank"
          rel="noopener"
          className="ml-1 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-on-accent hover:bg-accent-hover"
        >
          Resume
          <span className="sr-only"> (PDF, opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
