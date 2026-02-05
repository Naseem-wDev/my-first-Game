import { Bird } from './Bird.js';
import { Obstacle, Target } from './Entities.js';

export class LevelManager {
  constructor(game) { this.game = game; }
  loadLevel(index) {
    // Example: simple level
    this.game.physics.entities = [];
    this.game.birds = [new Bird(80, 600)];
    this.game.targets = [new Target(400, 600, 24)];
    this.game.obstacles = [new Obstacle(250, 650, 40, 40)];
    this.game.physics.entities.push(...this.game.birds, ...this.game.obstacles, ...this.game.targets);
  }
}
