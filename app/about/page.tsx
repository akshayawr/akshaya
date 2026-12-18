import type { Metadata } from "next";
import { About } from "@/components/about";
import { NextPage } from "@/components/covers";
import { Life } from "@/components/life";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(site.pages.about);

export default function AboutPage() {
  return (
    <>
      <About />
      <Life />
      <NextPage {...site.pages.projects} />
    </>
  );
}
