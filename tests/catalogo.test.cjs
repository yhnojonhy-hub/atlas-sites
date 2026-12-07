const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const pagesBase = "https://yhnojonhy-hub.github.io/atlas-sites/";

for (const file of ["index.html", "sites/prova-farol/index.html"]) {
  test(`navegação estática, sem rede: ${file}`, () => {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    const links = Array.from(html.matchAll(/href="([^"]+)"/g), (m) => new URL(m[1], pagesBase + file));
    assert.ok(links.some((u) => u.href === "https://atlasmeme.opcore.com.br/"));
    for (const url of links) {
      if (url.hostname === "atlasmeme.opcore.com.br") continue;
      assert.ok(url.href.startsWith(pagesBase), `fora do catálogo: ${url.href}`);
      const local = path.join(root, url.href.slice(pagesBase.length), url.pathname.endsWith("/") ? "index.html" : "");
      assert.ok(fs.statSync(local).isFile(), `link quebrado: ${url.href}`);
    }
    assert.doesNotMatch(html, /solscan|dexscreener|jup\.ag|meteora\.ag|<iframe|<script|EPjFWdd5/);
    if (file === "index.html") {
      assert.ok(links.some((u) => u.href === pagesBase + "sites/prova-farol/"));
    } else {
      assert.match(html, /ensaio legado/i);
      assert.match(html, /noindex/);
      assert.ok(links.some((u) => u.href === pagesBase));
    }
  });
}
