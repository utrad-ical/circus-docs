import type { ComponentType } from 'react';
import type { MDXComponents } from 'mdx/types';
import type { TocItem } from '../mdx/rehypeTocExport.ts';
import { apiGroups } from './apiData.ts';

type DocModule = {
  default: ComponentType<{ components?: MDXComponents }>;
  toc: TocItem[];
};

const modules = import.meta.glob<DocModule>('../../docs/**/*.{md,mdx}');

/**
 * Loads the compiled document.
 * @param file Path relative to the content root, like `users/login.md`.
 */
const loadDoc = async (file: string) => {
  const load = modules[`../../docs/${file}`];
  if (!load) throw new Error(`Document not found: ${file}`);
  const doc = await load();
  // The CLI reference keeps its own group navigation visible at every width.
  if (file === 'users/circus-cli-reference.md') return { ...doc, toc: [] };
  if (file !== 'dev/api-reference.md') return doc;
  return {
    ...doc,
    toc: apiGroups.map(({ id, name }) => ({ rank: 2, id, title: name }))
  };
};

export default loadDoc;
