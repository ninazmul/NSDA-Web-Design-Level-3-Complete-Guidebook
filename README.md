# NSDA Web Design Level 3 — Complete Guidebook

An interactive study guide to all nine units of the NSDA Web Design Level 3 Competency Standard (CS-ICT-WD-L3-EN-V2). Includes lesson notes, code examples, assessment guidance, and a bilingual practice bank with hands-on projects.

## Stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS v4
- shadcn/ui component conventions (`components.json`, reusable button, and `cn` utility)
- Lucide icons and next-themes

The full lesson text and practice material remain in the original HTML source files at the project root. App Router pages render that existing content inside the new shared layout and design system.

## Routes

- `/` — Guidebook overview and curriculum
- `/units/unit1-negotiation` through `/units/unit9-javascript` — Competency units
- `/practice` — Question bank and project guides

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Create a production build with `npm run build` and run it with `npm start`.

## Project layout

```text
src/
  app/                  App Router pages, metadata, and global styles
  components/           Shared site header, theme provider, UI components
  lib/                  Lesson routing, source content, and class utilities
unit*.html              Original lesson sources
practice-bank.html      Original practice-bank source
index.html              Original guidebook overview source
styles.css              Existing lesson component styles and layout rules
script.js               Existing search, translation, navigation, and study interactions
```

The visual system uses a restrained forest-green and warm-neutral palette, clear type hierarchy, responsive layouts, and a persistent light/dark theme.
