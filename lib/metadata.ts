import type { Metadata } from "next";
import { site, type Page } from "@/content/site";

/** The text and link preview for one page. */
export function pageMetadata({ href, label, description }: Page): Metadata {
  return {
    title: label,
    description,
    // Link previews (WhatsApp, LinkedIn) don't inherit this from the home
    // page, so each page sets its own.
    openGraph: {
      ...openGraph,
      title: `${label} | ${site.name}`,
      description,
      url: href,
    },
  };
}

export const openGraph = {
  type: "website",
  siteName: site.name,
  locale: "en_SG",
} as const;
