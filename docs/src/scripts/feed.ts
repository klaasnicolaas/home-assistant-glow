import { getCollection } from 'astro:content';

/** What the RSS and Atom feeds share. */
export const feed = {
  title: 'Home Assistant Glow blog',
  description: 'Releases and news from the Home Assistant Glow project.',
  posts: async () => (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date),
};
