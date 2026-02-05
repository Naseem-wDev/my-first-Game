export class Bird {
  constructor(x, y, type = 'basic') {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.physics = false;
    this.type = type;
    this.radius = 18;
    this.launched = false;
  }
  draw(ctx) {
    ctx.save();
    ctx.fillStyle = '#ffbe0b';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f7b801';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
}
