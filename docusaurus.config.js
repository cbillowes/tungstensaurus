// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import path from 'node:path';
import { themes as prismThemes } from 'prism-react-renderer';
import rehypeCampaigns from './plugins/rehypeCampaigns.js';
import { withCampaign } from './src/lib/campaign.js';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Curious Programmer - Tungstensaurus',
  tagline:
    'A quest to fill the gap to becoming a full-stack senior software engineer.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://up.curiousprogrammer.dev',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  // Netlify redirects to URLs that end in a slash. Canonical URLs have to match,
  // or crawlers such as Algolia's skip every page but the homepage.
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'cbillowes', // Usually your GitHub org/user name.
  projectName: 'tungstensaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Opt in to Docusaurus v4 behaviour and the Rust-based build tooling.
  future: {
    v4: true,
    faster: true,
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: ['./plugins/elements.js'],
  clientModules: [
    './src/lib/trackDiscovery.js',
    // Has to come before analytics.
    './src/lib/commentSession.js',
    './src/lib/analytics.js',
  ],
  customFields: {
    // Only used on the production hostname and with consent, see src/lib/analytics.js
    analyticsId: 'G-Z376J20RNJ',
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          rehypePlugins: [
            [rehypeCampaigns, { docsDir: path.resolve('docs') }],
          ],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/senior-developer.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      algolia: {
        appId: '9C6KP9D9BA',
        // Search-only key, safe to publish. Never put the admin key here.
        apiKey: '0af424c16b41365f5fd6d7c99d14f7ce',
        indexName: 'up',
        // Filters results by language and docs version. This site has one of
        // each, and records without those tags would never show up.
        contextualSearch: false,
      },
      navbar: {
        title: 'Tungstensaurus',
        logo: {
          alt: 'Tungsten',
          src: 'img/logo.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'questSidebar',
            position: 'left',
            label: 'Quest',
          },
          {
            type: 'docSidebar',
            sidebarId: 'skillsSidebar',
            position: 'left',
            label: 'Skills',
          },
          {
            type: 'docSidebar',
            sidebarId: 'seniorSidebar',
            position: 'left',
            label: 'Senior',
          },
          {
            type: 'docSidebar',
            sidebarId: 'resourcesSidebar',
            position: 'left',
            label: 'Resources',
          },
          {
            href: withCampaign('https://curiousprogrammer.dev', 'navbar'),
            label: 'Blog',
            position: 'right',
          },
          {
            href: withCampaign('https://github.com/cbillowes/tungstensaurus', 'navbar'),
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Curious Programmer',
            items: [
              {
                label: 'Blog',
                href: withCampaign('https://curiousprogrammer.dev', 'footer'),
              },
              {
                label: 'GitHub',
                href: withCampaign('https://github.com/cbillowes', 'footer'),
              },
            ],
          },
          {
            title: 'Tungstensaurus',
            items: [
              {
                label: 'Quest',
                to: '/docs/quest/introduction',
              },
              {
                label: 'Skills',
                to: '/docs/category/system-design',
              },
              {
                label: 'Senior',
                to: '/docs/senior/introduction',
              },
              {
                label: 'Resources',
                to: '/docs/resources/introduction',
              },
              {
                label: 'Privacy policy',
                to: '/privacy',
              },
              {
                label: 'Cookie choices',
                to: '/privacy#cookie-choices',
              },
            ],
          },
          {
            title: 'Must GOTO',
            items: [
              {
                label: 'ByteByteGo',
                href: withCampaign('https://bytebytego.com/', 'footer'),
              },
              {
                label: 'roadmap.sh',
                href: withCampaign('https://roadmap.sh', 'footer'),
              },
            ],
          },
        ],
        copyright: `<p class="footer__disclaimer">This website is subjective and reflects the author's personal views and experiences.</p>Copyright © ${new Date().getFullYear()} <a href="${withCampaign('https://curiousprogrammer.dev', 'footer')}">Curious Programmer</a> - Tungstensaurus. Built with ❤ by Clarice Bouwer using Docusaurus.`,
      },
      prism: {
        theme: prismThemes.oneLight,
        darkTheme: prismThemes.oneDark,
        additionalLanguages: ['clojure', 'csharp', 'java', 'php', 'ruby', 'sql', 'bash', 'prolog', 'hcl'],
      },
    }),
};

export default config;
