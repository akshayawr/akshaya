import type { Metadata } from "next";
import { Constellation } from "@/components/constellation";
import { NextPage } from "@/components/covers";
import { Projects } from "@/components/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(site.pages.projects);

export default function ProjectsPage() {
  return (
    <>
      <Constellation />
      <Projects />
      <NextPage {...site.pages.experience} />
    </>
  );
}
