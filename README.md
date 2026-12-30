# malikanr.com

Personal research and engineering portfolio of Malika Nisal Ratnayake. A static [Jekyll](https://jekyllrb.com/) site built by GitHub Pages (no framework, no build step to run locally unless you want to preview). Custom domain is set in `CNAME`.

## Where things live

| To change… | Edit |
|---|---|
| Name, tagline, email, sidebar links, photo credit | `_data/profile.yml` |
| Publications (all pages) | `_data/publications.yml`: one entry per paper, **newest year first** |
| Software and datasets | `_data/software.yml`, `_data/datasets.yml` |
| Grants, awards, talks, media, supervision, teaching, service | `_data/activities.yml` |
| A project (text, status, images, key figures) | `_projects/<name>.md` |
| Navigation, status labels | `_data/site.yml` |
| Site title, description, social-preview image | `_config.yml` |
| Home page text (intro, news, contact line) and the About page funding list | `_data/home.yml` |
| About page text | `about/index.html` |
| Home layout | `index.html` |
| Colours, fonts, spacing (light and dark) | `assets/css/site.css`, section 1 "Tokens" and section 7 |

Pages are generated from the data files, so a publication added once appears on the Publications page, on the Home page (if `featured: true`), and on any project page that lists its `id`.

**What the Home page shows automatically:** the first 6 projects (by `order`), the featured publications, the 5 newest talks (keep `talks:` in `_data/activities.yml` newest first, so a new talk goes at the top), the Student projects section from `_data/students.yml` (hidden if the file is empty), media links without a `tbc`, software and datasets flagged `home: true`, and the text in `_data/home.yml`.

### Add a publication
Append an entry to `_data/publications.yml` (copy an existing one). Set `status` to `published`, `accepted`, `preprint` or `under-review`. When an accepted paper is published, change `status` and add `doi`. Use `tbc:` for anything unconfirmed; it renders as a visible "To confirm" note, so delete it once resolved.

### Add a project
Copy any file in `_projects/`, change the front matter and write the body. `order` controls card order. The Home and Research cards use the `card_*` fields (`card_name`, `card_kind`, `card_summary`, `card_tags`, `card_links`, and either `card_image` or a drawn `card_art`: `trajectory`, `network` or `multicam`). `status` is one of `published`, `preprint`, `field-testing`, `ongoing`. Put optimised images in `images/projects/` (about 1600 px wide, JPEG) and give them real `image_alt` text. Project pages are currently switched off, so projects appear as cards only. To publish them at `/projects/<filename>/`, set both `project_pages` and `collections.projects.output` to `true` in `_config.yml`, after checking each page for `tbc` notes. Use `card_status` if the card needs a different status from the page.

### Placeholders
Search for `tbc` or "to confirm" to find everything that still needs your input. Items in square brackets on the Activities page are placeholders.

## Preview locally

Easiest (needs Ruby 3.x):

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

With Docker instead:

```bash
docker run --rm -p 4000:4000 -v "$PWD":/site -w /site ruby:3.3 \
  bash -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
```

Restart the server after editing `_config.yml`. The macOS system Ruby (2.6) is too old; use Docker or install Ruby via Homebrew/rbenv.

## Deploy

GitHub Pages builds on push. Merge to `main` (the branch Pages publishes) and the site updates in about a minute. Settings: repository → Pages → Source: *Deploy from a branch* → `main` / root. Do not commit `_site/`.

## Notes

- No JavaScript is required to read the site. `assets/js/publications.js` adds search and filters to the Publications page only.
- Old links such as `malikanr.com/#Publications` are redirected to the new pages by a small script in `_layouts/default.html`.
- `_archive/` holds the previous single-page draft for reference; it is excluded from the build.
- The previous template's CSS, JavaScript, Sass and webfonts, plus unused large images, were moved to `_archive/legacy-template/` and `_archive/legacy-images/` (both excluded from the build). They can be deleted once you're happy with the redesign.
- Fonts (IBM Plex Sans and Mono, SIL OFL) are self-hosted in `assets/fonts/`; there are no third-party requests. The site follows the visitor's light or dark setting.
- Preview with the real GitHub Pages version (Jekyll 3.10), which is what `Gemfile.lock` pins.
