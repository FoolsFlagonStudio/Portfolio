import { useEffect } from 'react';
import { Button } from 'antd';
import { ButtonLink, CtaPanel, SectionHead, Shot } from '../components/bits';
import { formatPrice, productGroups, products, stores, type Product, type StoreId } from '../content/products';

function ProductCard({ p, wide }: { p: Product; wide?: boolean }) {
  return (
    <article className={wide ? 'product-card product-card--wide' : 'product-card'}>
      <div className="product-card__cover">
        <Shot src={p.image} alt={p.alt} label={`${p.name} cover`} />
      </div>
      <div className="product-card__body">
        <h3 className="project-card__title">{p.name}</h3>
        <p className="muted">{p.summary}</p>
        <p className="product-card__includes">{p.includes}</p>
        <div className="product-card__buy">
          <span className="product-card__price">{formatPrice(p)}</span>
          <div className="product-card__stores">
            {(Object.entries(p.stores) as [StoreId, string][]).map(([id, url], i) => (
              <Button
                key={id}
                href={url}
                target="_blank"
                rel="noreferrer"
                type={i === 0 ? 'primary' : 'default'}
                shape="round"
                aria-label={`Buy on ${stores[id].name}: ${p.name}`}
              >
                Buy on {stores[id].name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Shop() {
  useEffect(() => {
    document.title = 'Shop · Fools Flagon';
  }, []);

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

      {productGroups.map((g) => {
        const items = products.filter((p) => p.group === g.id);
        if (items.length === 0) return null;
        return (
          <section key={g.id} className="section" aria-labelledby={`${g.id}-h`}>
            <SectionHead id={`${g.id}-h`} title={g.title} />
            <p className="muted shop-note">{g.note}</p>
            <div className="product-grid">
              {/* An odd one out fills the last row. */}
              {items.map((p, i) => (
                <ProductCard key={p.slug} p={p} wide={i === items.length - 1 && i % 2 === 0} />
              ))}
            </div>
          </section>
        );
      })}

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
