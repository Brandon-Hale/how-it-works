# how-it-works · Claude Code guidance

This project is a scroll-driven field guide called **How It Works**. Each article
explains one piece of "invisible machinery" (HTTPS handshake, public-key crypto,
neural networks, etc.) using pinned scenes and animated diagrams. The voice is
plain-English-first, technical-second.

## Writing rules (strict)

1. **Never use em dashes (the `—` character) in any text Claude writes for this
   project.** That includes user-facing copy (articles, hero, blurbs, sidebar,
   captions, headings) AND project documentation (READMEs, comments, commit
   messages, CLAUDE.md edits). Use a period, comma, colon, parentheses, or just
   rewrite the sentence.
2. **Simple line first, then the detail.** Every chapter, beat, or step opens with
   a one-sentence plain-English version (an analogy or a "what just happened in
   English"). Then the technical version follows. Existing pages use a `.simple`
   italic class for the lead line and a `.tldr` strip per chapter for the
   one-sentence chapter summary. Reuse those patterns.
3. **Keep depth, not jargon.** Never drop technical content to make something
   simpler. Instead: add an analogy, shorten the sentence, split it, or move the
   nuance to a "More detail · for the curious" deeper-dive block. The pattern is
   always plain-first, technical-after, never one-or-the-other.
4. **Every article should have a top-level TL;DR** right after the hero, before
   Chapter 01. Five to seven short lines summarising the entire piece. The reader
   should be able to walk away after the TL;DR with a defensible mental model.
5. **Short sentences.** If a sentence has more than one clause joined by a dash or
   semicolon, split it.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind v4 (CSS-first config in `app/globals.css` `@theme` block)
- CSS modules per page for bespoke scrolly/animation styles
- `next/font/google` for Fraunces, Inter, JetBrains Mono

Common scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run typecheck`.

## Where things live

```
app/
  layout.tsx           # fonts, <Header/>, <ProgressBar/>, <Sidebar/>
  globals.css          # Tailwind import + design tokens + body resets + .app-shell offset for sidebar
  icon.tsx             # favicon (ImageResponse, brand-mark gradient)
  page.tsx             # landing page (groups articles by category)
  internet/
    https-handshake/   # the canonical full template
    public-key/        # placeholder
  ai/
    neural-networks/   # placeholder
components/
  Header.tsx           # top bar, brand on left, article meta on right
  ProgressBar.tsx      # scroll-progress strip across the top
  Sidebar.tsx          # fixed left, search + categories + article links
  ArticleCard.tsx      # used on landing page
  ArticleHero.tsx      # SHARED hero. Left text + right animation slot. Used on every article.
  ArticleTLDR.tsx      # SHARED TL;DR section. Numbered points + foot.
  animations/          # one component per article hero animation (Handshake, PublicKey, NeuralNet)
lib/
  articles.ts          # SOURCE OF TRUTH for article registry + categories
  useScrolly.ts        # typed hook replacing the original setupScrolly IIFE
```

## Shared article shape

Every article page (live or sketch) uses the same shell:

```tsx
// at the top of the page file, declare per-page configs:
const HERO = {
  eyebrow: '...',
  title: '...',         // HTML, supports <em> and <span class="blue">
  deck: '...',          // HTML, supports <em>
  byline: [...],        // optional 3-stat row (live pages)
  badge: '...',         // optional top-right badge
  accent: 'gold' | 'blue', // optional, defaults to gold
};

const TLDR = {
  label: '...',
  heading: '...',       // HTML
  points: [{ text: '...' }, ...],
  foot: '...',
};

// then render:
<ArticleHero {...HERO} animation={<MyHeroAnimation />}>
  {/* optional extra block in the left column, e.g. a TOC for sketches */}
</ArticleHero>
<ArticleTLDR {...TLDR} />
{/* ... rest of the article ... */}
```

**Always use this shape.** Don't hand-roll another hero or TL;DR. If a page needs
a new variant of these areas, extend the shared component and document the prop
here, don't fork the component into the page module.

Each hero animation is its own component under `components/animations/`. Add a
new one when you add a new article. Keep the visual self-contained (no JS that
relies on global page state).

## Adding a new article

1. Add a row to `articles` in `lib/articles.ts` (slug, category, number, title,
   blurb, tags, status, optional `feature`).
2. Create `app/<category>/<slug>/page.tsx`. For a sketch placeholder, copy
   `app/internet/public-key/`. For a full scrolly explainer, copy
   `app/internet/https-handshake/`.
3. Create the matching `page.module.css` next to it for bespoke styles.
4. The article appears automatically on the landing page and in the sidebar.

## Adding a new category

1. Add a row to `categories` in `lib/articles.ts`.
2. Add the slug to the `CategorySlug` union in the same file.
3. Create `app/<slug>/` and start adding articles under it.

## CSS module gotcha

Some inner JSX uses bare class names (`className="icon"`, `"row"`, `"d"`,
`"label"`, `"arrow"`, `"note"`, etc.) that share styles inside scoped parents. In
the matching CSS module, those inner classes must be wrapped with `:global(...)`.
See `app/internet/https-handshake/page.module.css` for the pattern.

## Design tokens

Defined once in `app/globals.css` inside `@theme`. Tailwind v4 generates
utilities from them: `bg-ink`, `text-paper`, `text-accent`, `font-serif`, etc.
Token names mirror the original prototype (`--color-ink`, `--color-paper`,
`--color-accent`, `--color-accent-2`, `--color-accent-3`, `--color-rule`,
`--color-muted`, `--color-dim`).

## Things that are NOT in scope

- Tests. Visual parity is the spec.
- MDX. The articles are hand-tuned scroll-driven pages, not a content pipeline.
