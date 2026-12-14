import { loadPosts, type Post } from './parse.js';

// Every Markdown file in src/content/blog is a post. Drafts show while running
// `npm run dev`, and never on the live site.
const files = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const posts: Post[] = loadPosts(files, { includeDrafts: import.meta.env.DEV });

export const getPost = (slug: string | undefined) => posts.find((p) => p.slug === slug);
