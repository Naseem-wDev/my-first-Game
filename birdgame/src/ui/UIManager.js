export class UIManager {
  constructor(game) { this.game = game; this.canvas = null; this.ctx = null; this.aim = null; }
  showMenu() {
    const container = document.getElementById('game-container');
    container.innerHTML = `<div style='text-align:center;padding:60px 0;'>
      <h1>Bird Fling</h1>
      <button id='startBtn'>Start Game</button>
    </div>`;
    document.getElementById('startBtn').onclick = () => this.game.startLevel(0);
  }
  showGame() {
    const container = document.getElementById('game-container');
    container.innerHTML = '';
    this.canvas = document.createElement('canvas');
    this.canvas.width = 480;
    this.canvas.height = 720;
    this.ctx = this.canvas.getContext('2d');
    container.appendChild(this.canvas);
    this.aim = null;
    this.canvas.onmousedown = (e) => this.startAim(e);
    this.canvas.onmousemove = (e) => this.updateAim(e);
    this.canvas.onmouseup = (e) => this.launch(e);
    requestAnimationFrame(() => this.loop());
  }
  startAim(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.aim = { x0: e.clientX - rect.left, y0: e.clientY - rect.top, x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  updateAim(e) {
    if (!this.aim) return;
    const rect = this.canvas.getBoundingClientRect();
    this.aim.x = e.clientX - rect.left;
    this.aim.y = e.clientY - rect.top;
  }
  launch(e) {
    if (!this.aim) return;
    const dx = this.aim.x0 - this.aim.x;
    const dy = this.aim.y0 - this.aim.y;
    const angle = Math.atan2(dy, dx);
    const power = Math.min(Math.hypot(dx, dy) / 8, 15);
    const bird = this.game.birds.find(b => !b.launched);
    if (bird) {
      this.game.physics.launchBird(bird, angle, power);
    }
    this.aim = null;
  }
  loop() {
    if (this.game.state !== 'playing') return;
    this.game.physics.update();
    this.draw();
    requestAnimationFrame(() => this.loop());
  }
  draw() {
    this.ctx.clearRect(0, 0, 480, 720);
    for (const obs of this.game.obstacles) obs.draw(this.ctx);
    for (const tgt of this.game.targets) tgt.draw(this.ctx);
    for (const bird of this.game.birds) bird.draw(this.ctx);
    // Draw aim line
    if (this.aim) {
      this.ctx.save();
      this.ctx.strokeStyle = '#00b4d8';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.moveTo(this.aim.x0, this.aim.y0);
      this.ctx.lineTo(this.aim.x, this.aim.y);
      this.ctx.stroke();
      this.ctx.restore();
    }
    // HUD
    this.ctx.save();
    this.ctx.fillStyle = '#fff';
    this.ctx.font = '20px Segoe UI, Arial';
    this.ctx.fillText('Score: ' + this.game.score, 20, 40);
    this.ctx.restore();
  }
  showResults(score, level) {
    const container = document.getElementById('game-container');
    container.innerHTML = `<div style='text-align:center;padding:60px 0;'>
      <h2>Level Complete!</h2>
      <p>Score: ${score}</p>
      <button id='nextBtn'>Next Level</button>
      <button id='menuBtn'>Menu</button>
    </div>`;
    document.getElementById('nextBtn').onclick = () => this.game.nextLevel();
    document.getElementById('menuBtn').onclick = () => this.game.start();
  }
}
