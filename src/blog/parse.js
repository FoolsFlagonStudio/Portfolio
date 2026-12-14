// Turns a blog post's Markdown file into data and HTML.
// Plain JavaScript so the same code runs in the browser (through Vite) and in
// the Node build step (scripts/build-blog.mjs) without a TypeScript loader.
import { parse as parseYaml } from 'yaml';
import { Marked } from 'marked';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const WORDS_PER_MINUTE = 225;

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** Markdown to HTML: GitHub-flavored, with heading anchors and external links in a new tab. */
export function renderMarkdown(markdown) {
  const usedIds = new Map();
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        let id = slugify(text) || 'section';
        const n = usedIds.get(id) ?? 0;
        usedIds.set(id, n + 1);
        if (n) id += `-${n}`;
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        return `<a href="${escapeAttr(href)}"${title ? ` title="${escapeAttr(title)}"` : ''}${
          external ? ' target="_blank" rel="noreferrer"' : ''
        }>${text}</a>`;
      },
      image({ href, title, text }) {
        return `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy"${
          title ? ` title="${escapeAttr(title)}"` : ''
        }>`;
      },
    },
  });
  return md.parse(markdown, { async: false });
}

function firstParagraph(markdown) {
  const para = markdown
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(#|!\[|```|>|[-*] |\d+\. |<)/.test(p));
  if (!para) return '';
  const plain = para
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ');
  return plain.length > 160 ? `${plain.slice(0, 157).trimEnd()}...` : plain;
}

/** Parse one post file. `filename` is like "my-first-post.md"; it becomes the URL slug. */
export function parsePost(filename, raw) {
  const match = raw.match(FRONTMATTER);
  if (!match) throw new Error(`${filename}: missing the --- header block at the top`);
  const data = parseYaml(match[1]) ?? {};
  const body = match[2];
  for (const key of ['title', 'date']) {
    if (!data[key]) throw new Error(`${filename}: the header needs a "${key}"`);
  }
  const date = String(data.date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${filename}: date must look like 2026-12-14`);
  const words = body.split(/\s+/).filter(Boolean).length;
  const slug = String(data.slug ?? filename.replace(/^.*\//, '').replace(/\.md$/, ''));
  return {
    slug,
    title: String(data.title),
    subtitle: data.subtitle ? String(data.subtitle) : undefined,
    date,
    updated: data.updated ? String(data.updated) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: data.cover ? String(data.cover) : undefined,
    coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
    shareImage: data.shareImage ? String(data.shareImage) : undefined,
    devto: data.devto ? String(data.devto) : undefined,
    draft: data.draft === true,
    description: String(data.description ?? data.subtitle ?? firstParagraph(body)),
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    html: renderMarkdown(body),
  };
}

/** Parse a set of files ({ path: raw text }), newest first. Drafts are left out unless asked for. */
export function loadPosts(files, { includeDrafts = false } = {}) {
  return Object.entries(files)
    .map(([path, raw]) => parsePost(path, raw))
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

/** "2026-12-14" to "December 14, 2026", without time zone drift. */
export function formatDate(isoDate) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
