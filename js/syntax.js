// Lightweight, zero-dependency CSS & HTML syntax highlighter
// Designed for pixel-aligned live editing overlays (preserves every character & whitespace 1:1)

function esc(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightCss(code) {
  const tokenRe =
    /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[a-zA-Z-]+)|(#[0-9a-fA-F]{3,8}\b)|((?:--[a-zA-Z0-9_-]+|\b(?:var|calc|clamp|min|max|minmax|repeat|fit-content|rgb|rgba|hsl|hsla|oklch|oklab|color-mix|light-dark|alpha|contrast-color|repeating-linear-gradient|repeating-radial-gradient|repeating-conic-gradient|linear-gradient|radial-gradient|conic-gradient|cubic-bezier|steps|blur|saturate|contrast|drop-shadow|anchor-size|anchor|inset|translate|translateX|translateY|scale|scaleX|scaleY|rotate|rotateX|rotateY|rotateZ|perspective|skew|scroll-state|scroll|view|shape|symbols|sibling-index|sibling-count|random|progress|round|attr|type|if|style|media|supports|url|env|counter)\b)(?=\s*\())|((?:--[a-zA-Z0-9_-]+|[a-zA-Z-]+)(?=\s*:))|(-?(?:\d+\.\d+|\d+|\.\d+)(?:%|px|rem|em|ch|vw|vh|dvw|dvh|dvb|dvi|cqi|cqw|cqh|fr|deg|rad|turn|ms|s|vmin|vmax)?\b)|([{}():;,>~+*])|([.#][a-zA-Z_-][a-zA-Z0-9_-]*|::?[a-zA-Z-]+(?:\([^)]*\))?)/g;

  let out = '';
  let lastIndex = 0;

  for (const m of code.matchAll(tokenRe)) {
    const idx = m.index;
    if (idx > lastIndex) {
      out += esc(code.slice(lastIndex, idx));
    }

    const [full, comment, str, atRule, hex, fn, prop, num, punct, selector] = m;
    if (comment) {
      out += `<span class="tok-comment">${esc(comment)}</span>`;
    } else if (str) {
      out += `<span class="tok-string">${esc(str)}</span>`;
    } else if (atRule) {
      out += `<span class="tok-atrule">${esc(atRule)}</span>`;
    } else if (hex) {
      out += `<span class="tok-color">${esc(hex)}</span>`;
    } else if (fn) {
      out += `<span class="tok-fn">${esc(fn)}</span>`;
    } else if (prop) {
      out += `<span class="tok-prop">${esc(prop)}</span>`;
    } else if (num) {
      out += `<span class="tok-num">${esc(num)}</span>`;
    } else if (punct) {
      out += `<span class="tok-punct">${esc(punct)}</span>`;
    } else if (selector) {
      out += `<span class="tok-selector">${esc(selector)}</span>`;
    } else {
      out += esc(full);
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < code.length) {
    out += esc(code.slice(lastIndex));
  }

  return code.endsWith('\n') ? `${out}\n` : out;
}

export function highlightHtml(code) {
  const tokenRe = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][a-zA-Z0-9:-]*[\s\S]*?\/?>)/g;
  let out = '';
  let lastIndex = 0;

  for (const m of code.matchAll(tokenRe)) {
    const idx = m.index;
    if (idx > lastIndex) {
      out += esc(code.slice(lastIndex, idx));
    }

    const [, comment, tag] = m;
    if (comment) {
      out += `<span class="tok-comment">${esc(comment)}</span>`;
    } else if (tag) {
      out += highlightHtmlTag(tag);
    }

    lastIndex = idx + m[0].length;
  }

  if (lastIndex < code.length) {
    out += esc(code.slice(lastIndex));
  }

  return code.endsWith('\n') ? `${out}\n` : out;
}

function highlightHtmlTag(tag) {
  const openMatch = tag.match(/^(<\/?)([a-zA-Z][a-zA-Z0-9:-]*)([\s\S]*?)(\/?>)$/);
  if (!openMatch) return esc(tag);

  const [, openBracket, tagName, rest, closeBracket] = openMatch;
  let attrsHtml = '';
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:(\s*=\s*)("(?:[^"]*)"|'(?:[^']*)'|[^\s>]+))?/g;
  let last = 0;

  for (const am of rest.matchAll(attrRe)) {
    if (am.index > last) attrsHtml += esc(rest.slice(last, am.index));
    const [, name, eq, val] = am;
    attrsHtml += `<span class="tok-attr">${esc(name)}</span>`;
    if (eq) {
      attrsHtml += `<span class="tok-punct">${esc(eq)}</span>`;
      if (val) attrsHtml += `<span class="tok-string">${esc(val)}</span>`;
    }
    last = am.index + am[0].length;
  }
  if (last < rest.length) attrsHtml += esc(rest.slice(last));

  return (
    `<span class="tok-punct">${esc(openBracket)}</span>` +
    `<span class="tok-tag">${esc(tagName)}</span>` +
    attrsHtml +
    `<span class="tok-punct">${esc(closeBracket)}</span>`
  );
}

export function highlightCode(code, lang) {
  return lang === 'html' ? highlightHtml(code) : highlightCss(code);
}
