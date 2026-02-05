export class Obstacle {
  constructor(x, y, w, h) {
    this.x = x; this.y = y; this.w = w; this.h = h;
  }
  draw(ctx) {
    ctx.save();
    ctx.fillStyle = '#393e46';
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.restore();
  }
}

export class Target {
  constructor(x, y, r = 20) {
    this.x = x; this.y = y; this.r = r; this.hit = false;
  }
  draw(ctx) {
    ctx.save();
    ctx.fillStyle = this.hit ? '#43aa8b' : '#f94144';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
