// @ts-check
import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import legacy from './src/data/legacy.json' with { type: 'json' };
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

const repo = 'https://github.com/klaasnicolaas/home-assistant-glow';

export default defineConfig({
  outDir: './build', // where the release workflow and Vercel look for the site
  build: { assets: 'assets' },
  // Addresses of the earlier Docusaurus site
  redirects: {
    '/docs/faq': '/faq/',
    '/search': '/docs/introduction/',
  },
  site: 'https://glow-energy.io',
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({
      filter: (url) => !Object.hasOwn(legacy, new URL(url).pathname.replace(/^\/docs\/|\/$/g, '')),
    }),
    starlight({
      title: 'Home Assistant Glow',
      description: 'Build a small optical sensor that reads the pulse LED on your electricity meter.',
      favicon: '/favicon.svg',
      head: [{ tag: 'meta', attrs: { property: 'og:image', content: 'https://glow-energy.io/img/share.jpg' } }],
      customCss: ['./src/styles/global.css', './src/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/develop/docs/` },
      lastUpdated: false,
      components: {
        Header: './src/components/starlight/Header.astro',
        MobileMenuFooter: './src/components/starlight/MobileMenuFooter.astro',
        Footer: './src/components/starlight/Footer.astro',
      },
      expressiveCode: {
        themes: ['github-dark-default', 'github-light-default'],
        styleOverrides: { borderRadius: '8px', borderColor: 'var(--line)', codeFontSize: '0.875rem', codeBackground: 'var(--surface)',
          textMarkers: { markBackground: 'var(--blue-soft)', markBorderColor: 'var(--blue)' },
          frames: {
            shadowColor: 'transparent',
            editorBackground: 'var(--surface)',
            terminalBackground: 'var(--surface)',
            editorTabBarBackground: 'var(--sunken)',
            editorTabBarBorderBottomColor: 'var(--line)',
            editorActiveTabBackground: 'var(--surface)',
            editorActiveTabForeground: 'var(--ink-2)',
            editorActiveTabBorderColor: 'transparent',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'transparent',
            terminalTitlebarBackground: 'var(--sunken)',
            terminalTitlebarBorderBottomColor: 'var(--line)',
          },
        },
      },
      sidebar: [
        { label: 'Start here', items: ['docs/introduction', 'docs/getting-started'] },
        { label: 'Hardware', items: ['docs/hardware/parts', 'docs/hardware/wiring', 'docs/hardware/cases', 'docs/advanced/s0-port'] },
        {
          label: 'Everyday use',
          items: [
            'docs/configuration/pulse-rate',
            'docs/configuration/energy-dashboard',
            'docs/configuration/rename',
            'docs/advanced/firmware-updates',
          ],
        },
        {
          label: 'Fine-tuning',
          items: ['docs/configuration/pulse-diagnostics', 'docs/configuration/internal-filter', 'docs/advanced/firmware-changes'],
        },
        { label: 'FAQ', collapsed: true, items: [{ autogenerate: { directory: 'faq' } }] },
      ],
    }),
    {
      name: 'legacy-sitemap',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
});
