import type { ComponentProps } from 'react';
import { Link } from 'waku';
import loadDoc from '../../utils/loadDoc.ts';
import { articleHref, type ArticleEntry } from '../../utils/scanArticles.ts';

type AnchorProps = ComponentProps<'a'> & {
  articles: ArticleEntry[];
  current: ArticleEntry;
};

const linkLabel = async (
  href: string,
  articles: ArticleEntry[],
  current: ArticleEntry
) => {
  const [url, hash] = href.split('#');
  const path = url.split('?')[0].replace(/\/$/, '');
  const target = path
    ? articles.find(a => articleHref(a.path) === path)
    : current;
  if (target) {
    if (!hash) return target.label;
    const { toc } = await loadDoc(target.file);
    const id = decodeURIComponent(hash);
    const heading = toc.find(h => h.id === id);
    if (heading?.title) return heading.title;
  }
  throw new Error(`${current.file}: Cannot infer link text for "${href}".`);
};

/**
 * Links between the pages go through the router,
 * and links to other sites open in a new tab.
 */
const Anchor = async (props: AnchorProps) => {
  const { href, children, articles, current, ...rest } = props;
  const label =
    children == null && href && /^(?:\/docs(?:[/?#]|$)|#)/.test(href)
      ? await linkLabel(href, articles, current)
      : children;
  if (href?.startsWith('/'))
    return (
      <Link to={href} {...rest}>
        {label}
      </Link>
    );
  if (href && /^https?:/.test(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {label}
      </a>
    );
  return (
    <a href={href} {...rest}>
      {label}
    </a>
  );
};

export default Anchor;
