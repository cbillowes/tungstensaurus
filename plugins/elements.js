// @ts-check
// Turns every doc into an "element" for the periodic table on the homepage.
// Add or remove a doc and the table updates itself on the next build.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const TUNGSTEN = 74;
const STUB_WORDS = 20;
const WORDS_PER_MINUTE = 220;

/** First matching prefix wins. The order here is also the order in the table. */
const GROUPS = [
  { id: 'quest', label: 'Quest', prefixes: ['quest'] },
  { id: 'paradigms', label: 'Paradigms', prefixes: ['skills/paradigms'] },
  {
    id: 'principles',
    label: 'Principles',
    // The introduction covers both principles and patterns, so it opens the first of the two.
    only: 'skills/system-design/design-patterns',
    prefixes: ['skills/system-design/design-patterns/solid-principles'],
  },
  { id: 'patterns', label: 'Design patterns', prefixes: ['skills/system-design/design-patterns'] },
  { id: 'system', label: 'System design', prefixes: ['skills/system-design'] },
  { id: 'fundamentals', label: 'Algorithms & data', prefixes: ['skills/fundamentals'] },
  { id: 'concepts', label: 'Concepts', prefixes: ['skills'] },
  { id: 'resources', label: 'Resources', prefixes: ['resources'] },
  { id: 'architecture', label: 'Architecture & trade-offs', senior: true, prefixes: ['senior/architecture'] },
  { id: 'evolving', label: 'Evolving systems', senior: true, prefixes: ['senior/evolving-systems'] },
  { id: 'leadership', label: 'Technical leadership', senior: true, prefixes: ['senior/leadership'] },
  // Only the introduction, so it doesn't get a filter button.
  { id: 'senior', label: 'Senior', senior: true, prefixes: ['senior'] },
];
// Senior topics come last: they're the heavy elements, and adding more
// doesn't renumber anything else.
const TABLE_ORDER = [
  'quest', 'system', 'paradigms', 'principles', 'patterns', 'fundamentals', 'concepts', 'resources',
  'senior', 'architecture', 'evolving', 'leadership',
];

/** Folders that don't follow the alphabet. Matches the positions in the sidebar. */
const FOLDER_ORDER = [
  'creational-patterns', 'structural-patterns', 'behavioral-patterns',
  'data-structures', 'algorithms',
  'key-concepts', 'web', 'scalability', 'security', 'concepts', 'practices',
];
const folderOrder = (dir) => FOLDER_ORDER.indexOf(path.posix.basename(dir));

const groupOf = (dir) =>
  GROUPS.find((g) => dir === g.only || g.prefixes.some((p) => dir === p || dir.startsWith(`${p}/`))) ?? GROUPS.find((g) => g.id === 'concepts');

const sentence = (slug) => {
  const text = slug.replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** Many docs are just called "Introduction", so name those after their folder. */
function nameOf(doc) {
  if (doc.title !== 'Introduction') return doc.title.replace(/ Pattern$/, '');
  const folder = path.posix.basename(doc.sourceDirName);
  return folder === 'quest' ? 'Introduction' : `${sentence(folder)}: introduction`;
}

/** A unique one or two letter symbol, chemistry style. */
function symbolFor(name, taken) {
  const letters = name.replace(/^The /, '').replace(/[^a-z]/gi, '');
  const first = letters.charAt(0).toUpperCase();
  const rest = `${letters.slice(1)}abcdefghijklmnopqrstuvwxyz`.toLowerCase();
  const symbol = [...rest].map((c) => first + c).find((s) => !taken.has(s)) ?? first;
  taken.add(symbol);
  return symbol;
}

/** @returns {import('@docusaurus/types').Plugin} */
export default function elementsPlugin(context) {
  return {
    name: 'tungstensaurus-elements',
    async allContentLoaded({ allContent, actions }) {
      /** @type {any} */
      const content = allContent['docusaurus-plugin-content-docs']?.default;
      const docs = content?.loadedVersions[0]?.docs ?? [];

      const entries = await Promise.all(
        docs.map(async (doc) => {
          const file = doc.source.replace('@site', context.siteDir);
          const body = (await readFile(file, 'utf8')).replace(/^---[\s\S]*?\n---/, '');
          const words = body.split(/\s+/).filter(Boolean).length;
          return {
            name: nameOf(doc),
            path: doc.permalink,
            group: groupOf(doc.sourceDirName).id,
            minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
            stub: words < STUB_WORDS,
            // A picture gives the page a richer card on its category page.
            ...(doc.frontMatter.cover && {
              cover: doc.frontMatter.cover,
              description: doc.description,
            }),
            dir: doc.sourceDirName,
            position: doc.sidebarPosition ?? 999,
          };
        }),
      );

      entries.sort(
        (a, b) =>
          TABLE_ORDER.indexOf(a.group) - TABLE_ORDER.indexOf(b.group) ||
          folderOrder(a.dir) - folderOrder(b.dir) ||
          a.dir.localeCompare(b.dir) ||
          a.position - b.position ||
          a.name.localeCompare(b.name),
      );

      const taken = new Set(['W']);
      const elements = entries.map(({ dir, position, ...entry }, i) => ({
        ...entry,
        // Slot 74 belongs to tungsten itself.
        number: i + 1 < TUNGSTEN ? i + 1 : i + 2,
        symbol: symbolFor(entry.name, taken),
      }));

      actions.setGlobalData({
        elements,
        groups: TABLE_ORDER.map((id) => {
          const { label, senior = false } = GROUPS.find((g) => g.id === id);
          return { id, label, senior };
        }),
      });
    },
  };
}
