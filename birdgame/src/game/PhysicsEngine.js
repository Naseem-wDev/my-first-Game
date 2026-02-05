export class PhysicsEngine {
  constructor(game) {
    this.game = game;
    this.gravity = 0.7;
    this.entities = [];
  }
  addEntity(entity) { this.entities.push(entity); }
  update() {
    for (const entity of this.entities) {
      if (entity.physics) {
        entity.vy += this.gravity;
        entity.x += entity.vx;
        entity.y += entity.vy;
      }
    }
    // Collision
    for (const bird of this.game.birds) {
      if (!bird.launched) continue;
      for (const target of this.game.targets) {
        if (!target.hit && Math.hypot(bird.x - target.x, bird.y - target.y) < bird.radius + target.r) {
          target.hit = true;
          this.game.onTargetHit(target);
        }
      }
    }
  }
  launchBird(bird, angle, power) {
    bird.vx = Math.cos(angle) * power;
    bird.vy = Math.sin(angle) * power;
    bird.physics = true;
    bird.launched = true;
    this.addEntity(bird);
  }
}
