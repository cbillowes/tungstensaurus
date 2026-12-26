// @ts-check
// Adds campaign tags to every external link in the docs at build time.
import path from 'node:path';
import { withCampaign } from '../src/lib/campaign.js';

export default function rehypeCampaigns({ docsDir }) {
  return (tree, file) => {
    const page = path
      .relative(docsDir, file.path)
      .replace(/\.mdx?$/, '')
      .split(path.sep);
    const campaign = page[0];
    const content = page.slice(1).join('-');

    const visit = (node) => {
      if (node.tagName === 'a' && typeof node.properties?.href === 'string') {
        node.properties.href = withCampaign(node.properties.href, campaign, content);
      }
      // <a href="..."> written as JSX in an .md or .mdx file
      if (node.type?.startsWith('mdxJsx') && node.name === 'a') {
        const href = node.attributes.find((a) => a.name === 'href');
        if (typeof href?.value === 'string') {
          href.value = withCampaign(href.value, campaign, content);
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
