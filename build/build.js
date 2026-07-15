#!/usr/bin/env node
/**
 * build.js — Converts all markdown files under src/ to styled HTML in dist/.
 *
 * Usage:  node build/build.js
 *
 * Features:
 *  - Preserves Mermaid code-fence blocks so diagrams render in-browser via
 *    the Mermaid CDN script injected into every page.
 *  - Maintains the src/ directory hierarchy under dist/.
 *  - Applies a minimal CSS stylesheet suited for fretboard diagrams and
 *    music documentation.
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const { marked } = require('marked');

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR  = path.join(ROOT_DIR, 'src');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

// ---------------------------------------------------------------------------
// CSS embedded into every generated page
// ---------------------------------------------------------------------------
const PAGE_CSS = `
  *, *::before, *::after { box-sizing: border-box; }

  body {
    font-family: 'Segoe UI', system-ui, sans-serif;
    line-height: 1.7;
    max-width: 860px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
    color: #1a1a2e;
    background: #f8f9fa;
  }

  h1 { color: #16213e; border-bottom: 3px solid #e94560; padding-bottom: .4rem; }
  h2 { color: #0f3460; margin-top: 2rem; border-bottom: 1px solid #dee2e6; padding-bottom: .25rem; }
  h3 { color: #533483; }

  a { color: #e94560; }
  a:hover { color: #0f3460; }

  /* Fretboard / ASCII diagrams */
  pre, code {
    font-family: 'Cascadia Code', 'Fira Code', 'Courier New', monospace;
    background: #16213e;
    color: #e2e8f0;
    border-radius: 6px;
  }
  pre {
    padding: 1.25rem 1.5rem;
    overflow-x: auto;
    line-height: 1.5;
  }
  code {
    padding: .15em .4em;
    font-size: .9em;
  }
  pre code {
    padding: 0;
    background: transparent;
    font-size: .88rem;
  }

  /* Mermaid diagrams */
  .mermaid {
    background: #fff;
    border: 1px solid #dee2e6;
    border-radius: 8px;
    padding: 1.5rem;
    margin: 1.5rem 0;
    text-align: center;
  }

  blockquote {
    border-left: 4px solid #e94560;
    margin: 1rem 0;
    padding: .5rem 1rem;
    background: #fff;
    color: #555;
    border-radius: 0 6px 6px 0;
  }

  table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
  th, td { border: 1px solid #dee2e6; padding: .5rem .75rem; text-align: left; }
  th { background: #0f3460; color: #fff; }
  tr:nth-child(even) { background: #f1f3f5; }

  nav.breadcrumb { font-size: .85rem; margin-bottom: 1.5rem; color: #888; }
  nav.breadcrumb a { color: #0f3460; text-decoration: none; }
`;

// ---------------------------------------------------------------------------
// HTML shell
// ---------------------------------------------------------------------------
function htmlShell(title, bodyHtml, relRoot) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)} — Chordination</title>
  <style>${PAGE_CSS}</style>
</head>
<body>
  <nav class="breadcrumb"><a href="${relRoot}index.html">&#127928; Chordination</a></nav>
${bodyHtml}
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
    mermaid.initialize({ startOnLoad: true, theme: 'default' });
  </script>
</body>
</html>
`;
}

function escHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---------------------------------------------------------------------------
// Custom marked renderer — turns ```mermaid blocks into <div class="mermaid">
// ---------------------------------------------------------------------------
const renderer = new marked.Renderer();
renderer.code = function (token) {
  const lang = (token.lang || '').trim().toLowerCase();
  const code = token.text || token;
  if (lang === 'mermaid') {
    return `<div class="mermaid">\n${escHtml(code)}\n</div>\n`;
  }
  return `<pre><code>${escHtml(code)}</code></pre>\n`;
};
marked.use({ renderer });

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function walkSync(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkSync(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function relativeRoot(filePath) {
  const depth = filePath.split(path.sep).length - 1;
  return depth === 0 ? './' : '../'.repeat(depth);
}

function titleFromFile(filePath) {
  const base = path.basename(filePath, '.md');
  return base.replace(/-/g, ' ');
}

// ---------------------------------------------------------------------------
// Build index page
// ---------------------------------------------------------------------------
function buildIndex(mdFiles) {
  const sections = {};
  for (const rel of mdFiles) {
    const parts = rel.split(path.sep);
    const section = parts.length > 1 ? parts.slice(0, -1).join(' / ') : 'Root';
    sections[section] = sections[section] || [];
    sections[section].push(rel);
  }

  let body = '<h1>&#127928; Chordination</h1>\n<p>Guitar chord progression documentation.</p>\n';
  for (const [section, files] of Object.entries(sections)) {
    body += `<h2>${escHtml(section)}</h2>\n<ul>\n`;
    for (const rel of files) {
      const htmlRel = rel.replace(/\.md$/, '.html');
      const label = titleFromFile(rel);
      body += `  <li><a href="${htmlRel}">${escHtml(label)}</a></li>\n`;
    }
    body += '</ul>\n';
  }

  const outPath = path.join(DIST_DIR, 'index.html');
  fs.writeFileSync(outPath, htmlShell('Index', body, './'));
  console.log('  wrote', path.relative(ROOT_DIR, outPath));
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
function build() {
  console.log('Building chordination…');

  const allFiles = walkSync(SRC_DIR);
  const mdFiles  = allFiles.filter(f => f.endsWith('.md'));

  const relMdFiles = mdFiles.map(f => path.relative(SRC_DIR, f));

  for (const srcFile of mdFiles) {
    const rel     = path.relative(SRC_DIR, srcFile);
    const outRel  = rel.replace(/\.md$/, '.html');
    const outFile = path.join(DIST_DIR, outRel);

    fs.mkdirSync(path.dirname(outFile), { recursive: true });

    const markdown = fs.readFileSync(srcFile, 'utf8');
    const bodyHtml = marked(markdown);
    const title    = titleFromFile(rel);
    const relRoot  = relativeRoot(outRel);

    fs.writeFileSync(outFile, htmlShell(title, bodyHtml, relRoot));
    console.log('  wrote', path.relative(ROOT_DIR, outFile));
  }

  buildIndex(relMdFiles);

  console.log(`\nDone — ${mdFiles.length} file(s) converted.`);
}

build();
