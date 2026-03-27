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
  gravity = 0.05;
  friction = 0.92;
  bounce = 0.4;
  magneticForce = 0.04;
  cohesion = 0.08;
  width: number;
  height: number;
  mouseX: number;
  mouseY: number;
  mouseRadius = 300;
  mouseRepel = false;
  cursorFollow = 1.2;

  constructor(width: number, height: number, count: number = 250) {
    this.width = width;
    this.height = height;
    this.mouseX = width / 2;
    this.mouseY = height / 2;

    for (let i = 0; i < count; i++) {
      const hue = 45 + Math.random() * 25;
      this.particles.push({
        x: width / 2 + (Math.random() - 0.5) * 200,
        y: height / 2 + (Math.random() - 0.5) * 200,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
        ax: 0,
        ay: 0,
        radius: 6 + Math.random() * 12,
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

    // Mouse interaction — strong cursor following
    for (const p of this.particles) {
      const dx = this.mouseX - p.x;
      const dy = this.mouseY - p.y;
      const distSq = dx * dx + dy * dy;
      const maxDistSq = this.mouseRadius * this.mouseRadius;

      if (distSq > 1) {
        const dist = Math.sqrt(distSq);
        
        if (dist < this.mouseRadius) {
          const nx = dx / dist;
          const ny = dy / dist;
          
          // Strong attraction to cursor
          const proximity = 1 - dist / this.mouseRadius;
          const force = proximity * this.cursorFollow;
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
    // Draw particles (back to front for depth)
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);

      // Larger, softer glow
      ctx.fillStyle = `hsla(${p.hue}, 85%, 60%, 0.35)`;
      ctx.shadowColor = `rgba(243, 208, 102, 0.5)`;
      ctx.shadowBlur = p.radius * 3;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Slightly brighter core
      ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, 0.6)`;
      ctx.shadowColor = "transparent";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 0.7, 0, Math.PI * 2);
      ctx.fill();

      // Bright center
      ctx.fillStyle = `hsla(${p.hue}, 100%, 85%, 0.8)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowColor = "transparent";
  }
}
