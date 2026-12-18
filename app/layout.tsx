import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/content/site";
import { openGraph } from "@/lib/metadata";
import { THEME_COLOR, themeScript } from "@/lib/theme";
import "./globals.css";

const heading = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: "800",
});

const body = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Only used for small tags and dates, so it isn't worth preloading.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s | ${site.name}` },
  description: site.seo.description,
  openGraph: {
    ...openGraph,
    title: site.seo.title,
    description: site.seo.description,
    url: "/",
  },
};

// Matches the light theme everyone starts on. The toggle updates it.
export const viewport: Viewport = { themeColor: THEME_COLOR.morning };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-SG"
      data-theme="morning"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${heading.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript(site.defaultTheme) }}
        />
      </head>
      <body>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
            <Contact />
          </main>
          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 text-sm text-muted sm:px-8">
              <p>
                {site.footer.builtBy} Last updated {site.footer.lastUpdated}.
              </p>
              <a
                href="#top"
                className="py-2 font-medium text-text underline decoration-line underline-offset-4 hover:decoration-current"
              >
                Back to top
              </a>
            </div>
          </footer>
        </MotionProvider>
      </body>
    </html>
  );
}
