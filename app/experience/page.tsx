import type { Metadata } from "next";
import { NextPage } from "@/components/covers";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Leadership } from "@/components/leadership";
import { Skills } from "@/components/skills";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(site.pages.experience);

export default function ExperiencePage() {
  return (
    <>
      <Experience />
      <Leadership />
      <Education />
      <Skills />
      <NextPage {...site.pages.about} />
    </>
  );
}
