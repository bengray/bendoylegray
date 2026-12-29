bendoylegray.com
================

Built with Eleventy (11ty). The source is in src/; Eleventy builds it
into _site/, and Netlify publishes _site/ on every push to main
(see netlify.toml).

WORKING ON IT LOCALLY
---------------------
  npm install          once, and after package.json changes
  npm start            dev server at localhost:8080, reloads on save
  npm run build        a one-off build into _site/

Clean URLs (/work, /proofs) only work on Netlify; locally use
/work.html. Blog posts (/blog/...) work either way.

LAYOUT
------
  src/                          the source of the website
    index.njk                   the front page             -> /
    work.njk                    Work with me: sessions,    -> /work
                                prices, booking
    thanks.njk                  after the inquiry form     -> /thanks
    blog/index.njk              the blog index             -> /blog/
    blog/posts/*.md             the posts                  -> /blog/<slug>/
    blog/feed.njk               Atom feed                  -> /blog/feed.xml
    sitemap.njk                 sitemap.xml, posts added on their own

    _data/photos.json           the front page photos: the exhibit
                                strip, in order
    _data/site.json             name, URL, email, Instagram, Substack
    _data/walkup.json           the next walk-up date
    _includes/layouts/base.njk  <head>, top bar, footer: every built page
    _includes/layouts/post.njk  a blog post
    _includes/partials/         the top bar, the footer (shot.njk is
                                retired)
    assets/css/site.css         front page, Work with me, blog: colours,
                                type, the strip, rows, everything
    assets/css/blog.css         blog index and posts only
    assets/css/styles.css       older pages only
    assets/css/proofs.css,
      home.css, js/proofs.js    retired
    assets/js/main.js           footer year (and the old wordmark)
    assets/js/exhibit.js        front page: filters, Exhibit/Index
                                switch, the strip's arrows
    assets/js/work.js           Work with me: walk-up box, form choice
    assets/js/vendor/           third-party (fslightbox)
    photos/                     the photographs
    prints/                     portfolio screenshots for the-work
    robots.txt, favicon.svg, apple-touch-icon.png, og-image.png

  tools/og-card-template.html   source for og-image.png (not published)
  eleventy.config.js            what's built, what's copied, filters
  netlify.toml                  build command, publish _site/, redirects

CHANGING THINGS
---------------
Colours, fonts, spacing,      -> :root at the top of src/assets/css/site.css
strip height
Copy, prices                  -> src/work.njk or src/index.njk directly
Links in the bar and footer   -> src/_includes/partials/
Email, Instagram, Substack    -> src/_data/site.json

THE NEXT WALK-UP
----------------
src/_data/walkup.json fills the "Next walk-up" box on Work with me:
  "date"   2027-03-14 style, or "" when nothing is set
  "time"   as you want it to read (optional)
  "place"  as you want it to read (optional)
  "link"   a map or event page (optional)
With no date, or once the date has passed, the box says the next one
isn't set yet.

THE INQUIRY FORM
----------------
The form on Work with me is handled by Netlify. Once, in the Netlify
dashboard: Forms > Enable form detection, then deploy again. To get
each message by email: Forms > Submission notifications. People land
on src/thanks.njk after sending. The form can't send from localhost.

FRONT PAGE PHOTOS
-----------------
All in src/_data/photos.json, under "exhibit". Drop the file in
src/photos/ first. The order in the list is the order in the strip
(and in the Index view), so put the strongest frame first.

Each photo:
  "file"      the file name in src/photos/
  "width"     its size in pixels; the strip uses these to size the
  "height"      frame before the photo loads. To find them on a Mac:
                sips -g pixelWidth -g pixelHeight src/photos/x.jpg
  "category"  one of the keys in "categories": dog, cat, street
  "title"     the caption
  "alt"       what's in the photo, for screen readers

"categories" makes the filter buttons above the strip. Add one (say
"horse": { "label": "Horses", "one": "Horse" }) and a button appears.
A category with no photos still gets a button, so only add it once
there's something in it.

The strip shows photos 560px tall on a desktop, so anything under
about 1200px on its long side will look soft on a sharp screen.

WRITING A POST
--------------
New file in src/blog/posts/, named date-then-slug:
  2026-11-20-the-pond-at-herrick-lake.md  ->  /blog/the-pond-at-herrick-lake/
At the top:
  ---
  title: The pond at Herrick Lake
  description: One line for the index, the post header and the feed.
  ---
then write in Markdown. Add  draft: true  to see it on the dev
server without publishing it. Photos go in src/photos/ like
everything else: ![What's in it](/photos/file.jpg) runs full width.
The example draft in src/blog/posts/ shows captions and the rest.

Markdown in posts runs through Nunjucks first, so a literal {{ or {%
in a post needs wrapping in {% raw %} ... {% endraw %}.

PORTFOLIO SCREENSHOTS
---------------------
src/prints/ (1600x1000 JPG):
  code-less-traveled.jpg, crow-and-moon.jpg, joel-baker.jpg,
  ben-atlarge.jpg
A missing file hides its slot.

Code Less Traveled archive: no prices, no contact, noindex. Link to
it WITH the trailing slash.

SEO NOTES
---------
og-image.png is a STOPGAP rendered in a substitute font. Open
tools/og-card-template.html, screenshot the card at exactly 1200x630
with the real typefaces, and save it over src/og-image.png.

Update the lastmod dates in src/sitemap.njk when pages change
(posts take care of themselves).

STILL TO DO
-----------
- benjamin-gray-resume.html still says hello@bendoylegray.com;
  everywhere else uses ben@.
