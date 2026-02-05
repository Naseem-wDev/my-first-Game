// Flappy Bird Clone - Core Game Logic
// Author: GitHub Copilot

const GAME_WIDTH = 360;
const GAME_HEIGHT = 640;
const GRAVITY = 0.5;
const FLAP = -8;
const PIPE_WIDTH = 60;
const PIPE_GAP = 160;
const PIPE_SPEED = 2.5;


let canvas, ctx;
let gameState = 'start'; // start, playing, gameover
let bird, pipes, score, highScore, lives, wingUp;

function init() {
  const container = document.getElementById('game-container');
  container.innerHTML = '';
  canvas = document.createElement('canvas');
  canvas.width = GAME_WIDTH;
  canvas.height = GAME_HEIGHT;
  ctx = canvas.getContext('2d');
  container.appendChild(canvas);
  highScore = Number(localStorage.getItem('flappyHighScore') || 0);
  resetGame();
  draw();
  window.addEventListener('keydown', handleKey);
  canvas.addEventListener('touchstart', handleTouch);
  setInterval(() => { wingUp = !wingUp; }, 120); // Animate wings
}

function resetGame() {
  bird = { x: 80, y: GAME_HEIGHT/2, vy: 0, r: 20 };
  pipes = [];
  score = 0;
  lives = 10;
  wingUp = true;
  // Add initial pipes
  for (let i = 0; i < 3; i++) {
    addPipe(GAME_WIDTH + i * 180);
  }
}

function addPipe(x) {
  const top = Math.random() * (GAME_HEIGHT - PIPE_GAP - 120) + 40;
  pipes.push({ x, top });
}

function handleKey(e) {
  if (gameState === 'playing') {
    if (e.key === ' ' || e.key === 'ArrowUp') flap();
  } else if (gameState === 'start' || gameState === 'gameover') {
    if (e.key === ' ' || e.key === 'Enter') startGame();
  }
}

function handleTouch(e) {
  if (gameState === 'playing') {
    flap();
  } else if (gameState === 'start' || gameState === 'gameover') {
    startGame();
  }
}

function startGame() {
  gameState = 'playing';
  resetGame();
  requestAnimationFrame(gameLoop);
}

function gameOver() {
  gameState = 'gameover';
  if (score > highScore) {
    highScore = score;
    localStorage.setItem('flappyHighScore', highScore);
  }
  draw();
}

function flap() {
  bird.vy = FLAP;
}

function gameLoop() {
  if (gameState !== 'playing') return;
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

function update() {
  // Bird physics
  bird.vy += GRAVITY;
  bird.y += bird.vy;
  // Pipes movement
  for (let pipe of pipes) pipe.x -= PIPE_SPEED;
  // Add new pipe
  if (pipes[0].x < -PIPE_WIDTH) {
    pipes.shift();
    addPipe(pipes[pipes.length-1].x + 180);
    score++;
  }
  // Collision
  let hit = false;
  for (let pipe of pipes) {
    // Top pipe
    if (
      bird.x + bird.r > pipe.x &&
      bird.x - bird.r < pipe.x + PIPE_WIDTH &&
      bird.y - bird.r < pipe.top
    ) {
      hit = true;
    }
    // Bottom pipe
    if (
      bird.x + bird.r > pipe.x &&
      bird.x - bird.r < pipe.x + PIPE_WIDTH &&
      bird.y + bird.r > pipe.top + PIPE_GAP
    ) {
      hit = true;
    }
  }
  // Ground/ceiling
  if (bird.y + bird.r > GAME_HEIGHT || bird.y - bird.r < 0) {
    hit = true;
  }
  if (hit) {
    lives--;
    if (lives <= 0) {
      gameOver();
      return;
    } else {
      // Reset bird position and velocity for next life
      bird.y = GAME_HEIGHT/2;
      bird.vy = 0;
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  // Background
  ctx.fillStyle = '#70c1b3';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  // Pipes
  ctx.fillStyle = '#2d3142';
  for (let pipe of pipes) {
    ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.top);
    ctx.fillRect(pipe.x, pipe.top + PIPE_GAP, PIPE_WIDTH, GAME_HEIGHT - pipe.top - PIPE_GAP);
  }
  // Bird (draw as flapping bird)
  drawBird(bird.x, bird.y, bird.r, wingUp);
  // HUD
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 28px Segoe UI, Arial';
  ctx.textAlign = 'center';
  ctx.fillText(score, GAME_WIDTH/2, 60);
  ctx.font = '16px Segoe UI, Arial';
  ctx.textAlign = 'left';
  ctx.fillText('High: ' + highScore, GAME_WIDTH - 100, 36);
  ctx.fillText('Lives: ' + lives, 16, 36);
  // State overlays
  ctx.textAlign = 'center';
  if (gameState === 'start') {
    ctx.fillStyle = 'rgba(45,49,66,0.85)';
    ctx.fillRect(0,0,GAME_WIDTH,GAME_HEIGHT);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 32px Segoe UI, Arial';
    ctx.fillText('Flappy Bird', GAME_WIDTH/2, 180);
    ctx.font = '20px Segoe UI, Arial';
    ctx.fillText('Tap or Space/Up to flap', GAME_WIDTH/2, 220);
    ctx.font = '16px Segoe UI, Arial';
    ctx.fillText('Press Space/Enter to start', GAME_WIDTH/2, 260);
  } else if (gameState === 'gameover') {
    ctx.fillStyle = 'rgba(45,49,66,0.85)';
    ctx.fillRect(0,0,GAME_WIDTH,GAME_HEIGHT);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 32px Segoe UI, Arial';
    ctx.fillText('Game Over', GAME_WIDTH/2, 200);
    ctx.font = '20px Segoe UI, Arial';
    ctx.fillText('Score: ' + score, GAME_WIDTH/2, 240);
    ctx.fillText('High: ' + highScore, GAME_WIDTH/2, 270);
    ctx.font = '16px Segoe UI, Arial';
    ctx.fillText('Press Space/Enter to restart', GAME_WIDTH/2, 320);
  }
  ctx.textAlign = 'left';
}

// Draw a simple flapping bird
function drawBird(x, y, r, wingUp) {
  ctx.save();
  ctx.shadowColor = '#fff';
  ctx.shadowBlur = 10;
  // Body
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(wingUp ? -0.5 : 0.5);
  ctx.fillStyle = '#f7b801';
  ctx.beginPath();
  ctx.ellipse(-r/2, 0, r/2, r/3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Eye
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(x + r/3, y - r/5, r/6, 0, Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(x + r/3, y - r/5, r/12, 0, Math.PI*2);
  ctx.fill();
  // Beak
  ctx.fillStyle = '#ff9f1c';
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + r + 10, y - 5);
  ctx.lineTo(x + r + 10, y + 5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

window.onload = init;
