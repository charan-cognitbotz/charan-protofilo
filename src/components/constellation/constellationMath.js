import { CONSTELLATION_CONFIG } from './constellationConfig';

// Deterministic PRNG so constellation layout is identical across renders
function mulberry32(seed) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateConstellationData(isMobile = false) {
  const count = isMobile
    ? CONSTELLATION_CONFIG.mobileNodeCount
    : CONSTELLATION_CONFIG.desktopNodeCount;
  const { x: sx, y: sy, zMin, zMax } = CONSTELLATION_CONFIG.spread;
  const rand = mulberry32(42026);

  const positions = new Float32Array(count * 3);
  const startPositions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const sizes = new Float32Array(count);

  const rx = isMobile ? sx * 0.55 : sx;
  const ry = isMobile ? sy * 0.85 : sy;

  for (let i = 0; i < count; i++) {
    // Final constellation node position
    const px = (rand() - 0.5) * 2 * rx;
    const py = (rand() - 0.5) * 2 * ry;
    const pz = zMin + rand() * (zMax - zMin);

    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;

    // Starting dispersed position (continuing from Phase 3 upward/outward drift)
    startPositions[i * 3] = px * 1.45 + (rand() - 0.5) * 2.5;
    startPositions[i * 3 + 1] = py - 1.8 + (rand() - 0.5) * 2.0;
    startPositions[i * 3 + 2] = pz - 2.5;

    phases[i] = rand();
    sizes[i] = 0.7 + rand() * 0.8;
  }

  // Curated distance-based connections (capped per node to avoid spiderwebs)
  const lineIndices = [];
  const connectionCount = new Array(count).fill(0);
  const maxDistSq =
    CONSTELLATION_CONFIG.maxConnectionDistance *
    CONSTELLATION_CONFIG.maxConnectionDistance;

  for (let i = 0; i < count; i++) {
    if (connectionCount[i] >= CONSTELLATION_CONFIG.maxConnectionsPerNode) continue;
    for (let j = i + 1; j < count; j++) {
      if (connectionCount[j] >= CONSTELLATION_CONFIG.maxConnectionsPerNode) continue;
      const dx = positions[i * 3] - positions[j * 3];
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq < maxDistSq && distSq > 0.6) {
        lineIndices.push(i, j);
        connectionCount[i]++;
        connectionCount[j]++;
        if (connectionCount[i] >= CONSTELLATION_CONFIG.maxConnectionsPerNode) break;
      }
    }
  }

  const linePositions = new Float32Array(lineIndices.length * 3);
  for (let k = 0; k < lineIndices.length; k++) {
    const idx = lineIndices[k];
    linePositions[k * 3] = positions[idx * 3];
    linePositions[k * 3 + 1] = positions[idx * 3 + 1];
    linePositions[k * 3 + 2] = positions[idx * 3 + 2];
  }

  return {
    count,
    positions,
    startPositions,
    phases,
    sizes,
    linePositions,
    connectionCount: lineIndices.length / 2,
  };
}
