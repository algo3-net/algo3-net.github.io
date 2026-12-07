export default function (eleventyConfig) {
  // Page bodies are Elementor-exported HTML kept inside Markdown files.
  // Disable indented code blocks so indented HTML is never turned into <pre><code>.
  eleventyConfig.amendLibrary("md", (md) => md.disable("code"));

  // Static files copied to the output as-is.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/sitemap.xml");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/404.html");
  eleventyConfig.addPassthroughCopy("src/contact"); // redirect to /contact-us/
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site",
  },
  templateFormats: ["md", "njk"],
  markdownTemplateEngine: "njk",
};
