// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

const repo = 'https://github.com/klaasnicolaas/home-assistant-glow';

export default defineConfig({
  build: { assets: 'assets' },
  site: 'https://glow-energy.io',
  vite: { plugins: [tailwindcss()] },
  integrations: [
    starlight({
      title: 'Home Assistant Glow',
      description: 'Build a small optical sensor that reads the pulse LED on your electricity meter.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/global.css', './src/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/develop/website/` },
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
        { label: 'Hardware', items: ['docs/hardware/parts', 'docs/hardware/wiring', 'docs/hardware/cases'] },
        {
          label: 'Configuration',
          items: [
            'docs/configuration/pulse-rate',
            'docs/configuration/internal-filter',
            'docs/configuration/pulse-diagnostics',
            'docs/configuration/rename',
            'docs/configuration/energy-dashboard',
          ],
        },
        {
          label: 'Advanced',
          items: ['docs/advanced/firmware-changes', 'docs/advanced/firmware-updates', 'docs/advanced/s0-port'],
        },
        { label: 'FAQ', collapsed: true, items: [{ autogenerate: { directory: 'faq' } }] },
      ],
    }),
  ],
});
