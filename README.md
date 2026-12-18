# akshaya

The personal site of Akshaya Meiyappan, a Year 2 Computer Science student at SMU.

**Live:** [akshaya-meiyappan.vercel.app](https://akshaya-meiyappan.vercel.app)

Four pages (Home, Projects, Experience and About me) with a dusty blue and berry palette, photos you can drag around, and albums to open.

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
| The About picture | Replace `public/photos/akshaya.webp` (square). |
| Other photos | Put WebP files in `public/photos`, then edit `heroPhotos`, the `life` albums, or the `photos` on a job or role. |
| The menu, home page covers and Google descriptions | `pages` |
| A video in an album | Put an MP4 in `public/videos`, then add `video` to a photo. The photo is its still. |
| The footer date | `footer.lastUpdated` |
| The resume | Replace `public/Akshaya-Meiyappan-Resume.pdf`. |

## Theme

Everyone starts on the light theme, and their own choice is remembered after they switch. Set `defaultTheme` to `"night"` to start dark, or `"system"` to follow each visitor's device setting. The colours are CSS variables at the top of `app/globals.css`.

Animations, including the moving dots behind Projects, switch off for visitors who have reduced motion turned on.

## Project structure

```
app/          One folder per page, plus the shared layout, global styles and tab icon
components/   One file per section, plus the header, theme toggle and buttons
content/      site.ts, which holds all the text and links
lib/          Theme setup
public/       Resume, pitch decks and pictures
```

## Deploy

The Vercel project is connected to this repo, so every push to `main` deploys to production.
