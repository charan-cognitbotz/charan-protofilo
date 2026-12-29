import { INTRO_CONFIG } from './introConfig';

/**
 * Samples 2D canvas alpha-mask pixels of "CHARAN TEJA." into deterministic
 * 3D world-space target coordinates matching the solid typography bounds.
 */
export function sampleTextTargets(count, worldWidth, worldHeight) {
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
  const step = 2;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = imgData[(y * width + x) * 4 + 3];
      if (alpha > 128) {
        validPixels.push([x, y]);
      }
    }
  }

  const targets = new Float32Array(count * 3);
  const scaleX = worldWidth * 0.82;
  const scaleY = scaleX * (height / width);

  if (validPixels.length === 0) {
    return targets;
  }

  // Deterministic sampling across valid glyph pixels
  for (let i = 0; i < count; i++) {
    const idx = Math.floor((i * 2654435761) % validPixels.length);
    const [px, py] = validPixels[idx];
    const nx = (px / width - 0.5) * scaleX;
    const ny = -(py / height - 0.5) * scaleY;
    const nz = (((i % 17) - 8) / 8) * 0.08;

    targets[i * 3] = nx;
    targets[i * 3 + 1] = ny;
    targets[i * 3 + 2] = nz;
  }

  return targets;
}
