import { Resvg } from '@resvg/resvg-js';

// The few canvas calls the card's drawing code makes, recorded as SVG. Text is
// measured by the same engine and fonts that rasterise it, so the layout it
// arrives at is the layout it is drawn with.

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n = (value) => Number(value.toFixed(2));


/** Measurements at 100px, kept because cards repeat the same words and digits. */
const measured = new Map();

export function createSvgSurface(width, height, font, scale = 1) {
  const out = [];
  const box = (body) => new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="9000" height="300">${body}</svg>`, { font }).getBBox();
  const measure = (text, weight, tracking) => {
    const key = `${weight}:${tracking.toFixed(3)}:${text}`;
    const hit = measured.get(key);
    if (hit) return hit;
    const run = (value) => box(`<text x="100" y="200" xml:space="preserve" font-family="Geist" font-size="100" font-weight="${weight}" letter-spacing="${n(tracking * 100)}">${escape(value)}</text>`);
    // Ink alone omits the space a glyph carries on its sides; two fixed letters around it recover the advance.
    const framed = run(`H${text}H`), empty = run('HH'), alone = run(text);
    const result = { advance: (framed?.width ?? 0) - (empty?.width ?? 0), left: alone ? alone.x - 100 : 0 };
    measured.set(key, result);
    if (measured.size > 4000) measured.delete(measured.keys().next().value );
    return result;
  };

  let gradients = 0;
  let state = { fillStyle: '#000', globalAlpha: 1, font: '', letterSpacing: '0px', textAlign: 'left', transform: '' };
  const stack = [];
  let path = '';
  const paint = () => `fill="${state.fillStyle}"${state.globalAlpha < 1 ? ` opacity="${n(state.globalAlpha)}"` : ''}${state.transform ? ` transform="${state.transform}"` : ''}`;
  const type = () => {
    const [, weight = '500', size = '16'] = /^(\d+) ([\d.]+)px/.exec(state.font) ?? [];
    return { weight, size: Number(size), spacing: parseFloat(state.letterSpacing) };
  };
  const surface = {
    save() { stack.push({ ...state }); },
    restore() { state = stack.pop() ?? state; },
    translate(x, y) { state.transform += `translate(${n(x)} ${n(y)})`; },
    scale(x, y) { state.transform += `scale(${x.toFixed(4)} ${y.toFixed(4)})`; },
    rotate(radians) { state.transform += `rotate(${(radians * 180 / Math.PI).toFixed(4)})`; },
    createLinearGradient(x0, y0, x1, y1) {
      const id = `g${gradients++}`, at = out.length, stops = [];
      out.push('');
      return {
        addColorStop(offset, color) {
          stops.push(`<stop offset="${n(offset)}" stop-color="${color}"/>`);
          out[at] = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n(x0)}" y1="${n(y0)}" x2="${n(x1)}" y2="${n(y1)}">${stops.join('')}</linearGradient>`;
        },
        toString: () => `url(#${id})`,
      };
    },
    beginPath() { path = ''; },
    roundRect(x, y, w, h, r) {
      path = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}"`;
    },
    /** The card only draws whole circles. */
    arc(x, y, r) { path = `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"`; },
    fill(shape) { out.push(shape ? `<path d="${shape}" fill-rule="evenodd" ${paint()}/>` : `${path} ${paint()}/>`); },
    fillRect(x, y, w, h) { out.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${paint()}/>`); },
    measureText(text) {
      const { weight, size, spacing } = type(), scale = size / 100;
      const { advance, left } = measure(text, weight, spacing / size);
      return { width: advance * scale, actualBoundingBoxLeft: -left * scale };
    },
    fillText(text, x, y) {
      const { weight, size, spacing } = type();
      out.push(`<text x="${n(x)}" y="${n(y)}" xml:space="preserve" font-family="Geist" font-size="${n(size)}" font-weight="${weight}" letter-spacing="${n(spacing)}" ${paint()}>${escape(text)}</text>`);
    },
  };
  // Plain properties on a canvas, so plain properties here.
  for (const key of ['fillStyle', 'globalAlpha', 'font', 'letterSpacing', 'textAlign']) {
    Object.defineProperty(surface, key, { get: () => state[key], set: value => { state[key] = value; } });
  }
  return { surface, png: () => Buffer.from(new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width * scale}" height="${height * scale}" viewBox="0 0 ${width} ${height}">${out.join('')}</svg>`, { font }).render().asPng()) };
}
