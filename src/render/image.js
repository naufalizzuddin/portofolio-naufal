import { html } from './html.js';
import images from '../content/images.json' with { type: 'json' };

export function imageInfo(slug, name) {
  const info = images[`${slug}/${name}`];
  if (!info) throw new Error(`Missing image in images.json: ${slug}/${name}`);
  return {
    full: `/projects/${slug}/${name}.webp`,
    thumb: `/projects/${slug}/${name}-sm.webp`,
    portrait: info.h > info.w,
    ...info,
  };
}

/** Responsive screenshot: thumbnail for small slots, full size for wide ones. */
export function picture(slug, name, alt, { sizes = '100vw', loading = 'lazy', cls = '' } = {}) {
  const img = imageInfo(slug, name);
  return html`<img class="${cls}" src="${img.thumb}" srcset="${img.thumb} ${img.tw}w, ${img.full} ${img.w}w" sizes="${sizes}" width="${img.tw}" height="${img.th}" alt="${alt}" loading="${loading}" decoding="async">`;
}
