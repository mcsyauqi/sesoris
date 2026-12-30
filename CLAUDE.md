# Sesoris Repository Guide

## Production

- Canonical website: `https://www.sesoris.com`
- Secondary observer: `https://sesoris.vercel.app`
- Production branch: `claude/sesoris-ecommerce-build-yZdJu`
- Daily content workflow: `.github/workflows/generate-blog.yml`
- Daily generator cron: `0 1 * * *` (01:00 UTC, 08:00 WIB nominal)

## Design

- Redesign "Fuller Store" went live 2026-12-23. Rules and tokens: `DESIGN.md`, strategy: `PRODUCT.md`.
- A redesign does not change content: words, headings, URLs, links and schema stay the same unless the task is a content task.
- Roll back the design: on the production branch run `git revert -m 1 --no-edit -X theirs b322d0c`, then push. Last version before it: tag `sebelum-redesign-2026-12-23`.

## Safe release procedure

1. Fetch `origin` and fast-forward the production branch. Do not force-push.
2. Keep the commit scoped. Preserve unrelated untracked files.
3. For scheduled content, run `node scripts/check-scheduled-publishing.mjs` before pushing.
4. Do not run a full local Next.js build in constrained MinTiv cron sessions. Use JSON parsing, static checks, `git diff --check`, and the publishing guard.
5. Push the production branch normally. The canonical domain may update later than the Vercel observer.
6. Verify the canonical domain with a cache-busting query. Require HTTP 200, the expected revision marker or content, the correct final URL, and valid rendered output before reporting completion.
7. Treat `https://www.sesoris.com` as production truth. A successful GitHub push or a ready Vercel observer alone is not completion proof.

## Products inside articles (hard rule, Syauqi 2026-12-25)

- Every article in `content/blog` carries `productPicks`: `{ "section": n, "products": [2-4 slugs], "why": "one sentence" }`, or `{ "skip": "reason" }` when nothing in the catalog honestly fits. `section` = the nth H2; the cards render at the end of that section, in the body.
- Judge the fit by use, not by shared words. In stock only. Store slugs only: name, photo and price come from `src/data/products.ts` on render. Never paste product cards, prices or a "Related Products" text section into `content`.
- Gate: `npx tsx scripts/check-article-products.ts` (`--list` prints article, products and reason). It also runs inside `check-scheduled-publishing.mjs`. Rules live in `src/lib/article-products.ts`; the generators choose through `scripts/product-picks.ts`.
- When a product goes out of stock its card disappears by itself and the gate prints a warning: pick a replacement.

## Table of contents (hard rule, Syauqi 2026-12-25)

- Every article type uses `src/components/blog/ArticleToc.tsx`: sticky left column from 1100px, panel in the text on phones, and the section being read is marked with `aria-current="true"`. A new article template must use it too (`has-toc` on `<article>`; ready-made HTML goes through `withHeadingIds`).

## Article graphics and covers (hard rule, 2026-12-31)

- A body graphic is one scene or object that explains the point: labels sit on the objects, the title states the conclusion. Rows of icons, bullet columns, checklists, caption grids and tables inside an image are refused. Tables belong in the article as a real table.
- Make them only with `scripts/grafis`: script per article in `scripts/grafis/naskah/<slug>.mjs` (objects in `benda.mjs`), preview with `node scripts/grafis/render.mjs <script> --pratinjau <dir>`, LOOK at every PNG, then `--ke public/images/blog --manifes data/graphics-manifest.json`. Changing a live graphic: raise `v` for a new file name.
- `bentuk.mjs` refuses list layouts while rendering. `scripts/check-article-graphics.mjs` runs in prebuild and in `check-scheduled-publishing.mjs`: every body image of an article dated 2026-12-29 or later must be in the manifest or carry a `Photo:` credit. Do not add to `data/graphics-debt.json`; redraw its entries, delete the line and lower `DEBT_MAX`.
- Covers are photos (68 of 72 on blog pages 1-3 on 2026-12-31). Green title cards are refused. Statistics pages belong to another routine.

## Daily cap (hard rule, Syauqi 2026-10-19)

- Maximum 3 articles per publish date (`date` field, non-retired). Normal day = 1-3 from the cron; never stack hand-written or Trello articles on a date that already has 3.
- Before adding an article by hand: `node scripts/next-publish-date.mjs --min-offset 1 --horizon 7` gives the first date with room.
- Guards: `next-publish-date.mjs` (hard cap, searches past the horizon instead of overfilling the edge day), `generate-blog-post.ts` (`capPublishDate`), `check-scheduled-publishing.mjs` (fails on any date from today with > 3; dry-run `CAP_DRY_RUN_ADD=YYYY-MM-DD`), `.github/workflows/schedule-cap.yml` (push to content/blog).
- Never change the date of a live article.

## Daily article verification

For articles dated today and yesterday, check the rendered article body for at least 1,500 words, contextual images with non-empty alt text, BlogPosting or Article schema, FAQPage schema, valid links, and no editorial placeholders.

Diminta oleh Syauqi (via MinTiv).
