import { defineConfig } from "vite";
import fs from "fs";
import path from "path";
import injectHTML from "vite-plugin-html-inject";

const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', 'target', '.vscode','_page-components']);

function getHtmlEntries(dir, baseDir, entries = {}, depth = 0) {
  if (depth > 5 || !fs.existsSync(dir)) return entries;

  const files = fs.readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.resolve(dir, file.name);

    if (file.isDirectory()) {
      if (IGNORED_DIRS.has(file.name)) continue;

      if (fs.lstatSync(fullPath).isSymbolicLink()) continue;

      getHtmlEntries(fullPath, baseDir, entries, depth + 1);
    } else if (file.name === "index.html") {
      const relativePath = path.relative(baseDir, path.dirname(fullPath));
      const key = relativePath === "" ? "index" : relativePath.replace(/\\/g, "/");
      entries[key] = fullPath;
    }
  }
  return entries;
}

const pages = getHtmlEntries(path.resolve(__dirname, "src"), path.resolve(__dirname, "src"));
console.log("\x1b[36m%s\x1b[0m", "\n🚀 Vilo Project has " + Object.keys(pages).length + " pages:");
Object.entries(pages).forEach(([name, path]) => {
  console.log(`  \x1b[90m- /${name === 'index' ? '' : name}\x1b[0m`);
});
console.log("");

export default defineConfig({
  root: "src",
  publicDir: "../public",
  base: "/",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: getHtmlEntries(path.resolve(__dirname, "src"), path.resolve(__dirname, "src")),
    },
  },
  plugins: [
    injectHTML(),
    {
      // Writes dist/sitemap.xml from the discovered pages on every build.
      name: "vilo-sitemap",
      apply: "build",
      closeBundle() {
        const origin = "https://vilo.co";
        const skip = new Set(["blog/article"]); // old duplicate of the founder essay
        // Blog articles are uploaded ahead of their date; list only the ones already released.
        const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
        const registry = JSON.parse(fs.readFileSync(path.resolve(__dirname, "src/blog/registry.json"), "utf8"));
        for (const article of registry.articles) {
          const date = article.published_at || article.scheduled_for;
          if (!date || date > today) skip.add(`blog/${article.slug}`);
        }
        const urls = Object.keys(pages)
          .filter((key) => !skip.has(key))
          .map((key) => (key === "index" ? "/" : `/${key}/`))
          .sort();
        const xml =
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.map((url) => `  <url><loc>${origin}${url}</loc></url>`).join("\n") +
          "\n</urlset>\n";
        fs.writeFileSync(path.resolve(__dirname, "dist", "sitemap.xml"), xml);
      },
    },
    {
      name: "vite-directory-slash-redirect",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          try {
            const rawUrl = req.url.split("?")[0] || "/";

            if (rawUrl === "/" || rawUrl.endsWith("/") || path.extname(rawUrl)) {
              return next();
            }

            const candidate = path.resolve(
              __dirname,
              "src",
              rawUrl.replace(/^\//, ""),
              "index.html"
            );

            if (fs.existsSync(candidate)) {
              res.statusCode = 301;
              res.setHeader("Location", rawUrl + "/");
              return res.end();
            }
          } catch (e) {
            // ignore and continue
          }
          next();
        });
      },
    },
  ],
});