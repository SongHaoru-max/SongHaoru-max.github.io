# Adding content to Blog and Life

Both pages stay empty until you add content. The layouts become available automatically with the first entry.

## Blog

Create a Markdown file named `_posts/YYYY-MM-DD-short-title.md`. Use the publication date in Shanghai time. Start the file with this front matter and write your post below the closing line.

```markdown
---
title: "Post title"
---
```

The list shows the first paragraph. To use a different summary, add a quoted `description` field below `title`. The filename determines the post URL, so keep it stable when editing. Use the site path for inline images, such as `![Image description](/images/blog/filename.jpg)`.

## Life

1. Upload a photo to `images/life/`. Use a web-sized copy with a simple filename. Remove location metadata if you want to keep it private.
2. For the first photo, replace `[]` in `_data/life.yml` with the block below. For later photos, append one block per photo.
3. Fill in the actual date, filename, caption and image description.

```yaml
- date: "YYYY-MM-DD"
  image: /images/life/filename.jpg
  caption: "Short caption"
  alt: "A description of the photograph"
```

The gallery and timeline show the newest photos first. Only the month and year appear on the page. The full date, file history and original uploaded files are public in the repository. The gallery crops thumbnails to 4∶3. Open a photo to see its original proportions.
