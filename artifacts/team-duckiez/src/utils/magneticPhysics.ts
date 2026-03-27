export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  radius: number;
  mass: number;
  hue: number;
}

export class MagneticPhysics {
  particles: Particle[] = [];
  gravity = 0.2;
  friction = 0.98;
  bounce = 0.6;
  magneticForce = 0.08;
  cohesion = 0.15;
  width: number;
  height: number;
  mouseX: number = 0;
  mouseY: number = 0;
  mouseRadius = 150;
  mouseRepel = false;

  constructor(width: number, height: number, count: number = 80) {
    this.width = width;
    this.height = height;

    for (let i = 0; i < count; i++) {
      const hue = 45 + Math.random() * 20; // Gold-orange range
      this.particles.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 2,
        ax: 0,
        ay: 0,
        radius: 3 + Math.random() * 5,
        mass: 1,
        hue,
      });
    }
  }

  setMouse(x: number, y: number) {
    this.mouseX = x;
    this.mouseY = y;
  }

  setMouseRepel(repel: boolean) {
    this.mouseRepel = repel;
  }

  update() {
    // Reset accelerations
    for (const p of this.particles) {
      p.ax = 0;
      p.ay = 0;
    }

    // Apply gravity
    for (const p of this.particles) {
      p.ay += this.gravity;
    }

    // Magnetic attraction to nearby particles (cohesion)
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const p1 = this.particles[i];
        const p2 = this.particles[j];

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const distSq = dx * dx + dy * dy;
        const maxDist = 200;
        const maxDistSq = maxDist * maxDist;

        if (distSq < maxDistSq && distSq > 0.1) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const ny = dy / dist;

          // Magnetic attraction (weak)
          const attractionForce = this.magneticForce * (1 - dist / maxDist);
          p1.ax += nx * attractionForce * 0.5;
          p1.ay += ny * attractionForce * 0.5;
          p2.ax -= nx * attractionForce * 0.5;
          p2.ay -= ny * attractionForce * 0.5;

          // Collision resolution
          const minDist = p1.radius + p2.radius;
          if (dist < minDist) {
            const overlap = minDist - dist;
            const pushX = (nx * overlap) / 2;
            const pushY = (ny * overlap) / 2;
            p1.x -= pushX;
            p1.y -= pushY;
            p2.x += pushX;
            p2.y += pushY;

            // Bounce velocity
            const dvx = p2.vx - p1.vx;
            const dvy = p2.vy - p1.vy;
            const dvn = dvx * nx + dvy * ny;
            if (dvn < 0) {
              p1.vx += nx * dvn * 0.5;
              p1.vy += ny * dvn * 0.5;
              p2.vx -= nx * dvn * 0.5;
              p2.vy -= ny * dvn * 0.5;
            }
          }
        }
      }
    }

    // Mouse interaction
    for (const p of this.particles) {
      const dx = this.mouseX - p.x;
      const dy = this.mouseY - p.y;
      const distSq = dx * dx + dy * dy;

      if (distSq < this.mouseRadius * this.mouseRadius && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const nx = dx / dist;
        const ny = dy / dist;

        if (this.mouseRepel) {
          // Repel from mouse
          const force = Math.max(0, 1 - dist / this.mouseRadius) * 0.5;
          p.ax -= nx * force;
          p.ay -= ny * force;
        } else {
          // Attract to mouse
          const force = Math.max(0, 1 - dist / this.mouseRadius) * 0.15;
          p.ax += nx * force;
          p.ay += ny * force;
        }
      }
    }

    // Update velocity and position
    for (const p of this.particles) {
      p.vx += p.ax;
      p.vy += p.ay;

      // Apply damping
      p.vx *= this.friction;
      p.vy *= this.friction;

      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Boundary constraints
      if (p.x - p.radius < 0) {
        p.x = p.radius;
        p.vx *= -this.bounce;
      }
      if (p.x + p.radius > this.width) {
        p.x = this.width - p.radius;
        p.vx *= -this.bounce;
      }
      if (p.y - p.radius < 0) {
        p.y = p.radius;
        p.vy *= -this.bounce;
      }
      if (p.y + p.radius > this.height) {
        p.y = this.height - p.radius;
        p.vy *= -this.bounce;
        p.vx *= 0.92;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Draw connecting lines
    ctx.strokeStyle = "rgba(243, 208, 102, 0.15)";
    ctx.lineWidth = 0.5;

    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];
      for (let j = i + 1; j < Math.min(i + 8, this.particles.length); j++) {
        const p2 = this.particles[j];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.25;
          ctx.strokeStyle = `rgba(243, 208, 102, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    for (const p of this.particles) {
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      const brightness = Math.min(100, 55 + speed * 10);

      ctx.fillStyle = `hsl(${p.hue}, 100%, ${brightness}%)`;
      ctx.shadowColor = `rgba(243, 208, 102, 0.8)`;
      ctx.shadowBlur = p.radius * 2.5;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Inner glow
      ctx.fillStyle = `hsla(${p.hue}, 100%, 80%, 0.5)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowColor = "transparent";
  }
}
