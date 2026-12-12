import { getCollection } from 'astro:content';

export async function getPosts() {
  const published = (await getCollection('writing')).map((entry) => ({ entry, draft: false }));
  const drafts = import.meta.env.DEV
    ? (await getCollection('drafts')).map((entry) => ({ entry, draft: true }))
    : [];
  return [...published, ...drafts].sort(
    (a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf(),
  );
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
