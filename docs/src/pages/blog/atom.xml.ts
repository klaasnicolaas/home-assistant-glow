import type { APIRoute } from 'astro';
import { feed } from '~/scripts/feed';

const text = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const GET: APIRoute = async ({ site }) => {
  const posts = await feed.posts();
  const url = (path: string) => new URL(path, site).href;
  const entries = posts.map((p) => {
    const link = url(`/blog/${p.id}`);
    return `<entry><title>${text(p.data.title)}</title><id>${link}</id><link href="${link}"/><updated>${p.data.date.toISOString()}</updated></entry>`;
  });
  return new Response(`<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>${feed.title}</title><id>${url('/blog')}</id><link href="${url('/blog')}"/><link rel="self" href="${url('/blog/atom.xml')}"/><author><name>Klaas Schoute</name></author><updated>${posts[0].data.date.toISOString()}</updated>${entries.join('')}</feed>`, { headers: { 'Content-Type': 'application/atom+xml' } });
};
