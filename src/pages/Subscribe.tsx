import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { App, Button, Input, Space } from 'antd';
import { CopyOutlined } from '@ant-design/icons';
import { ButtonLink } from '../components/bits';
import { site } from '../config/site';

const feedUrl = `${site.url}/blog/rss.xml`;

export default function Subscribe() {
  const { message } = App.useApp();

  useEffect(() => {
    document.title = 'Subscribe · Fools Flagon';
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(feedUrl);
      message.success('Feed address copied');
    } catch {
      message.info('Select the address and copy it');
    }
  };

  return (
    <div className="container">
      <section className="home-hero" style={{ paddingBottom: 96, maxWidth: 760 }}>
        <p className="eyebrow">Subscribe</p>
        <h1 className="display">Follow the blog.</h1>
        <p className="lead">
          New posts are published to an RSS feed. Add it to a feed reader and they'll show up there as soon as they're
          out, with no account or email needed.
        </p>

        <div className="panel" style={{ marginTop: 36, padding: 28 }}>
          <label htmlFor="feed-url" className="label" style={{ display: 'block', marginBottom: 10 }}>
            Feed address
          </label>
          <Space.Compact style={{ width: '100%' }}>
            <Input
              id="feed-url"
              readOnly
              value={feedUrl}
              size="large"
              onFocus={(e) => e.target.select()}
              style={{ fontFamily: 'var(--font-mono)' }}
            />
            <Button size="large" type="primary" icon={<CopyOutlined />} onClick={copy}>
              Copy
            </Button>
          </Space.Compact>
          <p className="muted" style={{ margin: '16px 0 0' }}>
            Paste it into a reader like Feedly, Inoreader or NetNewsWire.
          </p>
          <div className="btn-row" style={{ marginTop: 20 }}>
            <ButtonLink to={`https://feedly.com/i/subscription/feed%2F${encodeURIComponent(feedUrl)}`}>
              Add to Feedly
            </ButtonLink>
          </div>
        </div>

        <p className="faint" style={{ marginTop: 28, fontSize: 15 }}>
          Prefer to read on DEV? Posts are cross-posted there too. Or go back to <Link to="/blog">all posts</Link>.
        </p>
      </section>
    </div>
  );
}
