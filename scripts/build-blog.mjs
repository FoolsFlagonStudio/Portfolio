// Runs after `vite build`. For each published post it writes dist/blog/<slug>/index.html
// with the post's own title, description, canonical URL and preview image, plus the post
// itself in the HTML, so search engines and link previews (LinkedIn, Slack, X) see the real
// post without running JavaScript. It also writes the blog index page, an RSS feed for
// Dev.to to import from, the Shop page (so its link previews work too), and a sitemap.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatDate, loadPosts } from '../src/blog/parse.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const postsDir = join(root, 'src/content/blog');
const products = JSON.parse(readFileSync(join(root, 'src/content/products.json'), 'utf8'));
const { siteUrl } = JSON.parse(readFileSync(join(root, 'src/config/site-url.json'), 'utf8'));

const SITE_NAME = 'Fools Flagon';
const AUTHOR = 'Evan Roberts';
const BLOG_TITLE = `Blog · ${SITE_NAME}`;
const BLOG_DESCRIPTION =
  'Writing on building products end to end: design, engineering, and the things I learned the hard way.';
const DEFAULT_IMAGE = '/images/fools-flagon-banner.png';
// Pages besides the blog, for the sitemap. Add new pages and case studies here.
const PAGES = ['/', '/work', '/work/victual', '/work/sofron', '/work/edgeforge', '/shop', '/services', '/about', '/contact'];

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const absolute = (url) => (/^https?:\/\//.test(url) ? url : `${siteUrl}${url.startsWith('/') ? '' : '/'}${url}`);
const absolutizeHtml = (html) => html.replace(/(src|href)="\/(?!\/)/g, `$1="${siteUrl}/`);
const rfc822 = (isoDate) => new Date(`${isoDate}T12:00:00Z`).toUTCString();

const files = {};
for (const name of readdirSync(postsDir).filter((f) => f.endsWith('.md'))) {
  files[name] = readFileSync(join(postsDir, name), 'utf8');
}
const posts = loadPosts(files); // drafts are left out
const template = readFileSync(join(dist, 'index.html'), 'utf8');

/** The built index.html with the head tags swapped for this page's and `body` placed in #root. */
function page({ title, ogTitle, description, path, image, type = 'website', extraHead = '', body }) {
  const url = `${siteUrl}${path}`;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${esc(BLOG_TITLE)}" href="${siteUrl}/blog/rss.xml" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(ogTitle ?? title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(absolute(image ?? DEFAULT_IMAGE))}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    extraHead,
  ]
    .filter(Boolean)
    .join('\n    ');
  const html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/g, '')
    .replace(/<meta\s+(property="og:|name="twitter:)[^>]*>\s*/g, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!html.includes(head)) throw new Error('Could not place the head tags in dist/index.html');
  return html;
}

function write(relPath, contents) {
  const full = join(dist, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, contents);
}

// One page per post.
for (const p of posts) {
  const meta = `<p class="eyebrow"><time datetime="${p.date}">${formatDate(p.date)}</time> · ${p.readingMinutes} min read</p>`;
  const body = `<main class="container"><article class="blog-post"><header class="blog-post__header">${meta}<h1 class="blog-post__title">${esc(p.title)}</h1>${
    p.subtitle ? `<p class="lead">${esc(p.subtitle)}</p>` : ''
  }</header><div class="prose">${p.html}</div></article></main>`;
  const extraHead = [
    `<meta property="article:published_time" content="${p.date}" />`,
    p.updated ? `<meta property="article:modified_time" content="${p.updated}" />` : '',
    `<meta property="article:author" content="${AUTHOR}" />`,
    ...p.tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
  ]
    .filter(Boolean)
    .join('\n    ');
  write(
    `blog/${p.slug}/index.html`,
    page({ title: `${p.title} · ${SITE_NAME}`, ogTitle: p.title, description: p.description, path: `/blog/${p.slug}`, image: p.shareImage ?? p.cover, type: 'article', extraHead, body }),
  );
}

// The blog index.
const list = posts
  .map(
    (p) =>
      `<li><a class="post-row${p.cover ? ' post-row--thumb' : ''}" href="/blog/${p.slug}">${
        p.cover ? `<img class="post-row__thumb" src="${esc(p.cover)}" alt="" loading="lazy">` : ''
      }<div class="post-row__body"><p class="label">${formatDate(p.date)}</p><h2 class="post-row__title">${esc(p.title)}</h2>${
        p.subtitle ? `<p class="post-row__subtitle">${esc(p.subtitle)}</p>` : ''
      }</div></a></li>`,
  )
  .join('');
write(
  'blog/index.html',
  page({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    path: '/blog',
    body: `<main class="container"><h1 class="display">Notes from the workbench.</h1><ol class="post-list">${list}</ol></main>`,
  }),
);

// The subscribe page (rendered by the app; this file gives it its own title and lets the
// /blog/:slug rewrite in vercel.json find a file).
write(
  'blog/subscribe/index.html',
  page({
    title: `Subscribe · ${SITE_NAME}`,
    description: 'Follow the Fools Flagon blog with RSS.',
    path: '/blog/subscribe',
    body: '<main class="container"><h1 class="display">Follow the blog.</h1></main>',
  }),
);

// The Shop page.
write(
  'shop/index.html',
  page({
    title: `Shop · ${SITE_NAME}`,
    ogTitle: 'Flagon Press: cards, sweatshirts and design tools',
    description: 'Printable cards, sweatshirts and design tools from Flagon Press, the print shop of Fools Flagon.',
    path: '/shop',
    image: '/images/shop/share.jpg',
    body: `<main class="container"><h1 class="display">Cards, sweatshirts and design tools for good company.</h1><ul>${products
      .map((p) => `<li><a href="${esc(Object.values(p.stores)[0])}">${esc(p.name)}</a>, ${p.priceFrom ? 'from ' : ''}$${p.price}. ${esc(p.summary)}</li>`)
      .join('')}</ul></main>`,
  }),
);

// RSS, with the full post so Dev.to can import it.
const items = posts
  .map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${siteUrl}/blog/${p.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${p.slug}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${esc(p.description)}</description>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n')}
      <content:encoded><![CDATA[${absolutizeHtml(p.html).replace(/]]>/g, ']]]]><![CDATA[>')}]]></content:encoded>
    </item>`,
  )
  .join('\n');
write(
  'blog/rss.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${esc(BLOG_TITLE)}</title>
    <link>${siteUrl}/blog</link>
    <description>${esc(BLOG_DESCRIPTION)}</description>
    <language>en-us</language>
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml" />
${posts.length ? `    <lastBuildDate>${rfc822(posts[0].updated ?? posts[0].date)}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`,
);

// Sitemap and robots.txt.
const urls = [
  ...PAGES.map((path) => `  <url><loc>${siteUrl}${path === '/' ? '' : path}</loc></url>`),
  `  <url><loc>${siteUrl}/blog</loc></url>`,
  ...posts.map((p) => `  <url><loc>${siteUrl}/blog/${p.slug}</loc><lastmod>${p.updated ?? p.date}</lastmod></url>`),
];
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`Blog: ${posts.length} post${posts.length === 1 ? '' : 's'} built, plus /blog, /shop, rss.xml and sitemap.xml`);
