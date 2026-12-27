export class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  spawnEmber(x, y, burst = false) {
    const count = burst ? 18 : 1;
    for (let i = 0; i < count; i++) {
      const angle = burst ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 1.1;
      const speed = burst ? 40 + Math.random() * 90 : 18 + Math.random() * 32;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.5 + Math.random() * 0.6,
        maxLife: 1.1,
        size: burst ? 2.5 + Math.random() * 3 : 1.5 + Math.random() * 2.5,
        color: Math.random() > 0.4 ? '#ffd166' : '#ff6b00'
      });
    }
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  render(ctx) {
    ctx.save();
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  clear() {
    this.particles = [];
  }
}
