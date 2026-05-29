const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");

function read(filePath) {
  return fs.readFileSync(path.join(root, filePath), "utf8");
}

test("home page contains the high-performing middle school Chinese learning message", () => {
  const html = read("index.html");

  assert.match(html, /让语文优秀更进一步/);
  assert.match(html, /初中语文优等生/);
  assert.match(html, /深度阅读/);
  assert.match(html, /思辨/);
  assert.match(html, /精准表达/);
});

test("navigation anchors target existing page sections", () => {
  const html = read("index.html");
  const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));

  assert.deepEqual(hrefs, ["理念", "模块", "路径", "方法"]);
  for (const href of hrefs) {
    assert.ok(ids.has(href), `Missing section id: ${href}`);
  }
});

test("static assets are referenced with relative paths for GitHub Pages", () => {
  const html = read("index.html");

  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="script\.js"/);
  assert.match(html, /src="assets\/hero-chinese-learning\.png"/);
  assert.doesNotMatch(html, /https?:\/\//);
});

test("stylesheet includes responsive and reveal behavior hooks", () => {
  const css = read("styles.css");

  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /\.reveal/);
  assert.match(css, /\.reveal\.is-visible/);
});

test("script wires smooth navigation and reveal behavior", () => {
  const js = read("script.js");

  assert.match(js, /scrollIntoView/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /is-visible/);
});
