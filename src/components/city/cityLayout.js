function mulberry32(seed) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateCityLayout(isMobile = false) {
  const rand = mulberry32(90210);
  const buildings = [];
  const windows = [];

  // Left and right flanking urban blocks leaving a clear central camera corridor (|x| >= 5.2)
  const zRows = isMobile ? [-4, -10, -16, -22, -28, -35] : [-2, -7, -12, -17, -22, -28, -34, -40];

  for (const z of zRows) {
    for (const side of [-1, 1]) {
      const lanes = isMobile ? [1, 2] : [1, 2, 3];
      for (const lane of lanes) {
        const x = side * (5.6 + lane * 4.4 + (rand() - 0.5) * 1.1);
        const width = 3.0 + rand() * 1.8;
        const depth = 3.0 + rand() * 1.8;
        const height = 7 + rand() * 15;

        buildings.push({ x, y: height / 2, z, width, height, depth });

        // Deterministic illuminated windows on camera-facing (+Z) and corridor-facing sides
        const floors = Math.floor(height / 1.6);
        const cols = isMobile ? 2 : 3;
        for (let f = 1; f < floors; f++) {
          for (let c = 0; c < cols; c++) {
            if (rand() > 0.42) continue; // ~42% lit for realistic nighttime density
            const wx = x + (c - (cols - 1) / 2) * (width / (cols + 0.6));
            const wy = f * 1.55;
            const wz = z + depth / 2 + 0.03;
            const warm = rand() > 0.25;
            windows.push({
              x: wx,
              y: wy,
              z: wz,
              w: 0.48,
              h: 0.72,
              warm,
            });
          }
        }
      }
    }
  }

  return { buildings, windows };
}
