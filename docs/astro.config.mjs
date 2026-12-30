// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

const repo = 'https://github.com/klaasnicolaas/home-assistant-glow';

export default defineConfig({
  outDir: './build', // where the release workflow and Vercel look for the site
  build: { assets: 'assets' },
  // Addresses of the earlier Docusaurus site
  redirects: {
    '/docs/faq': '/faq/',
    '/docs/resources/cases': '/docs/hardware/cases/',
    '/docs/resources/gpio': '/docs/hardware/wiring/#pins-for-your-board',
    '/docs/resources/schematics': '/docs/hardware/wiring/',
    '/blog/archive': '/blog/',
    '/blog/authors': '/blog/',
    '/blog/tags': '/blog/',
    '/blog/tags/glow': '/blog/',
    '/blog/tags/new': '/blog/',
    '/blog/tags/release': '/blog/',
    '/blog/tags/update': '/blog/',
    '/search': '/docs/introduction/',
    '/docs/advanced/firmware_changes': '/docs/advanced/firmware-changes/',
    '/docs/advanced/firmware_updates': '/docs/advanced/firmware-updates/',
    '/docs/advanced/s0_port': '/docs/advanced/s0-port/',
    '/docs/configuration/energy_dashboard': '/docs/configuration/energy-dashboard/',
    '/docs/configuration/internal_filter': '/docs/configuration/internal-filter/',
    '/docs/configuration/pulse_diagnostics': '/docs/configuration/pulse-diagnostics/',
    '/docs/configuration/pulse_rate': '/docs/configuration/pulse-rate/',
    '/docs/faq/abrupt_consumption_with_solar': '/faq/abrupt-consumption-with-solar/',
    '/docs/faq/daily_energy_reset': '/faq/daily-energy-reset/',
    '/docs/faq/encryption_key_required': '/faq/encryption-key-required/',
    '/docs/faq/failed_download_manifest': '/faq/failed-download-manifest/',
    '/docs/faq/ghost_pulses': '/faq/ghost-pulses/',
    '/docs/faq/how_to_set_ota_password': '/faq/how-to-set-ota-password/',
    '/docs/faq/out_of_memory': '/faq/out-of-memory/',
    '/docs/faq/reduce_sensor_data': '/faq/reduce-sensor-data/',
    '/docs/faq/spinning_connecting': '/faq/spinning-connecting/',
    '/docs/faq/wrong_soldered_diode': '/faq/wrong-soldered-diode/',
  },
  site: 'https://glow-energy.io',
  vite: { plugins: [tailwindcss()] },
  integrations: [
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
