---
title: Post template
subtitle: Copy this file to start a post. It's a draft, so it only shows when you run the site locally.
date: 2026-12-14
tags: [writing, template]
draft: true
# Optional:
# updated: 2026-12-20         # date of a meaningful edit
# cover: /images/blog/my-post-devto.png   (1000x420, the Dev.to banner; shown as the blog-list thumbnail)
# coverAlt: What the cover image shows
# shareImage: /images/blog/my-post.png   (1200x630, used only for link previews)
# description: One line for search results and link previews. Defaults to the subtitle.
# devto: https://dev.to/your-name/your-post   # adds a "Discuss on DEV" button
# slug: custom-url            # defaults to the file name
---

The file name becomes the address: `my-first-post.md` lives at `/blog/my-first-post`. Delete `draft: true` when it's ready to publish.

## Headings

Use `##` for sections and `###` for subsections. The post title is already the page's main heading, so don't add a `#` heading of your own.

### Text

Write in plain paragraphs. **Bold** and *italic* work, and so does `inline code`. [Links to other sites](https://dev.to) open in a new tab, and [links to your own pages](/work/edgeforge) stay on the site.

> Blockquotes are good for a pull quote or a lesson you want to stand out.

## Lists

- Bullet points
- Like this

1. Numbered steps
2. Like this

## Code

```python
def implied_probability(american_odds: int) -> float:
    if american_odds > 0:
        return 100 / (american_odds + 100)
    return -american_odds / (-american_odds + 100)
```

## Images

Put images in `public/images/blog/` and reference them like this:

![Alt text describes the image for screen readers](/images/edgeforge/board.webp)

## Tables

| Market | Picks | Avg CLV |
| --- | --- | --- |
| NHL moneyline | 112 | Sample |
| NBA moneyline | 64 | Sample |

---

A line of three dashes draws a divider.
