// npm run new -- "Post title"
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.error('Usage: npm run new -- "Post title"');
  process.exit(1);
}
const file = `drafts/${slug}.md`;
if (existsSync(file) || existsSync(`src/content/writing/${slug}.md`)) {
  console.error(`A post named ${slug} already exists.`);
  process.exit(1);
}
const d = new Date();
const date = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
mkdirSync('drafts', { recursive: true });
writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndescription: "One sentence that says what the reader will learn."\ndate: ${date}\ntags: []\n---\n\nStart here.\n`);
console.log(`Created ${file}`);
