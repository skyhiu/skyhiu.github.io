# Muhammad Riva Alghifari — Portfolio

My personal portfolio site. A playful, sticker-themed single page that introduces who I am, what I build, and how to reach me.

**Live site:** [skyhiu.github.io](https://skyhiu.github.io) (Indonesian) · [skyhiu.github.io/en](https://skyhiu.github.io/en/) (English)

<p>
  <img src=".github/assets/preview-desktop.jpg" alt="Desktop view of the portfolio hero" width="640" />
  <img src=".github/assets/preview-mobile.jpg" alt="Mobile view of the portfolio hero" width="180" />
</p>

## Features

- **Two languages** — Indonesian at `/` and English at `/en/`, each with its own metadata and `hreflang` links
- **Light and dark theme** — follows the system setting and remembers a manual choice
- **Playful interactions** — stickers can be pressed and dragged, letters wave on hover, the nav plate slides between sections
- **Accessible** — keyboard friendly, visible focus rings, screen reader labels, and calmer motion when `prefers-reduced-motion` is on
- **Mobile first** — designed for phones, with a separate desktop layout
- **Fully static** — exported to plain HTML, CSS, and JS, so it runs on any static host

## Tech stack

| Area      | Tools                                                        |
| --------- | ------------------------------------------------------------ |
| Framework | [Next.js 16](https://nextjs.org) (App Router, static export) |
| UI        | React 19, TypeScript (strict)                                |
| Styling   | CSS Modules and CSS custom properties (design tokens)        |
| Motion    | CSS animations and the Web Animations API                    |
| Quality   | Prettier, TypeScript, a custom design rule checker           |
| Hosting   | GitHub Pages, deployed by GitHub Actions                     |

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/skyhiu/skyhiu.github.io.git
cd skyhiu.github.io
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Command                | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Starts the development server                                   |
| `npm run build`        | Builds the static site into `out/`                              |
| `npm run typecheck`    | Generates route types and checks TypeScript                     |
| `npm run format`       | Formats every file with Prettier                                |
| `npm run format:check` | Fails if a file is not formatted                                |
| `npm run check:design` | Fails on raw colors or sizes outside the tokens, or on comments |
| `npm run check`        | Runs the format check, typecheck, and design check together     |

To preview the production build, serve the `out/` folder with any static server, for example `npx serve out`.

## Project structure

```
src/
├─ app/                  Routes: (id) for "/", (en)/en for "/en/", plus robots.txt, sitemap.xml, and icons
├─ components/
│  ├─ HomePage.tsx       Puts the nav, every section, and the footer together
│  ├─ layout/            Page shell: <html> document, navigation, footer, theme and language switches
│  ├─ sections/          One folder per section: hero, about, skills, projects, contact
│  ├─ stickers/          SVG stickers, nav icons, and the hero window illustration
│  ├─ ui/                Small reusable pieces: action link, animated text, responsive image
│  └─ interactions/      Page-wide behavior: press and drag toys, idle motion, first-interaction wake up
├─ content/              Typed data: profile, projects, navigation
├─ hooks/                React hooks: active section, reveal on scroll, theme, hydration
├─ i18n/                 Locales, Indonesian and English dictionaries, page metadata
├─ lib/                  Helpers: CSS utilities, fonts, theme storage, page wake up
└─ styles/               Global CSS: design tokens, themes, base reset, toy and sheet effects
public/images/           Illustrations in AVIF and WebP at two widths each
public/og-image.png      Link preview image shown when the site is shared
scripts/                 Design rule checker used by `npm run check:design`
```

## How it works

- **Content lives in data, not in components.** Text for each language is in `src/i18n/dictionaries/*.json`, and profile, skills, and projects are in `src/content/`. Components only read from there, so updating the site rarely means touching JSX.
- **Every visual value is a token.** Colors, font sizes, spacing, and timings are defined once in `src/styles/tokens.css`. The design checker blocks raw values elsewhere, which keeps the look consistent.
- **Server first, client where needed.** Sections render as static HTML. Only parts that react to the user (navigation, project picker, contact scene, theme switch) are client components.
- **Motion is progressive.** Intro animations are plain CSS so they play before JavaScript loads. Interactive motion uses the Web Animations API and is skipped when reduced motion is preferred.
- **Works without JavaScript.** Content is visible in the static HTML, and only blocks below the fold are hidden for their reveal once the app is running. Controls that need JavaScript (theme switch, copy email, project dots) render after hydration, so a slow or failed bundle never leaves dead buttons or a frozen page.
- **Three layouts.** Phones get a single column, tablets (600 to 1023 px) keep that column with wider edges, a centred dock, and roomier sections, and desktops (1024 px and up) switch to a 12 column grid.

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). It installs dependencies, runs `npm run check`, builds the static export, and publishes `out/` to GitHub Pages.

## Credits

Konata Izumi is a character from _Lucky Star_ © Kagami Yoshimizu / Lucky Paradise. The illustrations belong to their original artists and are used here for a non-commercial personal portfolio. The typefaces are Sofia Sans and Sofia Sans Extra Condensed.
