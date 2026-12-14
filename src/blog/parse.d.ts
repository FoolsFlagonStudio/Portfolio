export interface Post {
  slug: string;
  title: string;
  subtitle?: string;
  /** YYYY-MM-DD */
  date: string;
  updated?: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  /** Link to the Dev.to copy, shown as "Discuss on DEV". */
  devto?: string;
  draft: boolean;
  description: string;
  readingMinutes: number;
  html: string;
}

export function renderMarkdown(markdown: string): string;
export function parsePost(filename: string, raw: string): Post;
export function loadPosts(files: Record<string, string>, options?: { includeDrafts?: boolean }): Post[];
export function formatDate(isoDate: string): string;
