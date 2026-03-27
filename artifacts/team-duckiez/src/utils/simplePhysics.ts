export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export class SimplePhysics {
  balls: Ball[] = [];
  gravity = 0.5;
  friction = 0.98;
  bounce = 0.7;
  width: number;
  height: number;

  constructor(width: number, height: number, count: number = 50) {
    this.width = width;
    this.height = height;

    for (let i = 0; i < count; i++) {
      this.balls.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.3,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 2,
        radius: 4 + Math.random() * 6,
      });
    }
  }

  update() {
    for (const ball of this.balls) {
      // Apply gravity
      ball.vy += this.gravity;

      // Apply velocity
      ball.x += ball.vx;
      ball.y += ball.vy;

      // Apply friction
      ball.vx *= this.friction;
      ball.vy *= this.friction;

      // Wall collisions
      if (ball.x - ball.radius < 0) {
        ball.x = ball.radius;
        ball.vx *= -this.bounce;
      }
      if (ball.x + ball.radius > this.width) {
        ball.x = this.width - ball.radius;
        ball.vx *= -this.bounce;
      }

      // Floor collision
      if (ball.y + ball.radius > this.height) {
        ball.y = this.height - ball.radius;
        ball.vy *= -this.bounce;
        ball.vx *= 0.95; // Extra friction on ground
      }

      // Ceiling collision
      if (ball.y - ball.radius < 0) {
        ball.y = ball.radius;
        ball.vy *= -this.bounce;
      }
    }

    // Basic collision between balls
    for (let i = 0; i < this.balls.length; i++) {
      for (let j = i + 1; j < this.balls.length; j++) {
        const b1 = this.balls[i];
        const b2 = this.balls[j];

        const dx = b2.x - b1.x;
        const dy = b2.y - b1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = b1.radius + b2.radius;

        if (dist < minDist) {
          const angle = Math.atan2(dy, dx);
          const sin = Math.sin(angle);
          const cos = Math.cos(angle);

          // Normalize to touching distance
          const overlap = minDist - dist;
          b1.x -= (overlap / 2) * cos;
          b1.y -= (overlap / 2) * sin;
          b2.x += (overlap / 2) * cos;
          b2.y += (overlap / 2) * sin;

          // Exchange velocity along collision normal
          const vx1 = b1.vx * cos + b1.vy * sin;
          const vy1 = b1.vy * cos - b1.vx * sin;
          const vx2 = b2.vx * cos + b2.vy * sin;
          const vy2 = b2.vy * cos - b2.vx * sin;

          b1.vx = vx2 * cos - vy1 * sin;
          b1.vy = vy1 * cos + vx2 * sin;
          b2.vx = vx1 * cos - vy2 * sin;
          b2.vy = vy2 * cos + vx1 * sin;
        }
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    for (const ball of this.balls) {
      const hue = (Math.atan2(ball.vy, ball.vx) * 180) / Math.PI + 180;
      const saturation = Math.min(100, 40 + Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy) * 5);

      ctx.fillStyle = `hsla(45, 100%, 60%, ${0.6 + Math.random() * 0.2})`;
      ctx.shadowColor = `rgba(243, 208, 102, 0.6)`;
      ctx.shadowBlur = ball.radius * 1.5;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowColor = "transparent";
  }
}
