/**
 * Everything you can read on the site lives here.
 * Edit the text, save, push. No component changes needed.
 */

export type ThemeDefault = "night" | "system";

export const site = {
  name: "Akshaya Meiyappan",
  shortName: "Akshaya",
  tagline:
    "CS @ SMU. I build AI and full-stack tools for real people in Singapore.",
  url: "https://akshaya.vercel.app",

  seo: {
    title: "Akshaya Meiyappan | CS @ SMU, AI and full-stack",
    description:
      "Akshaya Meiyappan is a Year 1 Computer Science student at SMU who builds AI and full-stack tools for real people in Singapore.",
  },

  /**
   * What first-time visitors see. Their own choice is remembered after that.
   * "night"  = always start dark.
   * "system" = follow the visitor's device setting.
   */
  defaultTheme: "system" as ThemeDefault,

  links: {
    email: "akshaya.m.2025@computing.smu.edu.sg",
    linkedin: "https://www.linkedin.com/in/akshaya-meiyappan/",
    github: "https://github.com/akshayawr",
    /** File in /public. Keep this copy free of your phone number. */
    resume: "/Akshaya-Meiyappan-Resume.pdf",
  },

  /** Top nav. Each id must match a section id on the page. */
  nav: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "leadership", label: "Leadership" },
    { id: "contact", label: "Contact" },
  ],

  tldr: {
    title: "TLDR: Akshaya",
    time: "10:00 AM",
    bullets: [
      {
        emoji: "🏆",
        text: "3rd at NTU x Schroders FinTech hackathon with an AI news-ranking platform",
      },
      {
        emoji: "🧠",
        text: "Lodge Captain at SMU BIA AI Lodge, mentoring 8–10 students on LLMs, agents and RAG",
      },
      {
        emoji: "⛑️",
        text: "Red Cross first aider who co-led a programme for 130+ kids",
      },
    ],
  },

  contact: {
    heading: "Say hi",
    invite:
      "Hiring for a 2027 internship, or building something useful for Singapore? I’d love to hear about it.",
  },

  footer: {
    builtBy: "Built by Akshaya with Next.js.",
    lastUpdated: "December 2026",
  },
};
