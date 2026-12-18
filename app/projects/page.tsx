import type { Metadata } from "next";
import { Glow } from "@/components/glow";
import { NextPage } from "@/components/covers";
import { Projects } from "@/components/projects";
import { site } from "@/content/site";

const { label, description } = site.pages.projects;

export const metadata: Metadata = { title: label, description };

export default function ProjectsPage() {
  return (
    <>
      <Glow />
      <Projects />
      <NextPage {...site.pages.experience} />
    </>
  );
}
