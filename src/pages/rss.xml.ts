import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/posts';
import { site, link } from '../data/site';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.draft);
  return rss({
    title: `${site.name}: writing`,
    description: 'Notes on systems, LLM inference and things built from scratch.',
    site: new URL(link('/'), context.site).href,
    items: posts.map(({ entry }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: link(`/writing/${entry.id}/`),
    })),
  });
}
