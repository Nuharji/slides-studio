/* LaTeX math in texts and table cells: $…$ or \(…\) inline, $$…$$ or \[…\] displayed (on its own line); \$ is a
   plain dollar sign. A "$" only opens math when no space follows it and only closes when no space precedes it and no
   digit follows ("5$ and 10$" stays text).
   Rendered with MathJax 3 (vendor/mathjax/tex-svg-full.js, Apache-2.0) to self-contained SVG: no fonts, works offline
   and in the exports (PDF, HTML slideshow, PowerPoint as pictures). The color follows the text color, the size its
   font size. Until MathJax has loaded, texts show their source.
     Latex.has(text)           does the text contain math?
     Latex.fill(node, text)    puts the text into node, with the math rendered
     Latex.onlyMath(text)      the text is nothing but formulas (and spaces)
     Latex.onReady = fn        called once MathJax is ready (the app redraws) */
(() => {
'use strict';
window.MathJax = {
  loader: {load: []},
  startup: {typeset: false, ready() { MathJax.startup.defaultReady(); MathJax.startup.promise.then(ready); }},
  svg: {fontCache: 'none'},             // every formula carries its own glyphs, so copies and exports stand alone
  options: {enableMenu: false}
};
const RE = /\\\$|\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$(?!\s)((?:\\.|[^$\\\n])+?)(?<!\s)\$(?!\d)/g;
const cache = new Map();
let isReady = false;
function ready() { isReady = true; cache.clear(); if (Latex.onReady) Latex.onReady(); }

/* Pieces of a text: strings and {tex, display}. */
function parse(text) {
  const out = [], s = String(text ?? '');
  let last = 0, m;
  RE.lastIndex = 0;
  while ((m = RE.exec(s))) {
    if (m[0] === '\\$') { out.push(s.slice(last, m.index) + '$'); last = RE.lastIndex; continue; }
    out.push(s.slice(last, m.index));
    const display = m[1] !== undefined || m[2] !== undefined;
    out.push({tex: (m[1] ?? m[2] ?? m[3] ?? m[4]).trim(), display});
    last = RE.lastIndex;
  }
  out.push(s.slice(last));
  // A displayed formula is a line of its own: the line breaks right around it would add empty lines.
  for (let i = 0; i < out.length; i++) if (out[i] && out[i].display) {
    if (typeof out[i - 1] === 'string') out[i - 1] = out[i - 1].replace(/\n$/, '');
    if (typeof out[i + 1] === 'string') out[i + 1] = out[i + 1].replace(/^\n/, '');
  }
  return out.filter(p => p !== '');
}
const has = text => parse(text).some(p => typeof p === 'object');
const onlyMath = text => { const p = parse(text); return p.some(x => typeof x === 'object') && p.every(x => typeof x === 'object' || !x.trim()); };

/* One formula as a <mjx-container> (cached; each call gets its own copy). */
function formula(tex, display) {
  const key = (display ? 'D' : 'I') + tex;
  let n = cache.get(key);
  if (!n) {
    try {
      n = MathJax.tex2svg(tex, {display});
      // Without MathJax's stylesheet the hidden MathML copy would show; a LaTeX error gets its colors as attributes
      // so it reads the same in the exports (MathJax would set them by CSS).
      n.querySelectorAll('mjx-assistive-mml').forEach(x => x.remove());
      n.querySelectorAll('[data-mml-node="merror"]').forEach(g => {
        for (const c of g.children) {
          if (c.matches('rect[data-background]')) { c.setAttribute('fill', '#ffef9a'); c.setAttribute('stroke', 'none'); }
          else if (c.tagName.toLowerCase() === 'g') { c.setAttribute('fill', '#d33'); c.setAttribute('stroke', '#d33'); }
        }
      });
    }
    catch (e) { n = document.createElement('span'); n.className = 'tex-error'; n.textContent = tex; n.title = String(e.message || e); }
    if (cache.size > 500) cache.clear();
    cache.set(key, n);
  }
  return n.cloneNode(true);
}
function fill(node, text) {
  if (!isReady || !has(text)) { node.textContent = text ?? ''; return; }
  node.replaceChildren(...parse(text).map(p => typeof p === 'string' ? document.createTextNode(p) : formula(p.tex, p.display)));
}

const Latex = {has, fill, onlyMath, parse, get ready() { return isReady; }, onReady: null};
window.Latex = Latex;
})();
