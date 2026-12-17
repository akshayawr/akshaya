/**
 * Everything you can read on the site lives here.
 * Edit the text, save, push. No component changes needed.
 */

export type ThemeDefault = "night" | "system";

/** Width and height are the file's real size, so nothing jumps while it loads. */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Plays this video instead, with the photo as its still. */
  video?: string;
};

/** A set of photos that opens when you click it. The first one is the cover. */
export type Album = { title: string; photos: Photo[] };

export type Project = {
  name: string;
  /** Where it was built, and when. */
  context: string;
  pitch: string;
  /** Shows a coloured badge. Leave out if there's no award. */
  award?: string;
  /** Adds the "Built for Singapore" tag. */
  forSingapore?: boolean;
  /** Set on projects you built alone. */
  solo?: boolean;
  role: string;
  stack: string[];
  links: { label: string; href: string }[];
  details: { problem: string; built: string; result: string };
  /** Screenshots and photos in /public/projects, under 200 KB each. */
  images: Photo[];
};

export type Page = {
  href: string;
  label: string;
  /** Shown by Google and in link previews. */
  description: string;
  cover: {
    badge?: string;
    text: string;
    photos: string[];
    /** Which part of the top photo to keep when it's cropped. */
    focus?: "top";
  };
};

type Job = {
  role: string;
  org: string;
  dates: string;
  impact: string;
  photos: Photo[];
};

type Role = {
  number: string;
  unit: string;
  role: string;
  org: string;
  dates: string;
  text: string;
  /** Leave empty for no picture. Two or more open as an album. */
  photos: Photo[];
};

/** Shown in this order. To add a project, copy a block and edit it. */
const projects: Project[] = [
  {
    name: "MacroTracker",
    context: "NTU x Schroders FinTech Innovators Hackathon, Mar 2026",
    pitch:
      "An AI news platform that shows asset managers which stories are moving markets, and how they connect.",
    award: "3rd Place",
    role: "I worked on the pitch with my team and co-presented it to the judges.",
    stack: ["React", "Next.js", "Supabase pgvector", "OpenAI", "D3"],
    links: [
      { label: "GitHub", href: "https://github.com/tancysam/MacroTracker" },
      { label: "Pitch deck", href: "/decks/macrotracker.pdf" },
    ],
    details: {
      problem:
        "Asset managers have plenty of market-moving news. Sorting it is mostly manual, with keyword alerts that miss how one event leads to another.",
      built:
        "A live “heat score” that ranks topics by how fast they’re picking up, and a graph that maps how articles link to each other.",
      result: "3rd Place at the NTU x Schroders FinTech Innovators Hackathon 2026.",
    },
    images: [
      {
        src: "/projects/macrotracker.webp",
        alt: "MacroTracker dashboard with trending news beside topics ranked by heat score",
        width: 1280,
        height: 633,
      },
      {
        src: "/projects/macrotracker-graph.webp",
        alt: "MacroTracker graph linking three related news articles",
        width: 1280,
        height: 630,
      },
      {
        src: "/projects/macrotracker-team.webp",
        alt: "Akshaya’s team on stage holding the 3rd place cheque",
        width: 1100,
        height: 825,
      },
      {
        src: "/projects/macrotracker-hackathon.webp",
        alt: "The MacroTracker team next to the FinTech Innovator’s Hackathon banner",
        width: 1100,
        height: 825,
      },
      { src: "/projects/macrotracker-judges.webp", alt: "The MacroTracker team demoing the app to the judges", width: 900, height: 1200 },
      { src: "/projects/macrotracker-pitch.webp", alt: "The MacroTracker team setting up to present the pitch", width: 1100, height: 901 },
    ],
  },
  {
    name: "Manago",
    context: "HEAP Hackathon, Jun 2026",
    pitch:
      "A map of 600+ bidet toilets, water coolers and nursing rooms, for when you need one now.",
    award: "Finalist",
    forSingapore: true,
    role: "I worked on finding the nearest amenity and the turn-by-turn directions to it, and prepared the pitch presentation.",
    stack: ["Next.js", "Supabase", "Clerk", "Mapbox", "Vercel"],
    links: [
      { label: "Live app", href: "https://manago-psi.vercel.app" },
      { label: "GitHub", href: "https://github.com/alanantony24/manago" },
      { label: "Pitch deck", href: "/decks/manago.pdf" },
    ],
    details: {
      problem:
        "Map apps will show you a toilet. They won’t tell you if it has a bidet, or where a parent can find a nursing room.",
      built:
        "A web app to search, filter and walk to the closest one. Anyone signed in can add a place, and an admin checks it before it goes live.",
      result:
        "Finalist at HEAP Hackathon 2026, with 607 places mapped: 347 bidet toilets, 207 water coolers and 53 nursing rooms.",
    },
    images: [
      {
        src: "/projects/manago.webp",
        alt: "Manago’s map of Singapore with filters for water coolers, bidet toilets and nursing rooms",
        width: 1280,
        height: 538,
      },
      {
        src: "/projects/manago-team.webp",
        alt: "The Manago team sitting together, one of them holding up the app on a phone",
        width: 1100,
        height: 825,
      },
    ],
  },
  {
    name: "Komunity",
    context: "The Good Hack, May 2026",
    pitch:
      "Matches people caring for seniors with volunteers nearby, so they can take a break.",
    forSingapore: true,
    role: "I researched caregiver burnout and the gaps in respite care, helped design the caregiver and volunteer flows, and co-presented the pitch.",
    stack: ["Google Stitch", "Lovable"],
    links: [
      { label: "Live app", href: "https://komunitytgh.lovable.app" },
      { label: "GitHub", href: "https://github.com/alanantony24/komunity" },
    ],
    details: {
      problem:
        "Many caregivers are the only person their parent can rely on. Paid help can cost too much, so they rarely get time off.",
      built:
        "A web app where caregivers ask for help with everyday things, like a walk or an appointment, and community volunteers pick them up.",
      result: "A working prototype, pitched at The Good Hack 2026.",
    },
    images: [
      {
        src: "/projects/komunity.webp",
        alt: "Komunity welcome screen with the line “Caregiving, together.”",
        width: 1200,
        height: 750,
      },
      {
        src: "/projects/komunity-team.webp",
        alt: "The Komunity team in front of a mural that says “For Public Good”",
        width: 1100,
        height: 825,
      },
      {
        src: "/projects/komunity-working.webp",
        alt: "The Komunity team around a table of laptops and sticky notes",
        width: 900,
        height: 1200,
      },
      { src: "/projects/komunity-ogp.webp", alt: "The Komunity team at the Open Government Products office", width: 900, height: 1200 },
      { src: "/projects/komunity-room.webp", alt: "Teams working around tables at The Good Hack", width: 1200, height: 802 },
    ],
  },
  {
    name: "NexRoute",
    context: "NebulaX Hackathon, Sep 2026",
    pitch:
      "A public transport companion for people who need working lifts, not just the fastest route.",
    forSingapore: true,
    role: "I co-built the prototype, including drawing real OneMap walking and train routes on the map.",
    stack: ["JavaScript", "Node.js", "Firestore", "OneMap", "LTA DataMall"],
    links: [],
    details: {
      problem:
        "Most route planners aim for speed. If you can’t take stairs, one broken lift can end the trip.",
      built:
        "A step-free journey planner that checks lifts, shelter and train disruptions before you leave, and asks before it changes your route.",
      result:
        "A working prototype built around one real commute: an older passenger going from Bedok to Singapore General Hospital.",
    },
    images: [
      {
        src: "/projects/nexroute-team.webp",
        alt: "Akshaya and a teammate at the NebulaX Hackathon 2026 backdrop",
        width: 1100,
        height: 825,
      },
    ],
  },
  {
    name: "dailyTLDR",
    context: "Personal project",
    pitch:
      "A Telegram bot that sends a 2-minute Singapore and world news brief every day at 10 AM.",
    forSingapore: true,
    solo: true,
    role: "I designed, built and run all of it.",
    stack: ["Python", "Telegram Bot API", "Supabase pgvector", "Gemini", "GitHub Actions"],
    links: [
      { label: "Website", href: "https://dailytldr.vercel.app" },
      { label: "Open in Telegram", href: "https://t.me/TLDRDailyBot" },
      { label: "GitHub", href: "https://github.com/akshayawr/dailyTLDR" },
    ],
    details: {
      problem:
        "I wanted to keep up with the news without scrolling social media, and to remember it the next day.",
      built:
        "A bot that picks six stories, asks what you remember about yesterday’s, and answers news questions using only the articles it has saved.",
      result: "It’s live, free and open to anyone, with 266 automated tests behind it.",
    },
    images: [
      {
        src: "/projects/dailytldr.webp",
        alt: "TLDR Daily website with an amber sun rising on a navy sky",
        width: 1200,
        height: 750,
      },
      { src: "/projects/dailytldr-bot.webp", alt: "dailyTLDR’s morning message on Telegram, with numbered buttons to read more about each story", width: 780, height: 700 },
    ],
  },
];

export const site = {
  name: "Akshaya Meiyappan",
  shortName: "Akshaya",
  tagline:
    "Year 2 Computer Science Undergraduate @ SMU",
  url: "https://akshaya-meiyappan.vercel.app",

  seo: {
    title: "Akshaya Meiyappan | CS @ SMU, AI and full-stack",
    description:
      "Akshaya Meiyappan is a Year 2 Computer Science student at SMU who builds AI and full-stack projects, and is looking for a 2027 internship.",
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
    /** File in /public. */
    resume: "/Akshaya-Meiyappan-Resume.pdf",
  },

  /** Who you want to hear from. Shows under the tagline on the home page. */
  lookingFor: "Looking for a 2027 internship in software, AI or fintech.",

  /**
   * The pages, in menu order. Each one also gets a photo cover on the home page.
   * The first photo goes on top of the stack.
   */
  pages: {
    about: {
      href: "/about",
      label: "About me",
      description:
        "About Akshaya Meiyappan, a Computer Science student at SMU, with photo albums from outside the code.",
      cover: {
        focus: "top",
        text: "Who I am, and albums of school, friends, concerts and food.",
        photos: [
          "/photos/akshaya.webp",
          "/photos/friends.webp",
          "/photos/cycling.webp",
        ],
      },
    },
    projects: {
      href: "/projects",
      label: "Projects",
      description:
        "Hackathon and personal projects by Akshaya Meiyappan, including MacroTracker, 3rd Place at the NTU x Schroders FinTech Innovators Hackathon 2026.",
      cover: {
        badge: "3rd Place",
        text: "MacroTracker won 3rd Place at the NTU x Schroders hackathon. See it, and the rest.",
        photos: [
          "/projects/macrotracker-team.webp",
          "/projects/komunity-working.webp",
          "/projects/macrotracker-pitch.webp",
        ],
      },
    },
    experience: {
      href: "/experience",
      label: "Experience",
      description:
        "Akshaya Meiyappan's work at NCID and IRAS, leadership roles at SMU, education, awards and skills.",
      cover: {
        text: "Work at NCID and IRAS, the teams I’ve led at SMU, and my awards.",
        photos: [
          "/photos/ncid.webp",
          "/photos/vampire-lodge-class.webp",
          "/photos/wit-presenting.webp",
        ],
      },
    },
  } satisfies Record<string, Page>,

  /**
   * The photos on the home screen. "Shuffle" deals the next hand.
   * Each hand needs four: wide, wide, tall, wide.
   */
  heroPhotos: [
    [
      { src: "/photos/awsome-lodge.webp", alt: "Akshaya with AWSome Lodge in front of their title slide", width: 1200, height: 900, caption: "AI Lodge" },
      { src: "/photos/wit-social-night.webp", alt: "Everyone at the SMU Women in Tech Social Night 2026", width: 978, height: 715, caption: "Women in Tech" },
      { src: "/photos/f1.webp", alt: "Akshaya in front of a Singapore Grand Prix history display", width: 900, height: 1600 },
      { src: "/photos/red-cross-cycling.webp", alt: "Akshaya and two Red Cross friends with their bikes by the sea", width: 1100, height: 825, caption: "Red Cross" },
    ],
    [
      { src: "/photos/friends.webp", alt: "Akshaya and friends posing in silly glasses and headbands", width: 1200, height: 899, caption: "SMU" },
      { src: "/photos/lodge-hackathon.webp", alt: "All the lodges together at the AI Lodge Hackathon 2026", width: 1200, height: 900, caption: "AI Lodge Hackathon" },
      { src: "/photos/little-akshaya.webp", alt: "Akshaya as a child, in a red outfit and jewellery", width: 900, height: 870, caption: "Me, a while ago" },
      { src: "/photos/red-cross-selfie.webp", alt: "Red Cross friends on a staircase, taking a selfie", width: 1200, height: 900, caption: "Red Cross" },
    ],
    [
      { src: "/photos/ncid.webp", alt: "Akshaya with the team at NCID, making peace signs", width: 1200, height: 900, caption: "NCID" },
      { src: "/photos/tamizha.webp", alt: "Large group photo at a Tamizha event", width: 1200, height: 900, caption: "Tamizha" },
      { src: "/photos/cycling.webp", alt: "Cycling path on the bridge towards Marina Bay Sands", width: 900, height: 1200, caption: "Cycling" },
      { src: "/photos/cs101.webp", alt: "Akshaya and classmates in front of a CS101 slide that says good luck", width: 1200, height: 900, caption: "CS101" },
    ],
    [
      { src: "/photos/friends-chitrakala.webp", alt: "Akshaya and friends in sarees with a dancer in full costume, at Chitrakala Arts", width: 1200, height: 800, caption: "Friends" },
      { src: "/photos/cedar-guides-balloons.webp", alt: "Six Cedar Girl Guides in uniform, one holding up balloons", width: 1024, height: 768, caption: "Cedar Guides" },
      { src: "/photos/nyjc-grad.webp", alt: "Akshaya and NYJC friends in uniform under a yellow balloon arch with bees", width: 900, height: 1200, caption: "NYJC" },
      { src: "/photos/nyjc-red-cross.webp", alt: "NYJC Red Cross members in red Nanyang Junior College shirts", width: 1200, height: 900, caption: "NYJC Red Cross" },
    ],
  ] as Photo[][],

  about: {
    heading: "About me",
    paragraphs: [
      "I wanted to keep up with the news without doomscrolling, so I built a Telegram bot that sends me six stories every morning. Most of my projects start like that: something small bugs me, so I build a fix.",
      "I’m a Computer Science student at SMU (Class of 2029). Last year I interned as a data analyst at NCID, where I found out how much I enjoy turning messy data into something useful. Now I’m looking for a 2027 internship in software, AI or fintech, where I can keep building things that solve real problems.",
    ],
    /** A square image in /public. */
    photo: {
      src: "/photos/akshaya.webp",
      alt: "Akshaya smiling, in a white blouse",
    },
  },

  projects,

  experience: [
    {
      role: "Data Analyst Intern",
      org: "National Centre for Infectious Diseases (NCID)",
      dates: "Apr – Jul 2025",
      impact:
        "Cleaned vaccination datasets and ran the summary statistics and logistic regression behind the team’s research on vaccine co-administration.",
      photos: [
        { src: "/photos/ncid.webp", alt: "Akshaya with the team at NCID, making peace signs", width: 1200, height: 900 },
        { src: "/photos/ncid-cake.webp", alt: "The NCID team around a table with a small birthday cake", width: 1200, height: 900 },
        { src: "/photos/ncid-table.webp", alt: "The NCID team sitting around a long table", width: 1200, height: 900 },
      ],
    },
    {
      role: "Customer Service Officer",
      org: "Inland Revenue Authority of Singapore (IRAS)",
      dates: "Feb – Mar 2025",
      impact:
        "Helped taxpayers and employers every day, working out basic tax computations and what to do next.",
      photos: [],
    },
  ] as Job[],

  leadership: [
    {
      number: "130+",
      unit: "kids taught first aid",
      role: "Assistant Project Director, Project DC",
      org: "SMU Red Cross",
      dates: "Apr – Dec 2026",
      text: "Co-led 9 committee members and 16 volunteers across 5 student care centres, on a budget of about $806.",
      photos: [],
    },
    {
      number: "11",
      unit: "lodgers mentored",
      role: "Lodge Captain, Vampire Lodge",
      org: "SMU BIA AI Lodge",
      dates: "Aug – Nov 2026",
      text: "Co-led a 10-week applied AI programme on LLM APIs, agents and RAG, and helped each lodger build their own project.",
      photos: [
        { src: "/photos/vampire-lodge-class.webp", alt: "Vampire Lodge after a class on vector embeddings", width: 1200, height: 900 },
        { src: "/photos/vampire-lodge.webp", alt: "Vampire Lodge at the AI Lodge Hackathon, one of them in a vampire cape", width: 1200, height: 900, caption: "AI Lodge Hackathon" },
        { src: "/photos/vampire-lodge-first.webp", alt: "Vampire Lodge posing in front of their title slide", width: 900, height: 1200 },
        { src: "/photos/vampire-lodge-evening.webp", alt: "Akshaya and four lodgers making peace signs", width: 1200, height: 900 },
        { src: "/photos/lodge-hackathon.webp", alt: "All the lodges together at the AI Lodge Hackathon 2026", width: 1200, height: 900, caption: "All the lodges, AI Lodge Hackathon 2026" },
        { src: "/photos/lodge-hackathon-friends.webp", alt: "Akshaya and friends at the AI Lodge Hackathon", width: 1200, height: 900 },
        { src: "/photos/awsome-lodge.webp", alt: "AWSome Lodge in front of their title slide", width: 1200, height: 900, caption: "AWSome Lodge, where I started as a lodger" },
        { src: "/photos/lodge-dinner.webp", alt: "AWSome Lodge at a long dinner table", width: 900, height: 1200, caption: "AWSome Lodge dinner" },
        { src: "/photos/summer-lodge.webp", alt: "Summer Lodge group photo", width: 1200, height: 900, caption: "Summer Lodge" },
      ],
    },
    {
      number: "3",
      unit: "events budgeted",
      role: "Honorary Finance Secretary (Big 4)",
      org: "SMU Women in Tech",
      dates: "Apr 2026 – now",
      text: "Plan the yearly budget and manage spending for a social night, an info session and an interview workshop.",
      photos: [
        { src: "/photos/wit-social-night.webp", alt: "Everyone at the SMU Women in Tech Social Night 2026", width: 978, height: 715, caption: "Social Night 2026" },
        { src: "/photos/wit-presenting.webp", alt: "Akshaya presenting the finance deputy role", width: 900, height: 1200, caption: "Explaining the finance deputy role" },
      ],
    },
    {
      number: "1",
      unit: "point of contact for volunteers",
      role: "Human Resources Director",
      org: "SMU Red Cross",
      dates: "Dec 2025 – now",
      text: "Run recruitment, manpower and attendance, plan welfare sessions, and listen when something’s wrong.",
      photos: [
        { src: "/photos/red-cross-youth.webp", alt: "Red Cross Youth members at an event, some holding teddy bears", width: 1200, height: 900 },
      ],
    },
  ] as Role[],

  education: [
    {
      school: "Singapore Management University",
      course: "BSc Computer Science, graduating 2029",
      grade: "GPA 3.49 / 4.0",
      dates: "Aug 2025 – now",
    },
    {
      school: "Nanyang Junior College",
      course: "GCE A Levels: Physics, Chemistry, Maths and Economics",
      grade: "AAAA",
      dates: "Feb 2023 – Nov 2024",
    },
  ],

  awards: [
    { award: "3rd Place", event: "NTU x Schroders FinTech Innovators Hackathon", year: "2026" },
    { award: "Finalist", event: "HEAP Hackathon", year: "2026" },
    { award: "Silver Award", event: "NTU Nanyang Research Programme", year: "2024" },
  ],

  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "C"] },
    { group: "Web", items: ["React", "Next.js", "Node.js", "Supabase"] },
    { group: "AI", items: ["LLM APIs", "RAG", "Prompt engineering"] },
    { group: "Data", items: ["Excel", "Logistic regression"] },
    { group: "Also", items: ["Certified first aider", "Bilingual in English and Tamil"] },
  ],

  /** Albums near the end of the page. Click one to open it. */
  life: {
    heading: "Outside the code",
    albums: [
      {
        title: "SMU",
        photos: [
          { src: "/photos/friends.webp", alt: "Akshaya and friends posing in silly glasses and headbands", width: 1200, height: 899, caption: "Freshmen Orientation 2026" },
          { src: "/photos/smu-team.webp", alt: "A team in purple SMU shirts in a sports hall", width: 900, height: 1200 },
          { src: "/photos/cs101.webp", alt: "Akshaya and classmates in front of a CS101 slide that says good luck", width: 1200, height: 900, caption: "CS101" },
          { src: "/photos/studying.webp", alt: "Akshaya studying with friends, laptops open", width: 900, height: 1200, caption: "Studying at LKS" },
          { src: "/photos/destination-smu.webp", alt: "Photo booth strip from Destination SMU 2025", width: 426, height: 1280, caption: "Destination SMU, before I joined" },
        ],
      },
      {
        title: "Red Cross",
        photos: [
          { src: "/photos/red-cross-first-aid.webp", alt: "Red Cross volunteers outside a Singapore Red Cross first aid post", width: 1200, height: 900 },
          { src: "/photos/red-cross-cycling.webp", alt: "Akshaya and two Red Cross friends with their bikes by the sea", width: 1100, height: 825 },
          { src: "/photos/red-cross-selfie.webp", alt: "Red Cross friends on a staircase, taking a selfie", width: 1200, height: 900 },
          { src: "/photos/red-cross-youth.webp", alt: "Red Cross Youth members at an event, some holding teddy bears", width: 1200, height: 900 },
        ],
      },
      {
        title: "Before SMU",
        photos: [
          { src: "/photos/nyjc-class.webp", alt: "Akshaya’s NYJC class in the school hall", width: 900, height: 1200, caption: "NYJC class" },
          { src: "/photos/cedar-guides-group.webp", alt: "Cedar Girl Guides in uniform, sitting and standing along a low wall", width: 1200, height: 900, caption: "Cedar Guides" },
          { src: "/photos/nyjc-grad.webp", alt: "Akshaya and NYJC friends in uniform under a yellow balloon arch with bees", width: 900, height: 1200, caption: "NYJC graduation" },
          { src: "/photos/nyjc-red-cross.webp", alt: "NYJC Red Cross members in red Nanyang Junior College shirts", width: 1200, height: 900, caption: "NYJC Red Cross" },
          { src: "/photos/nyjc-class-friends.webp", alt: "Selfie of Akshaya and four classmates in purple shirts by a running track", width: 1200, height: 900, caption: "NYJC class friends" },
          { src: "/photos/nyjc-orientation.webp", alt: "NYJC orientation group in red shirts", width: 900, height: 1200, caption: "NYJC orientation" },
          { src: "/photos/nyjc-ics.webp", alt: "Selfie of Akshaya and four friends in Indian outfits on a staircase", width: 1200, height: 675, caption: "NYJC ICS" },
          { src: "/photos/nyjc-pw.webp", alt: "Akshaya and four groupmates in uniform on a running track", width: 768, height: 1024, caption: "NYJC Project Work group" },
          { src: "/photos/cedar-guides-balloons.webp", alt: "Six Cedar Girl Guides in uniform, one holding up balloons", width: 1024, height: 768, caption: "Cedar Guides" },
          { src: "/photos/cedar-guides.webp", alt: "Cedar Girl Guides in uniform, sitting together on a staircase", width: 1200, height: 900, caption: "Cedar Guides" },
          { src: "/photos/cedar-helikopter.webp", alt: "Class photo in red and yellow shirts under a sign that says 4 Helikopter", width: 1200, height: 900, caption: "Cedar, 4 Helikopter" },
          { src: "/photos/cedar-class-yellow.webp", alt: "Cedar classmates in yellow shirts crowding into a classroom selfie", width: 1200, height: 902, caption: "Cedar class" },
          { src: "/photos/cedar-class-blue.webp", alt: "Cedar class in blue uniforms with their teacher, in front of a whiteboard", width: 1200, height: 900, caption: "Cedar class" },
          { src: "/photos/little-akshaya.webp", alt: "Akshaya as a child, in a red outfit and jewellery", width: 900, height: 870, caption: "Me, a while ago" },
        ],
      },
      {
        title: "Outside of SMU",
        photos: [
          { src: "/photos/friends-stage.webp", alt: "Akshaya and five friends in Indian outfits on a stage", width: 1200, height: 900, caption: "Friends" },
          { src: "/photos/tamizha.webp", alt: "Large group photo at a Tamizha event", width: 1200, height: 900, caption: "Tamizha" },
          { src: "/photos/concert.webp", alt: "A singer on stage and on the big screen, with a full arena behind", width: 900, height: 1200, caption: "Concert" },
          { src: "/photos/friends-chitrakala.webp", alt: "Akshaya and friends in sarees with a dancer in full costume, at Chitrakala Arts", width: 1200, height: 800, caption: "Supporting a friend’s dance performance" },
          { src: "/photos/cycling.webp", alt: "Cycling path on the bridge towards Marina Bay Sands", width: 900, height: 1200, caption: "Cycling past Marina Bay" },
          { src: "/photos/concert-lights.webp", video: "/videos/concert-lights.mp4", alt: "Video of a stadium concert, with blue lasers sweeping over the crowd", width: 832, height: 464, caption: "Press play" },
          { src: "/photos/concert-friends.webp", alt: "Night-time selfie of Akshaya and friends, some wearing wristbands", width: 1200, height: 900, caption: "Concert night" },
          { src: "/photos/f1-trophy.webp", alt: "Akshaya beside a trophy at a Formula 1 exhibition", width: 900, height: 1200, caption: "F1 exhibition" },
          { src: "/photos/f1-colourful.webp", alt: "A shiny, rainbow-coloured Formula 1 car", width: 900, height: 1600, caption: "F1 exhibition" },
          { src: "/photos/f1-winners.webp", alt: "Posters of Singapore Grand Prix winners Sebastian Vettel and Fernando Alonso", width: 1200, height: 900, caption: "F1 exhibition" },
        ],
      },
      {
        title: "Food",
        photos: [
          { src: "/photos/food-tacos.webp", alt: "Tacos with lime, salsa and hot sauce", width: 675, height: 1200 },
          { src: "/photos/food-chick-fil-a.webp", alt: "Two Chick-fil-A meals with waffle fries, and a name card that says Akshaya", width: 900, height: 675, caption: "Chick-fil-A, with my name on it" },
          { src: "/photos/food-acai.webp", alt: "Açaí bowl with mango, banana, kiwi and chocolate sauce", width: 900, height: 1200 },
          { src: "/photos/food-sweet-potato-fries.webp", alt: "Sweet potato fries, a chicken rice bowl and slaw", width: 900, height: 1200 },
          { src: "/photos/food-yo-chi.webp", alt: "Two cups of Yo-Chi frozen yoghurt", width: 900, height: 1200, caption: "Yo-Chi" },
          { src: "/photos/food-yangguofu.webp", alt: "Dry and soup mala bowls from Yang Guo Fu", width: 900, height: 1200, caption: "Mala" },
          { src: "/photos/food-sides.webp", alt: "Fried chicken, waffle fries and mac and cheese from Sides", width: 900, height: 675, caption: "Sides" },
          { src: "/photos/food-rice-bowls.webp", alt: "Rice bowls with egg and fried prawns, and two iced drinks", width: 900, height: 1200 },
          { src: "/photos/food-noodle-soups.webp", alt: "Noodle soups topped with herbs, and a papaya salad", width: 900, height: 1200 },
          { src: "/photos/food-pasta-sharing.webp", alt: "Five plates of pasta on a wooden table", width: 900, height: 675 },
          { src: "/photos/food-mala-noodles.webp", alt: "Two plates of mala noodles with iced drinks", width: 900, height: 1200 },
          { src: "/photos/food-baked-rice.webp", alt: "Two claypots of cheesy baked rice", width: 900, height: 1200 },
          { src: "/photos/food-bento.webp", alt: "Bento set and a plate of curry rice with fried prawns", width: 900, height: 1200 },
          { src: "/photos/food-thai-spread.webp", alt: "A shared table of noodles, fish and chips, satay and curry soup", width: 900, height: 675 },
          { src: "/photos/food-penne.webp", alt: "Two plates of creamy penne", width: 900, height: 1200 },
          { src: "/photos/food-mala-plates.webp", alt: "Two plates of mala seen from above", width: 900, height: 1200 },
          { src: "/photos/food-noodles-lemon.webp", alt: "Two bowls of noodle soup and a lemon chia drink", width: 900, height: 900 },
          { src: "/photos/food-chicken-chop.webp", alt: "Two plates of fried chicken chop with rice, corn and salad", width: 900, height: 1200 },
          { src: "/photos/food-chicken-spaghetti.webp", alt: "Grilled chicken with spaghetti on black plates", width: 900, height: 1200 },
          { src: "/photos/food-prata.webp", alt: "Prata with egg and cheese, and fried noodles topped with an egg", width: 900, height: 1200 },
        ],
      },
    ] as Album[],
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
