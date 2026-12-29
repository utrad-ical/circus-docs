import type { MDXComponents } from 'mdx/types';
import type { ArticleEntry } from '../../utils/scanArticles.ts';
import ProductLabel from '../ProductLabel.tsx';
import { Danger, Important, Info, Note, Tip, Warning } from './Admonition.tsx';
import Anchor from './Anchor.tsx';
import ApiReference, { ApiExample } from './ApiReference.tsx';
import { RevisionStatus, Tag } from './CaseBadges.tsx';
import CliCommand from './CliCommand.tsx';
import CodeBlock from './CodeBlock.tsx';
import { H2, H3, H4 } from './Heading.tsx';
import { Icon, Now, Required } from './misc.tsx';
import { ParamList } from './ParamList.tsx';
import { Steps } from './Steps.tsx';
import { TabItem, Tabs } from './Tabs.tsx';

/**
 * Components available in every document without importing them.
 */
const createComponents = (
  articles: ArticleEntry[],
  current: ArticleEntry
): MDXComponents => ({
  a: props => <Anchor {...props} articles={articles} current={current} />,
  pre: CodeBlock,
  h2: H2,
  h3: H3,
  h4: H4,
  ApiExample,
  ApiReference,
  CliCommand,
  CS: () => <ProductLabel name="CS" />,
  DB: () => <ProductLabel name="DB" />,
  Danger,
  Icon,
  Important,
  Info,
  Note,
  Now,
  ParamList,
  Required,
  RevisionStatus,
  Steps,
  TabItem,
  Tabs,
  Tag,
  Tip,
  Warning
});

export default createComponents;
