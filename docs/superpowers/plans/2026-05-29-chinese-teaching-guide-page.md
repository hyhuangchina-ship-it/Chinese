# Chinese Teaching Guide Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a simple static GitHub Pages-ready website introducing a Chinese language learning guide for high-performing middle school students.

**Architecture:** Use a no-build static site in the repository root. `index.html` owns content and semantic structure, `styles.css` owns responsive presentation, `script.js` owns light scrolling/reveal behavior, and `tests/page.test.js` verifies deploy-critical structure and target-user messaging.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-in test runner.

---

## File Structure

- Create `package.json`: defines `npm test` using Node's built-in test runner.
- Create `tests/page.test.js`: reads static files and checks page content, anchors, asset references, and deployment-friendly relative paths.
- Create `index.html`: single-page site with nav, hero, learning philosophy, ability modules, advanced path, classroom method, and footer.
- Create `styles.css`: responsive layout, typography, cards, hero visual area, and mobile adjustments.
- Create `script.js`: smooth anchor scrolling and scroll reveal enhancement.
- Create `assets/hero-chinese-learning.png`: local bitmap visual asset used by the hero section.

## Task 1: Add Static Page Verification

**Files:**
- Create: `package.json`
- Create: `tests/page.test.js`

- [ ] **Step 1: Create the failing test harness**

Create `package.json`:

```json
{
  "scripts": {
    "test": "node --test"
  }
}
```

Create `tests/page.test.js`:

```javascript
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`

Expected: FAIL with `ENOENT` for `index.html`, because production page files have not been created yet.

- [ ] **Step 3: Commit the failing test harness**

Run:

```bash
git add package.json tests/page.test.js
git commit -m "test: add static page checks"
```

## Task 2: Build the Static Page

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `script.js`
- Create: `assets/hero-chinese-learning.png`

- [ ] **Step 1: Generate or add the hero bitmap asset**

Create `assets/hero-chinese-learning.png`, a warm editorial-style image showing a Chinese language study desk for an advanced middle school student: open book, annotation notes, ink-green accents, red pencil marks, and clean daylight.

- [ ] **Step 2: Create `index.html`**

Write a semantic single-page layout with:

- Header nav links to `#理念`, `#模块`, `#路径`, `#方法`.
- Hero title `让语文优秀更进一步`.
- Explicit target-user phrase `初中语文优等生`.
- Sections for learning philosophy, ability modules, advanced path, classroom method, and footer.
- Hero image using `assets/hero-chinese-learning.png`.

- [ ] **Step 3: Create `styles.css`**

Style the page with:

- Warm off-white page background.
- Ink green primary color, dark gray text, restrained cinnabar accents.
- Desktop two-column hero layout and responsive mobile single-column layout.
- Cards no more than `8px` border radius.
- `.reveal` and `.reveal.is-visible` classes for progressive reveal.
- `@media (max-width: 760px)` mobile rules.

- [ ] **Step 4: Create `script.js`**

Add:

- Smooth scrolling for same-page nav links using `scrollIntoView`.
- `IntersectionObserver` to add `is-visible` to `.reveal` elements.
- Fallback that marks reveal elements visible when `IntersectionObserver` is unavailable.

- [ ] **Step 5: Run the tests to verify the page passes**

Run: `npm test`

Expected: PASS with all 5 tests passing.

- [ ] **Step 6: Commit the implementation**

Run:

```bash
git add index.html styles.css script.js assets/hero-chinese-learning.png
git commit -m "feat: add Chinese teaching guide page"
```

## Task 3: Preview and Deployment Notes

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create `README.md`**

Document:

- What the page is.
- How to preview locally by opening `index.html`.
- How to deploy with GitHub Pages from the root of the `main` branch.

- [ ] **Step 2: Run final verification**

Run: `npm test`

Expected: PASS with all 5 tests passing.

- [ ] **Step 3: Inspect repository status**

Run: `git status --short --branch`

Expected: only intentional changes are present before committing.

- [ ] **Step 4: Commit documentation**

Run:

```bash
git add README.md
git commit -m "docs: add GitHub Pages deployment notes"
```

## Self-Review

- Spec coverage: The plan covers static GitHub Pages deployment, target-user messaging, page sections, visual style, light interaction, responsive layout, and verification.
- Placeholder scan: No TODO, TBD, or unresolved implementation placeholders remain.
- Consistency: File names and paths are consistent across the plan and tests.
