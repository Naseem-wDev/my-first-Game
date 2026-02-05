import { LevelManager } from './LevelManager.js';
import { PhysicsEngine } from './PhysicsEngine.js';
import { StorageManager } from './StorageManager.js';

export class GameManager {
  constructor() {
    this.state = 'menu';
    this.levelManager = new LevelManager(this);
    this.physics = new PhysicsEngine(this);
    this.storage = new StorageManager();
    this.ui = null;
    this.currentLevel = 0;
    this.score = 0;
    this.progress = this.storage.loadProgress() || {};
    this.birds = [];
    this.targets = [];
    this.obstacles = [];
  }
  setUIManager(ui) { this.ui = ui; }
  start() { this.ui.showMenu(); }
  startLevel(levelIndex) {
    this.state = 'playing';
    this.currentLevel = levelIndex;
    this.levelManager.loadLevel(levelIndex);
    this.ui.showGame();
  }
  onTargetHit(target) {
    this.score += 100;
    if (this.targets.every(t => t.hit)) {
      this.onLevelComplete(this.score);
    }
  }
  onLevelComplete(score) {
    this.state = 'results';
    this.score = score;
    this.progress[this.currentLevel] = Math.max(this.progress[this.currentLevel] || 0, score);
    this.storage.saveProgress(this.progress);
    this.ui.showResults(score, this.currentLevel);
  }
  nextLevel() { this.startLevel(this.currentLevel + 1); }
}
