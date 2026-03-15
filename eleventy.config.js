module.exports = function(eleventyConfig) {
  // Passthrough copy
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("**/*.jpg");
  eleventyConfig.addPassthroughCopy("**/*.jpeg");
  eleventyConfig.addPassthroughCopy("**/*.png");
  eleventyConfig.addPassthroughCopy("**/*.gif");
  eleventyConfig.addPassthroughCopy("**/*.webp");
  eleventyConfig.addPassthroughCopy("**/*.pdf");

  // Global data defaults
  eleventyConfig.addGlobalData("layout", "layouts/post.njk");

  // Collections
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("20*/**/*.md")
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("properties", function(collectionApi) {
    return collectionApi.getFilteredByGlob("properties/*.md");
  });

  // Filters
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString('en-CA', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  });

  eleventyConfig.addFilter("isoDate", (dateObj) => {
    return new Date(dateObj).toISOString().split('T')[0];
  });

  eleventyConfig.addFilter("limit", (arr, limit) => arr.slice(0, limit));

  eleventyConfig.addFilter("excerpt", (content) => {
    const text = (content || "").replace(/<[^>]+>/g, "");
    return text.length > 200 ? text.substring(0, 200) + "\u2026" : text;
  });

  return {
    dir: { input: ".", includes: "_includes", data: "_data", output: "_site" }
  };
};
