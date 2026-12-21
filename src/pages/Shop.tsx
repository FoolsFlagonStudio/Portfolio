import { useEffect } from 'react';
import { Button } from 'antd';
import { ButtonLink, CtaPanel, SectionHead, Shot } from '../components/bits';
import { productGroups, products, storeUrl, type Product } from '../content/products';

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
          <span className="product-card__price">${p.price}</span>
          <Button
            href={p.url}
            target="_blank"
            rel="noreferrer"
            type="primary"
            shape="round"
            aria-label={`Buy on Gumroad: ${p.name}`}
          >
            Buy on Gumroad
          </Button>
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
          <h1 className="display">Cards and design tools for good company.</h1>
          <p className="lead">
            Flagon Press is the print shop of Fools Flagon. Everything here is a digital download, so it's yours as
            soon as you check out.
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
            <div className="product-grid">
              {items.map((p) => (
                <ProductCard key={p.slug} p={p} wide={items.length === 1} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="section">
        <CtaPanel
          title="Question before you buy?"
          text="Checkout and downloads run through Gumroad. For anything about the products, just ask."
        >
          <ButtonLink to="/contact" primary>
            Get in touch
          </ButtonLink>
          <ButtonLink to={storeUrl}>Visit the Gumroad store</ButtonLink>
        </CtaPanel>
      </section>
    </div>
  );
}
