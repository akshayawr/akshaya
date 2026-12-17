# akshaya

My personal site. Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Edit the content

All text and links live in `content/site.ts`. The resume is `public/Akshaya-Meiyappan-Resume.pdf`; keep the public copy free of a phone number.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Theme

First-time visitors get night or morning from their device setting, and their own choice is remembered. Set `defaultTheme` in `content/site.ts` to `"night"` to always start dark. Colours are CSS variables at the top of `app/globals.css`.
