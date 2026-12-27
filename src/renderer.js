import { getMirrorSegment, getMovingWallSegment } from '../engine/raycaster.js';

export function renderGame(ctx, level, segments, hoveredMirror, timeRatio, particles, timeNow, hazardHit = false) {
  const { width, height } = ctx.canvas;
  const timeSec = timeNow * 0.001;

  // Dynamic sunset sky/courtyard tint
  const grad = ctx.createRadialGradient(level.sun.x, level.sun.y, 20, width / 2, height / 2, 700);
  const warmR = Math.floor(32 + 48 * timeRatio);
  const warmG = Math.floor(20 + 22 * timeRatio);
  const warmB = Math.floor(14 + 10 * timeRatio);
  grad.addColorStop(0, `rgb(${warmR + 18}, ${warmG + 10}, ${warmB})`);
  grad.addColorStop(1, `rgb(${Math.floor(warmR * 0.55)}, ${Math.floor(warmG * 0.55)}, ${warmB})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle Inca stone floor grid
  ctx.strokeStyle = 'rgba(212, 163, 89, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 45) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 45) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Static stone walls
  for (const wall of level.walls) {
    ctx.lineCap = 'square';
    ctx.strokeStyle = '#3d2c22';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(wall.x1, wall.y1);
    ctx.lineTo(wall.x2, wall.y2);
    ctx.stroke();

    ctx.strokeStyle = '#7d6352';
    ctx.lineWidth = 8;
    ctx.stroke();
  }

  // Moving Stone Gates + Track Rails
  for (const mw of level.movingWalls || []) {
    // Draw subtle slide track
    ctx.save();
    ctx.strokeStyle = 'rgba(212, 163, 89, 0.2)';
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 2;
    const midX = (mw.x1 + mw.x2) / 2;
    const midY = (mw.y1 + mw.y2) / 2;
    ctx.beginPath();
    ctx.moveTo(midX - mw.dx, midY - mw.dy);
    ctx.lineTo(midX + mw.dx, midY + mw.dy);
    ctx.stroke();
    ctx.restore();

    const seg = getMovingWallSegment(mw, timeSec);
    ctx.lineCap = 'square';
    ctx.strokeStyle = '#4a2b18';
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(seg.x1, seg.y1);
    ctx.lineTo(seg.x2, seg.y2);
    ctx.stroke();

    ctx.strokeStyle = '#b57b45';
    ctx.lineWidth = 7;
    ctx.stroke();
  }

  // Sunbeam segments (outer glow + bright core)
  ctx.save();
  ctx.lineCap = 'round';
  for (const s of segments) {
    ctx.strokeStyle = hazardHit ? 'rgba(255, 80, 120, 0.35)' : 'rgba(255, 195, 45, 0.28)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(s.x1, s.y1);
    ctx.lineTo(s.x2, s.y2);
    ctx.stroke();

    ctx.strokeStyle = hazardHit ? '#ffd6e0' : '#fff5bd';
    ctx.lineWidth = 3.2;
    ctx.stroke();
  }
  ctx.restore();

  // Sun source (Inti emblem with gentle pulse)
  const pulse = 1 + Math.sin(timeNow * 0.004) * 0.08;
  ctx.save();
  ctx.translate(level.sun.x, level.sun.y);
  const sunGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 34 * pulse);
  sunGlow.addColorStop(0, '#fff7cc');
  sunGlow.addColorStop(0.5, '#ffb703');
  sunGlow.addColorStop(1, 'rgba(255, 183, 3, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 34 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Obsidian Orbs (Hazards)
  for (const h of level.hazards || []) {
    const hPulse = 1 + Math.sin(timeNow * 0.007) * 0.1;
    const aura = ctx.createRadialGradient(h.x, h.y, 4, h.x, h.y, h.radius * 2.1 * hPulse);
    aura.addColorStop(0, h.hit ? 'rgba(255, 45, 85, 0.85)' : 'rgba(140, 40, 210, 0.55)');
    aura.addColorStop(1, 'rgba(90, 20, 140, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.radius * 2.1 * hPulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(h.x, h.y, h.radius, 0, Math.PI * 2);
    ctx.fillStyle = h.hit ? '#5c0b24' : '#1b0d26';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = h.hit ? '#ff4d6d' : '#b565f7';
    ctx.stroke();
  }

  // Crystal Prisms
  for (const p of level.prisms || []) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(timeNow * 0.0008);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const px = Math.cos(a) * p.radius;
      const py = Math.sin(a) * p.radius;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = p.active ? 'rgba(130, 235, 255, 0.85)' : 'rgba(90, 175, 210, 0.45)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = p.active ? '#ffffff' : '#8ecae6';
    ctx.stroke();
    ctx.restore();
  }

  // Ceremonial Braziers
  for (const b of level.braziers) {
    if (b.lit) {
      const glow = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.radius * 2.1);
      glow.addColorStop(0, 'rgba(255, 160, 30, 0.7)');
      glow.addColorStop(1, 'rgba(255, 90, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius * 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = b.lit ? '#ff7b00' : '#33221a';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = b.lit ? '#ffe082' : '#8c5a2b';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = b.lit ? '#fff3b0' : '#1f140f';
    ctx.fill();
  }

  // Mirrors (Movable Bronze vs. Locked Silver-Stone)
  for (const mirror of level.mirrors) {
    const seg = getMirrorSegment(mirror);
    const isHovered = mirror === hoveredMirror && !mirror.locked;

    if (isHovered) {
      ctx.beginPath();
      ctx.arc(mirror.x, mirror.y, mirror.length / 2 + 10, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 215, 100, 0.4)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.lineCap = 'round';
    if (mirror.locked) {
      ctx.strokeStyle = '#9aa8b8';
      ctx.lineWidth = 8;
    } else {
      ctx.strokeStyle = isHovered ? '#fff0a6' : '#d4a359';
      ctx.lineWidth = 8;
    }
    ctx.beginPath();
    ctx.moveTo(seg.x1, seg.y1);
    ctx.lineTo(seg.x2, seg.y2);
    ctx.stroke();

    // Center pivot gem (square bolt for locked, circle gem for movable)
    if (mirror.locked) {
      ctx.fillStyle = '#3c4856';
      ctx.strokeStyle = '#dce4ec';
      ctx.lineWidth = 1.5;
      ctx.fillRect(mirror.x - 5, mirror.y - 5, 10, 10);
      ctx.strokeRect(mirror.x - 5, mirror.y - 5, 10, 10);
    } else {
      ctx.fillStyle = isHovered ? '#ffffff' : '#6e4119';
      ctx.beginPath();
      ctx.arc(mirror.x, mirror.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  particles.render(ctx);

  // Red warning border pulse when hitting an Obsidian Orb
  if (hazardHit) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 50, 90, 0.65)';
    ctx.lineWidth = 10;
    ctx.strokeRect(0, 0, width, height);
    ctx.restore();
  }
}
