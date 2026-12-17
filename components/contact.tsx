import { site } from "@/content/site";
import { CopyEmail } from "./copy-email";
import { ResumeButton } from "./resume-button";

const textLink =
  "py-2 font-semibold underline decoration-accent-text decoration-2 underline-offset-4 hover:text-accent-text";

export function Contact() {
  const { contact, links } = site;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-8 sm:py-32"
    >
      <h2 id="contact-heading" className="text-4xl sm:text-5xl">
        {contact.heading}
      </h2>
      <p className="mt-4 max-w-[46ch] text-lg">{contact.invite}</p>

      <a
        href={`mailto:${links.email}`}
        className="mt-8 inline-block py-1 font-heading text-[clamp(0.95rem,4.4vw,1.75rem)] font-extrabold tracking-tight text-accent-text underline decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
      >
        {links.email}
      </a>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-4">
        <CopyEmail email={links.email} />
        <ResumeButton />
        <div className="flex gap-6 sm:ml-3">
          <a href={links.linkedin} className={textLink}>
            LinkedIn
          </a>
          <a href={links.github} className={textLink}>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
