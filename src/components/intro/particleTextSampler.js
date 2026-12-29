import { INTRO_CONFIG } from './introConfig';

/**
 * Samples 2D canvas alpha-mask pixels of "CHARAN TEJA." into deterministic
 * 3D world-space target coordinates matching the solid typography bounds.
 */
export function sampleTextTargets(count, targetWorldWidth, targetWorldHeight) {
  const canvas = document.createElement('canvas');
  const width = 1024;
  const height = 256;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 108px ${INTRO_CONFIG.fontFamily}`;
  ctx.fillText(INTRO_CONFIG.displayText, width / 2, height / 2);

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const validPixels = [];
  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;
  const step = 2;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = imgData[(y * width + x) * 4 + 3];
      if (alpha > 128) {
        validPixels.push([x, y]);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const targets = new Float32Array(count * 3);
  if (validPixels.length === 0) {
    return targets;
  }

  const glyphW = Math.max(1, maxX - minX);
  const glyphH = Math.max(1, maxY - minY);
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  for (let i = 0; i < count; i++) {
    const idx = Math.floor((i * 2654435761) % validPixels.length);
    const [px, py] = validPixels[idx];
    const nx = ((px - centerX) / glyphW) * targetWorldWidth;
    const ny = -((py - centerY) / glyphH) * targetWorldHeight;
    const nz = (((i % 17) - 8) / 8) * 0.06;

    targets[i * 3] = nx;
    targets[i * 3 + 1] = ny;
    targets[i * 3 + 2] = nz;
  }

  return targets;
}
