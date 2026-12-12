# Portfolio

Personal site and blog, built with [Astro](https://astro.build) and published at https://lekhit.github.io/portfolio/.

## Write a post

1. `npm run new -- "Post title"` creates a Markdown file in `drafts/`.
2. `npm run dev` previews it. Drafts are git-ignored and never published.
3. Move the file to `src/content/writing/`, commit and push to `main`. The site updates by itself.

## Change the site

Projects, experience, education and contact links are all in `src/data/site.ts`.
The longer text on the About page is in `src/pages/about.astro`.
