// Tiny HTML templating helpers used at build time by scripts/build-pages.mjs.
// Interpolated values are escaped unless wrapped with raw().

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);

class Raw {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

export const raw = (value) => new Raw(String(value ?? ''));

function stringify(value) {
  if (value == null || value === false) return '';
  if (value instanceof Raw) return value.value;
  if (Array.isArray(value)) return value.map(stringify).join('');
  return esc(value);
}

/** Tagged template: html`<p>${text}</p>` escapes text; arrays and raw() pass through. */
export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((value, i) => { out += stringify(value) + strings[i + 1]; });
  return new Raw(out);
}

/** Picks the right language from a { id, en } pair; plain strings are shared. */
export const t = (value, lang) => (value && typeof value === 'object' && !(value instanceof Raw) && ('id' in value || 'en' in value) ? value[lang] ?? value.id : value);

/** Text with **bold** markers, escaped otherwise. */
export const rich = (value) => raw(esc(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'));
