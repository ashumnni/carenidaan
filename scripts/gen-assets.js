/**
 * Pure Node PNG + ICO generator for Carenidaan.ai / CareOS brand assets.
 * Generates:
 *   - assets/img/logo-512.png (512x512)
 *   - assets/img/apple-touch-icon.png (180x180)
 *   - assets/img/favicon.ico (32x32 PNG-in-ICO)
 *   - assets/img/og-image.png (1200x630)
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'img');
fs.mkdirSync(OUT, { recursive: true });

/* --------------------------------------------------------- PNG / ICO encoder */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, t, data, crc]);
}

function encodePNG(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    const rowStart = y * (w * 4 + 1);
    raw[rowStart] = 0; // filter: None
    rgba.copy(raw, rowStart + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function encodeICO(pngBuf, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(1, 4); // 1 image
  const entry = Buffer.alloc(16);
  entry[0] = size === 256 ? 0 : size;
  entry[1] = size === 256 ? 0 : size;
  entry[2] = 0;
  entry[3] = 0;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, pngBuf]);
}

/* --------------------------------------------------------- Rasterizer helpers */
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const FOREST = hex('#1F3D33');
const TEAL = hex('#0F766E');
const SAGE_SOFT = hex('#CFDCCB');
const SAGE_LINE = hex('#5E8668');
const CREAM = hex('#F5F2E9');
const SAND = hex('#EBE6D6');
const CORAL = hex('#D9543A');

function createCanvas(w, h, bg = CREAM) {
  const buf = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    buf[o] = bg[0]; buf[o + 1] = bg[1]; buf[o + 2] = bg[2]; buf[o + 3] = 255;
  }
  return { w, h, buf };
}

function blendPixel(c, x, y, rgb, alpha) {
  if (x < 0 || y < 0 || x >= c.w || y >= c.h || alpha <= 0) return;
  const a = Math.min(1, alpha);
  const o = (y * c.w + x) * 4;
  c.buf[o] = Math.round(c.buf[o] * (1 - a) + rgb[0] * a);
  c.buf[o + 1] = Math.round(c.buf[o + 1] * (1 - a) + rgb[1] * a);
  c.buf[o + 2] = Math.round(c.buf[o + 2] * (1 - a) + rgb[2] * a);
}

function distSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function drawPolyline(c, pts, width, rgb) {
  const r = width / 2;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of pts) {
    if (x < minX) minX = x; if (y < minY) minY = y;
    if (x > maxX) maxX = x; if (y > maxY) maxY = y;
  }
  const pad = Math.ceil(r + 2);
  const x0 = Math.max(0, Math.floor(minX - pad));
  const y0 = Math.max(0, Math.floor(minY - pad));
  const x1 = Math.min(c.w - 1, Math.ceil(maxX + pad));
  const y1 = Math.min(c.h - 1, Math.ceil(maxY + pad));

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      let d = Infinity;
      for (let i = 0; i < pts.length - 1; i++) {
        const sd = distSeg(x + 0.5, y + 0.5, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
        if (sd < d) d = sd;
      }
      const alpha = Math.max(0, Math.min(1, r + 0.7 - d));
      if (alpha > 0) blendPixel(c, x, y, rgb, alpha);
    }
  }
}

function drawCircle(c, cx, cy, radius, rgb) {
  const x0 = Math.max(0, Math.floor(cx - radius - 2));
  const y0 = Math.max(0, Math.floor(cy - radius - 2));
  const x1 = Math.min(c.w - 1, Math.ceil(cx + radius + 2));
  const y1 = Math.min(c.h - 1, Math.ceil(cy + radius + 2));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
      const alpha = Math.max(0, Math.min(1, radius + 0.7 - d));
      if (alpha > 0) blendPixel(c, x, y, rgb, alpha);
    }
  }
}

function sampleCubic(p0, p1, p2, p3, steps = 28) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
    out.push([x, y]);
  }
  return out;
}

function drawBrandMark(c, ox, oy, scale) {
  const tr = (p) => [ox + p[0] * scale, oy + p[1] * scale];
  // Heart outline matching src/lib.js viewBox 0 0 72 60
  const heartPts = [
    ...sampleCubic(tr([32, 54]), tr([13, 42]), tr([6, 31]), tr([6, 20.5])),
    ...sampleCubic(tr([6, 20.5]), tr([6, 12.5]), tr([12, 6.5]), tr([19.5, 6.5])).slice(1),
    ...sampleCubic(tr([19.5, 6.5]), tr([24.7, 6.5]), tr([29.1, 9.3]), tr([32, 13.8])).slice(1),
    ...sampleCubic(tr([32, 13.8]), tr([34.9, 9.3]), tr([39.3, 6.5]), tr([44.5, 6.5])).slice(1),
    ...sampleCubic(tr([44.5, 6.5]), tr([52, 6.5]), tr([58, 12.5]), tr([58, 20.5])).slice(1),
    ...sampleCubic(tr([58, 20.5]), tr([58, 31]), tr([51, 42]), tr([32, 54])).slice(1),
  ];
  drawPolyline(c, heartPts, 4.2 * scale, FOREST);

  // ECG pulse line
  const pulsePts = [
    [2, 31], [17, 31], [21, 24], [26, 38], [32, 16], [37.5, 42], [41.5, 31], [62, 31],
  ].map(tr);
  drawPolyline(c, pulsePts, 4.2 * scale, TEAL);

  // Coral dot
  const [dx, dy] = tr([67, 31]);
  drawCircle(c, dx, dy, 4.4 * scale, CORAL);
}

function drawLeaf(c, ox, oy, rotDeg, scale) {
  const rad = (rotDeg * Math.PI) / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  const tr = (x, y) => [ox + (x * cos - y * sin) * scale, oy + (x * sin + y * cos) * scale];
  // Fill leaf body (two cubic arcs from (0,0) to (0,-58))
  const rightPts = sampleCubic([0, 0], [15, -11], [18, -37], [0, -58], 24);
  const leftPts = sampleCubic([0, -58], [-18, -37], [-15, -11], [0, 0], 24);
  const poly = [...rightPts, ...leftPts.slice(1)].map(([x, y]) => tr(x, y));

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of poly) {
    if (x < minX) minX = x; if (y < minY) minY = y;
    if (x > maxX) maxX = x; if (y > maxY) maxY = y;
  }
  for (let y = Math.max(0, Math.floor(minY)); y <= Math.min(c.h - 1, Math.ceil(maxY)); y++) {
    const xs = [];
    for (let i = 0; i < poly.length - 1; i++) {
      const [x1, y1] = poly[i], [x2, y2] = poly[i + 1];
      if ((y1 <= y + 0.5 && y2 > y + 0.5) || (y2 <= y + 0.5 && y1 > y + 0.5)) {
        xs.push(x1 + ((y + 0.5 - y1) * (x2 - x1)) / (y2 - y1));
      }
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k < xs.length - 1; k += 2) {
      for (let x = Math.max(0, Math.floor(xs[k])); x <= Math.min(c.w - 1, Math.ceil(xs[k + 1])); x++) {
        blendPixel(c, x, y, SAGE_SOFT, 1);
      }
    }
  }
  // Veins
  drawPolyline(c, [tr(0, -2), tr(0, -52)], 1.6 * scale, SAGE_LINE);
  drawPolyline(c, [tr(0, -16), tr(8, -25)], 1.6 * scale, SAGE_LINE);
  drawPolyline(c, [tr(0, -28), tr(7, -36)], 1.6 * scale, SAGE_LINE);
  drawPolyline(c, [tr(0, -16), tr(-8, -25)], 1.6 * scale, SAGE_LINE);
  drawPolyline(c, [tr(0, -28), tr(-7, -36)], 1.6 * scale, SAGE_LINE);
}

// 1. logo-512.png
{
  const c = createCanvas(512, 512, CREAM);
  drawBrandMark(c, 56, 86, 5.5);
  fs.writeFileSync(path.join(OUT, 'logo-512.png'), encodePNG(c.w, c.h, c.buf));
}

// 2. apple-touch-icon.png (180x180)
{
  const c = createCanvas(180, 180, CREAM);
  drawBrandMark(c, 20, 30, 1.94);
  fs.writeFileSync(path.join(OUT, 'apple-touch-icon.png'), encodePNG(c.w, c.h, c.buf));
}

// 3. favicon.ico (32x32)
{
  const c = createCanvas(32, 32, CREAM);
  drawBrandMark(c, 2.5, 4.5, 0.375);
  const png32 = encodePNG(c.w, c.h, c.buf);
  fs.writeFileSync(path.join(OUT, 'favicon.ico'), encodeICO(png32, 32));
}

// 4. og-image.png (1200x630) — calm card with leaves, heart + ECG pulse + coral dot
{
  const c = createCanvas(1200, 630, CREAM);
  // Subtle sand band along bottom
  for (let y = 550; y < 630; y++) {
    for (let x = 0; x < 1200; x++) blendPixel(c, x, y, SAND, 1);
  }
  // Soft sage leaves in corners
  drawLeaf(c, 130, 520, -35, 3.2);
  drawLeaf(c, 220, 540, 22, 2.5);
  drawLeaf(c, 1080, 180, 145, 3.0);
  drawLeaf(c, 980, 140, -145, 2.4);

  // Hero heart mark centered
  drawBrandMark(c, 370, 125, 6.2);

  // Small pill indicators at bottom (forest + teal + coral accent dot)
  drawCircle(c, 560, 590, 6, FOREST);
  drawCircle(c, 600, 590, 6, TEAL);
  drawCircle(c, 640, 590, 6, CORAL);

  fs.writeFileSync(path.join(OUT, 'og-image.png'), encodePNG(c.w, c.h, c.buf));
}

console.log('Generated brand assets in assets/img/: logo-512.png, apple-touch-icon.png, favicon.ico, og-image.png');
