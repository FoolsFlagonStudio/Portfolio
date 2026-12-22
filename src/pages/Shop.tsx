import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from 'antd';
import { ButtonLink, CtaPanel, SectionHead, Shot } from '../components/bits';
import { formatPrice, productGroups, products, stores, type Product, type StoreId } from '../content/products';

/** How many products each section shows under All, before its "See all" button. */
const PREVIEW_COUNT = 8;

const groups = productGroups
  .map((g) => ({ ...g, items: products.filter((p) => p.group === g.id) }))
  .filter((g) => g.items.length > 0);

function ProductCard({ p }: { p: Product }) {
  const links = Object.entries(p.stores) as [StoreId, string][];
  return (
    <article className="product-card">
      {/* The Buy button is the accessible link; this makes the photo clickable too. */}
      <a className="product-card__cover" href={links[0][1]} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <Shot src={p.image} alt={p.alt} label={`${p.name} cover`} minHeight={0} />
      </a>
      <div className="product-card__body">
        <h3 className="product-card__title">{p.name}</h3>
        <p className="product-card__includes">{p.includes}</p>
        <p className="product-card__price">{formatPrice(p)}</p>
        <div className="product-card__stores">
          {links.map(([id, url], i) => (
            <Button
              key={id}
              href={url}
              target="_blank"
              rel="noreferrer"
              type={i === 0 ? 'primary' : 'default'}
              shape="round"
              aria-label={`Buy on ${stores[id].name}: ${p.name}`}
            >
              {links.length === 1 ? `Buy on ${stores[id].name}` : stores[id].name}
            </Button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Shop() {
  // The chosen category is in the address, so /shop?type=mugs can be shared.
  const [params, setParams] = useSearchParams();
  const active = groups.find((g) => g.id === params.get('type'));
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Shop · Fools Flagon';
  }, []);

  const choose = (id?: Product['group']) => {
    setParams(id ? { type: id } : {}, { replace: true, preventScrollReset: true });
    // From further down the page, go back to the start of the list.
    if (listRef.current && listRef.current.getBoundingClientRect().top < 0) listRef.current.scrollIntoView();
  };

  return (
    <div className="container">
      <section className="home-hero shop-hero">
        <div className="shop-hero__text">
          <p className="eyebrow">Shop · Flagon Press</p>
          <h1 className="display">Cards, apparel and design tools for good company.</h1>
          <p className="lead">
            Flagon Press is the print shop of Fools Flagon. Pick something out for a friend, or keep it for yourself.
          </p>
        </div>
        <img className="shop-hero__logo" src="/images/shop/flagon-press.webp" alt="Flagon Press" width={600} height={600} />
      </section>

      <div className="shop-filters" role="group" aria-label="Filter products">
        <button type="button" aria-pressed={!active} onClick={() => choose()}>
          All <span>{products.length}</span>
        </button>
        {groups.map((g) => (
          <button key={g.id} type="button" aria-pressed={active === g} onClick={() => choose(g.id)}>
            {g.title} <span>{g.items.length}</span>
          </button>
        ))}
      </div>

      <div className="shop-list" ref={listRef}>
        {(active ? [active] : groups).map((g) => {
          const items = active ? g.items : g.items.slice(0, PREVIEW_COUNT);
          return (
            <section key={g.id} className="shop-section" aria-labelledby={`${g.id}-h`}>
              <SectionHead id={`${g.id}-h`} title={g.title} />
              <p className="muted shop-note">{g.note}</p>
              <div className="product-grid">
                {items.map((p) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
              {items.length < g.items.length && (
                <Button className="shop-more" shape="round" size="large" onClick={() => choose(g.id)}>
                  See all {g.items.length} in {g.title}
                </Button>
              )}
            </section>
          );
        })}
      </div>

      <section className="section">
        <CtaPanel
          title="Question before you buy?"
          text="Each Buy button opens the store that handles checkout. For anything about the products, just ask."
        >
          <ButtonLink to="/contact" primary>
            Get in touch
          </ButtonLink>
          <ButtonLink to={stores.etsy.url}>Etsy store</ButtonLink>
          <ButtonLink to={stores.gumroad.url}>Gumroad store</ButtonLink>
        </CtaPanel>
      </section>
    </div>
  );
}
