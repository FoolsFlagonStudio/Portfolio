import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tag } from 'antd';
import { posts } from '../blog/posts';
import { formatDate } from '../blog/parse.js';
import { CtaPanel } from '../components/bits';

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog · Fools Flagon';
  }, []);

  return (
    <div className="container">
      <section className="home-hero" style={{ paddingBottom: 0 }}>
        <p className="eyebrow">Blog</p>
        <h1 className="display">Notes from the workbench.</h1>
        <p className="lead">
          Writing on building products end to end: design, engineering, and the things I learned the hard way.
        </p>
        <p className="faint" style={{ marginTop: 16, fontSize: 15 }}>
          <Link to="/blog/subscribe">Subscribe via RSS</Link>
        </p>
      </section>

      <section className="section" aria-label="Posts">
        {posts.length === 0 ? (
          <p className="muted">The first post is on its way.</p>
        ) : (
          <ol className="post-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className={p.cover ? 'post-row post-row--thumb' : 'post-row'}>
                  {p.cover && <img className="post-row__thumb" src={p.cover} alt="" loading="lazy" />}
                  <div className="post-row__body">
                  <p className="label">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min read
                    {p.draft && <span className="post-draft">Draft</span>}
                  </p>
                  <h2 className="post-row__title">{p.title}</h2>
                  {p.subtitle && <p className="post-row__subtitle">{p.subtitle}</p>}
                  {p.tags.length > 0 && (
                    <div>
                      {p.tags.map((t) => (
                        <Tag key={t} variant="outlined" style={{ marginTop: 4 }}>
                          {t}
                        </Tag>
                      ))}
                    </div>
                  )}
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="section">
        <CtaPanel />
      </section>
    </div>
  );
}
