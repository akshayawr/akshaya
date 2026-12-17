import Link from "next/link";
import { Section } from "@/components/section";

export default function NotFound() {
  return (
    <Section id="not-found" title="This page doesn’t exist" level={1}>
      <Link
        href="/"
        className="font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
      >
        Go to the home page
      </Link>
    </Section>
  );
}
