import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/content/site";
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
  title: site.seo.title,
  description: site.seo.description,
};

export const viewport: Viewport = { themeColor: THEME_COLOR.night };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-SG"
      data-theme="night"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${heading.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript(site.defaultTheme) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
