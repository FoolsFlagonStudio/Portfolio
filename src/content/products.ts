import data from './products.json';

export type StoreId = 'gumroad' | 'etsy';

export interface Product {
  slug: string;
  group: 'apparel' | 'mugs' | 'cards' | 'tools';
  name: string;
  /** A sentence or two for search engines. The cards on the page don't show it. */
  summary: string;
  /** Short spec line on the card. */
  includes: string;
  /** US dollars. Keep it the same as the price on the store. */
  price: number;
  /** Shows "From $...", for products whose price depends on the size. */
  priceFrom?: boolean;
  image: string;
  alt: string;
  /** One Buy button per store. The first one listed is the main button. */
  stores: Partial<Record<StoreId, string>>;
}

// The products live in JSON so scripts/build-blog.mjs can read them too.
export const products = data as Product[];

/** Sections of the Shop page, in order. A section with no products is hidden. */
export const productGroups: { id: Product['group']; title: string; note: string }[] = [
  { id: 'apparel', title: 'Apparel', note: 'Made to order. Shipping is added at checkout.' },
  { id: 'mugs', title: 'Mugs', note: 'Made to order. Shipping is added at checkout.' },
  { id: 'cards', title: 'Printable cards', note: 'Instant downloads. Print them at home or at a print shop.' },
  { id: 'tools', title: 'Design tools', note: 'Instant downloads for your computer.' },
];

export const stores: Record<StoreId, { name: string; url: string }> = {
  gumroad: { name: 'Gumroad', url: 'https://flagonpress.gumroad.com' },
  etsy: { name: 'Etsy', url: 'https://flagonpress.etsy.com' },
};

export const formatPrice = (p: Product) =>
  `${p.priceFrom ? 'From ' : ''}$${Number.isInteger(p.price) ? p.price : p.price.toFixed(2)}`;
