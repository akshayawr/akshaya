"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, type Page } from "@/content/site";

const pages: Page[] = Object.values(site.pages);

const linkStyle =
  "block border-b-2 border-transparent py-2 text-sm font-medium text-muted hover:text-text aria-[current]:border-accent aria-[current]:text-text sm:mx-2";

/** The menu, with the page you're on highlighted. */
export function PageNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex justify-between sm:justify-start sm:gap-2">
        {pages.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={linkStyle}
            >
              {label}
            </Link>
          </li>
        ))}
        <li>
          {/* Contact sits at the bottom of every page. */}
          <a href="#contact" className={linkStyle}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
