import { site } from "@/content/site";
import { DownloadIcon } from "./icons";

/** Opens the PDF in a new tab; the arrow downloads it directly. */
export function ResumeButton() {
  return (
    <div className="inline-flex overflow-visible rounded-xl bg-accent font-semibold text-on-accent">
      <a
        href={site.links.resume}
        target="_blank"
        rel="noopener"
        className="rounded-l-xl px-5 py-3 hover:bg-accent-hover"
      >
        Resume
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
      <a
        href={site.links.resume}
        download
        aria-label="Download resume PDF"
        title="Download resume PDF"
        className="grid w-12 place-items-center rounded-r-xl border-l border-on-accent/30 hover:bg-accent-hover"
      >
        <DownloadIcon />
      </a>
    </div>
  );
}
