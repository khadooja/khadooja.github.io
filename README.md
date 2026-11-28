# Portfolio redesign: review build (NOT published)

Separate from the live site. Nothing here is connected to GitHub or Vercel.

Run: `npm run dev` (needs Node.js, installs nothing), then open
- http://localhost:8000/        Arabic (default)
- http://localhost:8000/en/     English
The language link in the top bar switches between them.
Fonts (Cairo, IBM Plex Mono) load from Google Fonts: self-host before any publishing decision.

## How the two languages work
build.mjs writes all four pages (index and Wazan study, in Arabic and English) from ONE source.
Every text is written once as T('English', 'Arabic'), side by side. Edit build.mjs, then run `npm run build`.
Do not edit the generated index.html / en/index.html / work/wazan.html / en/work/wazan.html by hand.

## Structure
- assets/css/tokens.css: fonts, sizes, one colour palette per scene (.s-wazan, .s-taskmate ...).
- assets/css/base.css, components.css: reset, phone frame, hero, pinned galleries, sections, right-to-left rules.
- assets/js/main.js: letter animation, colour morph between scenes, pinned sideways galleries, hero parallax, reveals.
  Reduced-motion turns off pinning and animation.
- assets/shots/: real Wazan screenshots. assets/screens/: phone screens split from the original mockups (assets/mockups/ keeps the originals).

## Content status
All copy is from the current live site and is UNVERIFIED against the projects. The Arabic text is a first translation to be reviewed by Khadija.
Wazan claims, ~170 tests, CI, store releases, Quran checker figures, TaskMate/MindTrack/Recipe/Chat feature lists, freelance and hackathon lines: verify before publishing.
TaskMate, MindTrack, Recipe and Chat screens are designed mockups, labelled as such. The Wazan rate demo is NOT built.

## Latest round (from the portfolio research)
- Every project has the same facts: number, category, Role, Status, one link row. Role is "Flutter developer" and Status comes from the old site: CONFIRM both for each project.
- Sections are numbered 01 to 05 and each ends with a "Next" link. The stack list now shows only tools used in the five projects, with where each appears.
- Draft notes and the placeholder block were removed from the Wazan study. The exchange-rate demo is NOT built: it needs the Drift schema.
- Meta description, theme colour, favicon (assets/favicon.svg) and assets/og.png added. og:url, og:image and canonical are only written when SITE is set at the top of build.mjs (needs the final address; never a localhost address).
- Phone galleries: previous/next buttons, arrow keys, mouse drag. On wide screens the scene pins and scroll moves the phones (shorter than before); on phones it is a normal swipeable row.
