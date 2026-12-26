---
name: Publish Blog Post
description: Convert a finalized markdown draft from notes into a properly formatted article on the personal website, verify the build, and commit and push to the master branch.
---

# Publish Blog Post

Turn a finalized markdown draft (usually from Obsidian notes) into a published
article on this Astro personal website and push it to `master`.

**Golden rule:** The draft's content is final. Do **not** rewrite, rephrase,
censor, correct typos, or polish the author's voice. Only fix **formatting and
structure** (frontmatter, spacing, headings, tables, lists, links, file
location) and add the minimal site plumbing needed to display it.

---

## 1. Project layout

- Repo: Astro static site at the working directory.
- Articles live at `src/content/articles/<category>/<slug>.md`.
  - `<category>` must match the frontmatter `category`.
  - `<slug>` is a lowercase kebab-case version of the title.
- Existing categories: `engineering`, `product`, `personalGrowth`, `curiosity`,
  `learn-in-public`.
- Article schema (`src/content.config.js`):
  - `title` (string)
  - `category` (string) — must match directory name
  - `date` (string, optional) — `YYYY-MM-DD`
  - `summary` (string, optional) — card + meta description
  - `subtitle` (string, optional) — fallback if no summary
  - `featured` (boolean, optional)
  - `tags` (string[], optional)
- If the user says no date, omit `date` (or use the date they specify, e.g.
  "August" → pick a day in August of the current year). Do not invent a precise
  date the user did not ask for unless one is needed; if you pick one, use the
  current year.
- Related pages:
  - List/filter page: `src/pages/articles.astro`
  - Article template: `src/pages/articles/[...slug].astro`

## 2. Normalize the draft (formatting only, never content)

Read the source markdown completely, then normalize:

1. **Frontmatter** — add/ensure YAML frontmatter between `---` markers. Quote
   strings containing `:` or special characters. Derive a concise `summary`
   from the draft (or reuse the author's subtitle if provided); ask if the
   user wants a specific summary/title/category only when ambiguous.
2. **Paragraphs** — every paragraph must be separated by a blank line. Merge
   accidental hard-wrapped lines into one paragraph line; never merge two
   distinct paragraphs.
3. **Headings** — blank line before and after every heading; normalize levels
   (`##`, `###`) but do not change heading text.
4. **Lists** — blank line before/after; numbered lists `1.` `2.` with blank
   lines between multi-paragraph items; strip Obsidian's indented blank lines
   (whitespace-only lines with 4 spaces) after list items.
5. **Tables** — must be valid GFM pipe tables: header row, separator row
   (`| --- |`), one row per line, blank line before and after. Keep the table
   content identical. Links inside table cells work in Astro markdown — keep
   markdown links; only convert to HTML if a specific rendering problem is
   observed (and then verify links render).
6. **Links** — preserve URLs and link text exactly. Keep `https://` intact.
7. **Code/emphasis** — preserve inline code, bold, italics as written.
8. **Trailing whitespace / multiple blank lines** — tidy without altering text.
9. Write to `src/content/articles/<category>/<slug>.md`.

## 3. Add a new category (only if category is new)

When the draft uses a category that does not exist yet:

1. Create directory `src/content/articles/<category>/`.
2. Update `src/pages/articles.astro`:
   - Add the category to `localArticlesByCategory`.
   - Add it to `initialCounts`.
   - Add a filter `<button class="article-filter ..." data-category="<category>">`
     with a proper display label.
   - Add a category color in **both** the SSR card markup and the JS
     `createArticleCard` template.
   - Make the displayed label human-friendly (map `learn-in-public` →
     `Learn in Public`, `personalGrowth` → `Personal Growth`, else capitalize).
3. Update `src/pages/articles/[...slug].astro`:
   - Add the badge color for the category in the header badge and related
     articles cards.
   - Use the human-friendly display label there too.
4. Keep the raw category value in `data-category` and in article frontmatter.

## 4. Styling rule (important — learned the hard way)

Article markdown is rendered via `<Content />`. Astro **scoped** `<style>`
selectors do **not** apply to markdown-rendered elements (they lack the
`data-astro-cid-*` attribute), which causes missing paragraph spacing and
unstyled tables.

- Article prose styles live in `<style is:global>` in
  `src/pages/articles/[...slug].astro`, scoped under the `.article-prose`
  wrapper class on the content container.
- Always use `.article-prose ...` global selectors for article content styles.
  Do **not** switch the wrapper back to `.prose` (weekly-notes has global
  `.prose` overrides that would conflict) and do **not** use a scoped `<style>`.

If a newly rendered article looks unstyled (no paragraph gaps, tables without
borders), fix the **CSS scoping**, not the article content.

## 5. Verify

1. Run `npm run build` and confirm the new route
   `/articles/<category>/<slug>/index.html` is generated without errors.
2. Inspect `dist/articles/<category>/<slug>/index.html` to confirm:
   - paragraphs are separate `<p>` elements,
   - tables render as `<table>` with `<a href="...">` links,
   - the content wrapper has `class="article-prose ..."`.
3. Confirm the compiled CSS contains `.article-prose` rules (e.g. grep
   `dist/_astro/*.css` for `.article-prose p`).
4. Only use a browser/`npm run preview` if the user reports a visual issue.

## 6. Commit and push

- The tracked branch is `master` (not `main`). Push with:
  `git add -A && git commit -m "<descriptive message>" && git push origin master`
- Never push to or create `main`.
- Do not force-push. Report the commit hash when done.

## 7. What not to touch

- Do not edit article wording, punctuation, or tone.
- Do not change unrelated articles, pages, or configs.
- Only modify the site plumbing required for this specific post/category.
