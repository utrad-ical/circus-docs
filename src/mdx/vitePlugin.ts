import mdx from '@mdx-js/rollup';
import rehypeShikiFromHighlighter, {
  type RehypeShikiCoreOptions
} from '@shikijs/rehype/core';
import { transformerMetaHighlight } from '@shikijs/transformers';
import type { Root } from 'hast';
import rehypeSlug from 'rehype-slug';
import remarkDeflist from 'remark-deflist';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkGithub from 'remark-github';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import githubLight from 'shiki/themes/github-light.mjs';
import type { Plugin } from 'vite';
import rehypeTocExport from './rehypeTocExport.ts';
import remarkDocImages from './remarkDocImages.ts';

// The JavaScript engine is used because the WebAssembly one
// fails to load in the dev server.
const highlighter = createHighlighterCore({
  engine: createJavaScriptRegexEngine(),
  themes: [
    {
      ...githubLight,
      // Keep terminal text legible on the light code block background.
      colors: {
        ...githubLight.colors,
        'terminal.ansiGreen': '#137133',
        'terminal.ansiYellow': '#906000',
        'terminal.ansiCyan': '#086e77',
        'terminal.ansiBrightBlack': '#626b73'
      }
    },
    import('shiki/themes/github-dark.mjs')
  ],
  langs: [
    import('shiki/langs/bash.mjs'),
    import('shiki/langs/docker.mjs'),
    import('shiki/langs/javascript.mjs'),
    import('shiki/langs/json.mjs'),
    import('shiki/langs/jsx.mjs'),
    import('shiki/langs/python.mjs'),
    import('shiki/langs/shellsession.mjs'),
    import('shiki/langs/tsx.mjs'),
    import('shiki/langs/typescript.mjs'),
    import('shiki/langs/yaml.mjs')
  ],
  langAlias: { 'shell-session': 'shellsession' }
});

// In ansi fences, [bold][cyan]Heading[/] resets both styles at the end.
const ansiCodes: Record<string, number> = {
  bold: 1,
  red: 31,
  green: 32,
  yellow: 33,
  blue: 34,
  magenta: 35,
  cyan: 36,
  gray: 90,
  '/': 0
};

const shikiOptions: RehypeShikiCoreOptions = {
  themes: { light: 'github-light', dark: 'github-dark' },
  defaultColor: 'light-dark()',
  defaultLanguage: 'text',
  // ```js title="index.js"
  parseMetaString: meta => ({
    title: /\btitle=(?:"([^"]*)"|(\S+))/.exec(meta)?.slice(1).find(Boolean)
  }),
  transformers: [
    transformerMetaHighlight(),
    {
      preprocess(code) {
        if (this.options.lang !== 'ansi') return;
        return code.replace(/\[([a-z]+|\/)\]/g, (tag, name) =>
          Object.hasOwn(ansiCodes, name) ? `\x1b[${ansiCodes[name]}m` : tag
        );
      },
      pre(node) {
        if (this.options.lang === 'ansi') node.properties['data-ansi'] = '';
        const title = (this.options.meta as { title?: string })?.title;
        if (title) node.properties['data-title'] = title;
      }
    }
  ]
};

/**
 * Highlights the code blocks at build time.
 */
const rehypeHighlight = () => async (tree: Root) => {
  const transform = rehypeShikiFromHighlighter(await highlighter, shikiOptions);
  await transform(tree, undefined as never, () => {});
};

/**
 * Compiles the documents under `docs/` (both `*.md` and `*.mdx`) as MDX.
 */
const docsMdx = (): Plugin => ({
  enforce: 'pre',
  // The plugin is typed for Rollup
  ...(mdx({
    format: 'mdx',
    mdExtensions: [],
    mdxExtensions: ['.md', '.mdx'],
    remarkPlugins: [
      remarkFrontmatter,
      remarkGfm,
      remarkDeflist,
      [remarkGithub, { repository: 'utrad-ical/circus' }],
      remarkDocImages
    ],
    rehypePlugins: [rehypeSlug, rehypeHighlight, rehypeTocExport]
  }) as Plugin)
});

export default docsMdx;
