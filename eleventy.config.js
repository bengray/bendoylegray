// Eleventy builds src/ into _site/, which Netlify publishes.
//
// What gets *built*: .njk and .md files (the front page, Work with me,
// the blog). Everything else in src/ is copied across untouched,
// including the older plain-HTML pages (the-work,
// design-engineering, résumé, Code Less Traveled).

import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // ---------- copied as-is ----------
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/photos");
  eleventyConfig.addPassthroughCopy("src/prints");
  eleventyConfig.addPassthroughCopy("src/code-less-traveled");
  eleventyConfig.addPassthroughCopy("src/*.{html,txt,svg,png}");

  // ---------- drafts ----------
  // `draft: true` in a post's front matter shows it on the local dev
  // server (npm start) and leaves it out of the real build.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // ---------- collections ----------
  // Newest first.
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/posts/*.md").sort((a, b) => b.date - a.date)
  );

  // ---------- filters ----------
  // "Nov 14, 2026". Dates are treated as UTC so a post dated in front
  // matter never slips a day.
  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    })
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString());
  eleventyConfig.addFilter("shortDate", (date) =>
    new Date(date).toISOString().slice(0, 10)
  );

  // "Saturday, March 14", for the next walk-up in _data/walkup.json.
  // Stops the build if the date isn't written as YYYY-MM-DD.
  eleventyConfig.addFilter("walkupDate", (date) => {
    const day = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(day.getTime())) {
      throw new Error(`walkup.json: "${date}" should look like 2027-03-14`);
    }
    return day.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  });

  // Looks a photo up in photos.json by file name. Stops the build if a
  // layout names a photo that isn't in the list.
  eleventyConfig.addFilter("photo", (file, list) => {
    const found = list.find((p) => p.file === file);
    if (!found) throw new Error(`photos.json: "${file}" isn't under "exhibit"`);
    return found;
  });
  // How wide a row of photos is for its height (its shapes added up).
  eleventyConfig.addFilter("rowShape", (row, list) =>
    row.reduce((sum, file) => {
      const p = list.find((q) => q.file === file);
      return sum + (p ? p.width / p.height : 0);
    }, 0)
  );

  // ---------- photo sizes ----------
  // Every <img> on a built page gets smaller copies, so a phone doesn't
  // download the full-size file. The originals still open on click.
  // Leave width and height off the <img>: the plugin adds them, and a
  // width of your own would limit it to that one size.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 640, 820, 1000, 1200, 1600, 2400],
    htmlOptions: { imgAttributes: { decoding: "async" } },
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
  };
}
