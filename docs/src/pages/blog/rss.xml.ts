import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { feed } from '~/scripts/feed';

export const GET: APIRoute = async ({ site }) => rss({
  title: feed.title, description: feed.description, site: site!, trailingSlash: false,
  items: (await feed.posts()).map((p) => ({ title: p.data.title, pubDate: p.data.date, link: `/blog/${p.id}` })),
});
