# MO9AWIL Handbook

The public handbook of [MO9AWIL](https://github.com/MO9AWILDOTMA): how the organization thinks, what it builds, how its people work, and the engineering standards it expects.

## Run it

Node.js 20.9 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run check` | Everything below, in order. Run it before you open a pull request. |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run check:content` | Broken links and anchors, missing pages, and patterns that suggest private information |
| `npm run build` | Production build |

## Where things are

| Path | What it holds |
| --- | --- |
| `content/` | The handbook itself, one MDX file per page |
| `content/navigation.json` | Sections and page order. It drives the sidebar, the index, search and the sitemap. |
| `app/globals.css` | Design tokens for both themes, and article typography |
| `components/` | Interface components |
| `lib/content.ts` | Reads the content and builds headings and search passages |

The site is fully static. It has no database, no accounts and no tracking.

## Add or change a page

1. Create `content/<section>/<page>.mdx` with a `title` and a `description`. `navTitle` (a shorter label) and `related` (page ids) are optional.
2. Add the page to `content/navigation.json`.
3. Run `npm run check`.

Besides Markdown, a page can use `<Note kind="required | note | open">`, `<Stages>` with `<Stage name="…">`, and `<Status>`.

## What must not be published here

Everything in this repository is public. Leave out credentials, internal addresses, customer information, personal details and operational specifics. If a detail is deliberately withheld, say so with `<Note kind="open">` instead of guessing.

## Configuration

Set `NEXT_PUBLIC_SITE_URL` once a custom domain is attached. On Vercel, the production domain is used automatically until then.
