import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'RollingTail',
  tagline: 'Tailscale Community Releases',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://rollingtail.szabee.me',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'rollingtail', // Usually your GitHub org/user name.
  projectName: 'rollingtail', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/rollingtail/website/tree/main/docs/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'RollingTail',
      logo: {
        alt: 'RollingTail Logo',
        src: 'img/rollintail/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'sidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          type: 'html',
          position: 'right',
          value:
            '<a class="navbar__link navbar__link--github" href="https://github.com/SzaBee13/double-doors-server" target="_blank" rel="noreferrer" aria-label="RollingTail on GitHub">' +
            '<img class="rt-github-icon rt-github-icon--light" src="/img/github/GitHub_Invertocat_Black.svg" alt="" width="16" height="16" aria-hidden="true" />' +
            '<img class="rt-github-icon rt-github-icon--dark" src="/img/github/GitHub_Invertocat_White.svg" alt="" width="16" height="16" aria-hidden="true" />' +
            '<span>GitHub</span>' +
            '</a>',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Documentation',
              to: '/docs/',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Discord',
              href: 'https://s.szabee.me/discord',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/rollingtail',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'RollingTail on GitHub',
              href: 'https://github.com/rollingtail',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} RollingTail contributors. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
