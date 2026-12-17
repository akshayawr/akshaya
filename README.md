# akshaya

The personal site of Akshaya Meiyappan, a Year 1 Computer Science student at SMU.

**Live:** [akshaya-meiyappan.vercel.app](https://akshaya-meiyappan.vercel.app)

It's one scrolling page with a "night to morning" theme. Switch to morning and the sun rises behind a row of HDB blocks.

## Built with

Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion, hosted on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Edit the content

All the text and links are in [`content/site.ts`](content/site.ts). Components only handle layout.

| To change | Edit |
| --- | --- |
| A project | Add or edit a block in `projects`. They show in that order. |
| Project pictures | Put WebP files (under 200 KB) in `public/projects`, then list them in `images` with their size. |
| A pitch deck | Put the PDF in `public/decks`, then link to it in `links`. |
| The About picture | Put a square image in `public`, then set `about.photo`. |
| The Now section | Update `now` each month, along with `footer.lastUpdated`. |
| The resume | Replace `public/Akshaya-Meiyappan-Resume.pdf`. |

## Theme

First-time visitors get night or morning from their device setting, and their own choice is remembered. Set `defaultTheme` to `"night"` to always start dark. The colours are CSS variables at the top of `app/globals.css`.

Animations switch off for visitors who have reduced motion turned on.

## Project structure

```
app/          Page, layout, global styles and tab icon
components/   One file per section, plus the header, theme toggle and buttons
content/      site.ts, which holds all the text and links
lib/          Theme setup
public/       Resume, pitch decks and pictures
```

## Deploy

The Vercel project is connected to this repo, so every push to `main` deploys to production.
