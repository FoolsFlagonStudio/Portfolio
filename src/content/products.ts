import data from './products.json';

export interface Product {
  slug: string;
  group: 'cards' | 'tools';
  name: string;
  summary: string;
  /** Short spec line under the summary. */
  includes: string;
  /** Whole US dollars. Keep it the same as the price on the store. */
  price: number;
  image: string;
  alt: string;
  /** Where the Buy button goes. */
  url: string;
}

// The products live in JSON so scripts/build-blog.mjs can read them too.
export const products = data as Product[];

/** Sections of the Shop page, in order. A section with no products is hidden. */
export const productGroups: { id: Product['group']; title: string }[] = [
  { id: 'cards', title: 'Printable cards' },
  { id: 'tools', title: 'Design tools' },
];

export const storeUrl = 'https://flagonpress.gumroad.com';
