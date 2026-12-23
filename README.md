# Fools Flagon portfolio

The studio and portfolio site for Fools Flagon (Evan Roberts). Vite + React + TypeScript + Ant Design.

Each case study has a **Design / Engineering** toggle that flips the chapters like cards. The view is in the URL, so you can link straight to one side: `/work/victual?view=engineering`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run todos      # list every placeholder still on the site
```

## Where things live

| What | Where |
| --- | --- |
| Email, LinkedIn, resume, contact form, price line | `src/config/site.ts` |
| Demo and store links | `src/content/links.ts` |
| Project cards (Home + Work) | `src/content/projects.ts` |
| Case studies | `src/content/victual.tsx`, `src/content/sofron.tsx` |
| Shop products | `src/content/products.json` |
| Services | `src/content/services.ts` |
| Brand colors (Ant Design theme) | `src/theme.ts`, `src/styles/global.css` |
| Images | `public/images/...` |

**Images:** every image uses the `Shot` component. Until a file exists it shows a dashed placeholder with the exact path it expects. Drop the file at that path and it appears, no code change needed.

**Placeholders:** text still to write is wrapped in `<Todo>` and shows as a dashed gold box. `npm run todos` lists them all. Clear the list before launch.

## Writing a blog post

Posts are Markdown files in `src/content/blog/`. The file name is the address: `my-post.md` is published at `/blog/my-post`.

1. Copy `src/content/blog/post-template.md`, which shows every formatting option, and rename it.
2. Fill in the header block at the top (`title`, `date` and `subtitle`, plus optional `tags`, `cover` and `devto`).
3. Leave `draft: true` while you write. Drafts show under `npm run dev` and never on the live site.
4. Delete `draft: true` and push when it's ready.

Images for posts go in `public/images/blog/`.

The build (`scripts/build-blog.mjs`) also writes a static page per post with its own title, description and preview image, plus `/blog/rss.xml`, `/sitemap.xml` and `/robots.txt`. The live address used in those comes from `src/config/site-url.json`.

**Dev.to:** in Dev.to, open Settings → Extensions → "Publishing to DEV Community from RSS", enter `https://<your domain>/blog/rss.xml`, and tick "Mark the RSS source as canonical URL by default". New posts arrive in Dev.to as drafts with the canonical URL pointing back here. Review them there and publish. Add the Dev.to link to the post's `devto` field to show a "Discuss on DEV" button.

## Adding a shop product

1. Put a 4:3 cover image in `public/images/shop/` (1200x900 WebP works well).
2. Add an entry to `src/content/products.json`. `group` is `apparel`, `mugs`, `cards` or `tools`; add new sections in `src/content/products.ts`.
3. `stores` holds the product's link on each store (`gumroad`, `etsy`). Each one gets a Buy button, and the first is the main one.
4. The price is typed in by hand: when it changes on the store, change it here too. Add `"priceFrom": true` to show "From $42.99" when the price depends on the size.

The page shows the first 8 products of each section, with a button to see the rest, so put the ones you want seen first at the top of their section. `/shop?type=mugs` links straight to one category.

## Adding a case study

1. Copy `src/content/sofron.tsx`, change the content and chapters.
2. Add it to `caseStudies` and `projects` in `src/content/projects.ts`.
3. It's live at `/work/<slug>`.

## Deploying (Vercel)

1. Import this repo at vercel.com/new. It detects Vite: build `npm run build`, output `dist`.
2. `vercel.json` already sends every route to `index.html`, so deep links like `/work/sofron` work.
3. Add your domain under Project → Settings → Domains and follow the DNS steps.
4. Contact form: add `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` under Project → Settings → Environment Variables, then redeploy. Details in `CONTENT_CHECKLIST.md`. Without them the form opens the visitor's email app instead.
