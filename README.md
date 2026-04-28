# how-it-works

**How It Works**. A scroll-driven field guide to invisible machinery. Pinned
scenes, animated diagrams, and a writing voice that actually wants you to
understand. Built with Next.js 16, React 19, TypeScript, and Tailwind v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with HMR |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |

## Project shape

```
app/
├── layout.tsx              # fonts, <Header/>, <ProgressBar/>, <Sidebar/>
├── globals.css             # tailwind import + @theme tokens + .app-shell offset
├── icon.tsx                # favicon (Next ImageResponse, brand-mark gradient)
├── page.tsx                # landing page, articles grouped by category
├── internet/
│   ├── https-handshake/    # the centerpiece, full scrolly explainer
│   └── public-key/         # placeholder
└── ai/
    └── neural-networks/    # placeholder

components/
├── Header.tsx              # top bar
├── Sidebar.tsx             # search + categories + article links
├── ProgressBar.tsx         # scroll progress strip
├── ArticleHero.tsx         # SHARED hero. left text + right animation slot
├── ArticleTLDR.tsx         # SHARED TL;DR section. numbered points + foot
├── ArticleCard.tsx         # used on landing page
└── animations/             # one component per article hero animation

lib/
├── articles.ts             # source-of-truth article registry
└── useScrolly.ts           # typed scrolly hook
```

## Adding a new article

1. **Register it** in `lib/articles.ts`. Set slug, category, number, title,
   blurb, tags, status, optional `feature` flag.
2. **Create the page** at `app/<category>/<slug>/page.tsx`. Define `HERO` and
   (for live articles) `TLDR` config objects at the top, then render
   `<ArticleHero {...HERO} animation={<YourAnimation />} />` and
   `<ArticleTLDR {...TLDR} />`. See `app/internet/https-handshake/page.tsx` for
   a full template, or `app/internet/public-key/page.tsx` for a sketch
   placeholder pattern.
3. **Create a hero animation** in `components/animations/<Name>.tsx`. SVG with
   CSS keyframes is preferred. Use a client component only if it needs JS
   (e.g. canvas).
4. **Style page-specific things** in `page.module.css` next to the page. Shared
   layout/typography lives in the design tokens; bespoke scrolly and animation
   rules belong in the page module. Inner classes used as bare strings inside
   scoped parents must be wrapped with `:global(...)` in the module file.
5. The article appears automatically on the landing page and in the sidebar.

## Adding a new category

1. Add an entry to `categories` in `lib/articles.ts`.
2. Add the slug to the `CategorySlug` union in the same file.
3. Create the folder `app/<slug>/` and start adding articles under it.

## Design tokens

Defined once in `app/globals.css` inside the `@theme` block. Tailwind v4 picks
them up and exposes utilities (`bg-ink`, `text-accent`, `font-serif`, etc.).
Token names: `--color-ink`, `--color-paper`, `--color-accent`,
`--color-accent-2`, `--color-accent-3`, `--color-rule`, `--color-muted`,
`--color-dim`, plus the three font variables. To rebrand, edit those tokens.

## Writing voice

Plain English first, technical detail second. No em dashes anywhere. Every
article should have a top-level TL;DR right after the hero with five to seven
short numbered lines that leave a defensible mental model behind. See
`CLAUDE.md` for the full set of writing rules.
