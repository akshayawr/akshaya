import type { Metadata } from "next";
import { About } from "@/components/about";
import { NextPage } from "@/components/covers";
import { Life } from "@/components/life";
import { site } from "@/content/site";

const { label, description } = site.pages.about;

export const metadata: Metadata = { title: label, description };

export default function AboutPage() {
  return (
    <>
      <About />
      <Life />
      <NextPage {...site.pages.projects} />
    </>
  );
}
