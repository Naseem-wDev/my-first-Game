import { GameManager } from './game/GameManager.js';
import { UIManager } from './ui/UIManager.js';

window.onload = () => {
  const gameManager = new GameManager();
  const uiManager = new UIManager(gameManager);
  gameManager.setUIManager(uiManager);
  gameManager.start();
};
