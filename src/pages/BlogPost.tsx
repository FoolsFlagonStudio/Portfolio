import { useEffect, type MouseEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Tag } from 'antd';
import { getPost } from '../blog/posts';
import { formatDate } from '../blog/parse.js';
import { ButtonLink, CtaPanel } from '../components/bits';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const navigate = useNavigate();

  // Links inside the post to other pages of the site stay in the app instead of reloading it.
  const onProseClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a');
    const href = a?.getAttribute('href');
    if (!href || !href.startsWith('/') || href.startsWith('//') || /\.[a-z0-9]+$/i.test(href)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} · Fools Flagon`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', post.description);
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <div className="container">
      <article className="blog-post">
        <header className="blog-post__header">
          <p className="eyebrow">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
            {post.draft && <span className="post-draft">Draft</span>}
          </p>
          <h1 className="blog-post__title">{post.title}</h1>
          {post.subtitle && <p className="lead">{post.subtitle}</p>}
          {post.tags.length > 0 && (
            <div style={{ marginTop: 20 }}>
              {post.tags.map((t) => (
                <Tag key={t} variant="outlined">
                  {t}
                </Tag>
              ))}
            </div>
          )}
        </header>

        {post.cover && <img className="blog-post__cover" src={post.cover} alt={post.coverAlt ?? ''} />}

        <div className="prose" onClick={onProseClick} dangerouslySetInnerHTML={{ __html: post.html }} />

        <footer className="blog-post__footer">
          <Link to="/blog">← All posts</Link>
          {post.devto && <ButtonLink to={post.devto}>Discuss on DEV</ButtonLink>}
        </footer>
      </article>

      <section className="section">
        <CtaPanel />
      </section>
    </div>
  );
}
