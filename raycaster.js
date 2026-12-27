const MAX_DEPTH = 12;
const MAX_RAY_LENGTH = 1400;
const EPSILON = 1e-3;

export function getMirrorSegment(mirror) {
  const half = mirror.length / 2;
  const dx = Math.cos(mirror.angle) * half;
  const dy = Math.sin(mirror.angle) * half;
  return {
    x1: mirror.x - dx,
    y1: mirror.y - dy,
    x2: mirror.x + dx,
    y2: mirror.y + dy
  };
}

export function getMovingWallSegment(mw, timeSec) {
  const shift = Math.sin(timeSec * mw.speed + (mw.phase || 0));
  return {
    x1: mw.x1 + mw.dx * shift,
    y1: mw.y1 + mw.dy * shift,
    x2: mw.x2 + mw.dx * shift,
    y2: mw.y2 + mw.dy * shift
  };
}

function intersectRaySegment(ox, oy, dx, dy, x1, y1, x2, y2) {
  const sx = x2 - x1;
  const sy = y2 - y1;
  const denom = dx * sy - dy * sx;
  if (Math.abs(denom) < 1e-6) return null;

  const qx = x1 - ox;
  const qy = y1 - oy;
  const t = (qx * sy - qy * sx) / denom;
  const u = (qx * dy - qy * dx) / denom;

  if (t > EPSILON && u >= 0 && u <= 1) {
    return { t, x: ox + t * dx, y: oy + t * dy };
  }
  return null;
}

function intersectRayCircle(ox, oy, dx, dy, cx, cy, r) {
  const fx = ox - cx;
  const fy = oy - cy;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  const disc = b * b - 4 * c;
  if (disc < 0) return null;

  const sqrtDisc = Math.sqrt(disc);
  const t1 = (-b - sqrtDisc) / 2;
  const t2 = (-b + sqrtDisc) / 2;
  const t = t1 > EPSILON ? t1 : t2 > EPSILON ? t2 : null;
  if (t === null) return null;
  return { t, x: ox + t * dx, y: oy + t * dy };
}

function segmentHitsCircle(x1, y1, x2, y2, cx, cy, r) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return false;

  let t = ((cx - x1) * dx + (cy - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const nearX = x1 + t * dx;
  const nearY = y1 + t * dy;
  return (cx - nearX) ** 2 + (cy - nearY) ** 2 <= r * r;
}

export function traceSunbeam(level, canvasWidth, canvasHeight, timeSec = 0) {
  const segments = [];
  let hazardHit = false;

  level.braziers.forEach(b => (b.lit = false));
  (level.prisms || []).forEach(p => (p.active = false));
  (level.hazards || []).forEach(h => (h.hit = false));

  const bounds = [
    { x1: 0, y1: 0, x2: canvasWidth, y2: 0 },
    { x1: canvasWidth, y1: 0, x2: canvasWidth, y2: canvasHeight },
    { x1: canvasWidth, y1: canvasHeight, x2: 0, y2: canvasHeight },
    { x1: 0, y1: canvasHeight, x2: 0, y2: 0 }
  ];

  const activeMovingWalls = (level.movingWalls || []).map(mw => getMovingWallSegment(mw, timeSec));
  const allWalls = [...level.walls, ...activeMovingWalls, ...bounds];

  const queue = [
    {
      ox: level.sun.x,
      oy: level.sun.y,
      dx: Math.cos(level.sun.angle),
      dy: Math.sin(level.sun.angle),
      depth: 0
    }
  ];

  while (queue.length > 0) {
    const ray = queue.shift();
    if (ray.depth >= MAX_DEPTH) continue;

    let closest = {
      t: MAX_RAY_LENGTH,
      x: ray.ox + ray.dx * MAX_RAY_LENGTH,
      y: ray.oy + ray.dy * MAX_RAY_LENGTH,
      type: 'none'
    };

    for (const wall of allWalls) {
      const hit = intersectRaySegment(ray.ox, ray.oy, ray.dx, ray.dy, wall.x1, wall.y1, wall.x2, wall.y2);
      if (hit && hit.t < closest.t) closest = { ...hit, type: 'wall' };
    }

    for (const mirror of level.mirrors) {
      const seg = getMirrorSegment(mirror);
      const hit = intersectRaySegment(ray.ox, ray.oy, ray.dx, ray.dy, seg.x1, seg.y1, seg.x2, seg.y2);
      if (hit && hit.t < closest.t) closest = { ...hit, type: 'mirror', seg };
    }

    for (const prism of level.prisms || []) {
      const hit = intersectRayCircle(ray.ox, ray.oy, ray.dx, ray.dy, prism.x, prism.y, prism.radius);
      if (hit && hit.t < closest.t) closest = { ...hit, type: 'prism', prism };
    }

    for (const hazard of level.hazards || []) {
      const hit = intersectRayCircle(ray.ox, ray.oy, ray.dx, ray.dy, hazard.x, hazard.y, hazard.radius);
      if (hit && hit.t < closest.t) closest = { ...hit, type: 'hazard', hazard };
    }

    const endX = closest.type === 'prism' ? closest.prism.x : closest.x;
    const endY = closest.type === 'prism' ? closest.prism.y : closest.y;

    for (const brazier of level.braziers) {
      if (segmentHitsCircle(ray.ox, ray.oy, endX, endY, brazier.x, brazier.y, brazier.radius)) {
        brazier.lit = true;
      }
    }

    segments.push({ x1: ray.ox, y1: ray.oy, x2: endX, y2: endY });

    if (closest.type === 'hazard') {
      closest.hazard.hit = true;
      hazardHit = true;
    } else if (closest.type === 'mirror') {
      const sx = closest.seg.x2 - closest.seg.x1;
      const sy = closest.seg.y2 - closest.seg.y1;
      const len = Math.hypot(sx, sy);
      let nx = -sy / len;
      let ny = sx / len;
      if (ray.dx * nx + ray.dy * ny > 0) {
        nx = -nx;
        ny = -ny;
      }
      const dot = ray.dx * nx + ray.dy * ny;
      queue.push({
        ox: closest.x,
        oy: closest.y,
        dx: ray.dx - 2 * dot * nx,
        dy: ray.dy - 2 * dot * ny,
        depth: ray.depth + 1
      });
    } else if (closest.type === 'prism') {
      const prism = closest.prism;
      prism.active = true;
      const baseAngle = Math.atan2(ray.dy, ray.dx);
      const split = prism.splitAngle ?? Math.PI / 4;

      for (const offset of [-split, split]) {
        const a = baseAngle + offset;
        const ndx = Math.cos(a);
        const ndy = Math.sin(a);
        queue.push({
          ox: prism.x + ndx * (prism.radius + 2),
          oy: prism.y + ndy * (prism.radius + 2),
          dx: ndx,
          dy: ndy,
          depth: ray.depth + 1
        });
      }
    }
  }

  return { segments, hazardHit };
}
