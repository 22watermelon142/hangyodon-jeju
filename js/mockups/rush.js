import { FOODS, getMood, renderHangyodonSVG } from '../hangyodon.js';
import { sfx } from '../sound.js';
import { showGiftModal } from '../gift.js';

const SPAWN_POOL = [
  FOODS.buldak,
  FOODS.hotpotBeef,
  FOODS.tteokbokki,
  FOODS.dumpling,
  FOODS.fishball,
  FOODS.goldenChili,
  FOODS.iceCube
];

export function mountRushMockup(root) {
  let happiness = 0;
  let caught = 0;
  let running = false;
  let giftShown = false;
  let playerX = 50; // percentage 8..92
  let keys = { left: false, right: false };
  let drops = [];
  let lastFrame = 0;
  let spawnTimer = 0;
  let rafId = null;
  let lastRenderedMood = -1;

  root.innerHTML = `
    <section class="mockup-rush">
      <div class="rush-layout">
        <div class="rush-hud">
          <div class="meter-card">
            <div class="meter-top">
              <span>🍜 Buldak Rush Bliss: <strong id="r-pct">0%</strong></span>
              <span class="mood-pill" id="r-mood">🥺 Ready to Catch!</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill" id="r-fill"></div>
            </div>
          </div>
          <div class="rush-stats">
            <div class="stat-chip">🌶️ <span id="r-caught">0</span></div>
            <button class="secondary-btn" id="r-reset" style="padding:8px 12px;">↺</button>
          </div>
        </div>

        <div class="rush-arena" id="r-arena">
          <div class="rush-player" id="r-player" style="left: 50%;"></div>

          <div class="rush-overlay" id="r-overlay">
            <h2>🍜 Buldak Rush!</h2>
            <p>
              Slide Hangyodon left &amp; right (mouse, touch, or ◀ ▶ keys) to catch falling
              <strong>Buldak noodles &amp; Hot Pot bites</strong> — dodge the plain ice cubes!
            </p>
            <button class="primary-btn" id="r-start" type="button">Start Feast! 🌶️</button>
          </div>
        </div>
      </div>
    </section>
  `;

  const arenaEl = root.querySelector('#r-arena');
  const playerEl = root.querySelector('#r-player');
  const overlayEl = root.querySelector('#r-overlay');
  const startBtn = root.querySelector('#r-start');
  const resetBtn = root.querySelector('#r-reset');
  const pctEl = root.querySelector('#r-pct');
  const moodEl = root.querySelector('#r-mood');
  const fillEl = root.querySelector('#r-fill');
  const caughtEl = root.querySelector('#r-caught');

  function renderPlayer(chomping = false) {
    const mood = getMood(happiness);
    lastRenderedMood = mood.level;
    playerEl.innerHTML = renderHangyodonSVG({
      happiness,
      mouthOpen: running && !chomping,
      chomping,
      withSayuri: false
    });
  }

  function updateHUD() {
    const mood = getMood(happiness);
    pctEl.textContent = `${happiness}%`;
    moodEl.textContent = `${mood.emoji} ${mood.label}`;
    fillEl.style.width = `${happiness}%`;
    caughtEl.textContent = String(caught);
    arenaEl.classList.toggle('fever', happiness >= 75);
    document.body.classList.toggle('fever-bg', happiness >= 75);
    if (mood.level !== lastRenderedMood) {
      renderPlayer(false);
    }
  }

  function spawnPop(xPct, yPx, text, color) {
    const pop = document.createElement('div');
    pop.className = 'float-pop';
    pop.textContent = text;
    pop.style.color = color;
    pop.style.left = `${xPct}%`;
    pop.style.top = `${yPx}px`;
    arenaEl.appendChild(pop);
    setTimeout(() => pop.remove(), 880);
  }

  function spawnDrop() {
    // Weighted pick: mostly spicy, occasionally iceCube
    const roll = Math.random();
    let food;
    if (roll < 0.17) {
      food = FOODS.iceCube;
    } else if (roll < 0.27) {
      food = FOODS.goldenChili;
    } else {
      const spicyList = SPAWN_POOL.slice(0, 5);
      food = spicyList[Math.floor(Math.random() * spicyList.length)];
    }

    const el = document.createElement('div');
    el.className = 'rush-drop';
    el.innerHTML = food.svg;

    const x = 10 + Math.random() * 80;
    const speed = 135 + Math.random() * 95 + (happiness >= 75 ? 45 : 0);
    el.style.left = `${x}%`;
    el.style.top = `-24px`;
    arenaEl.appendChild(el);

    drops.push({ food, x, y: -24, speed, el });
  }

  function clearDrops() {
    drops.forEach((d) => d.el.remove());
    drops = [];
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    // Keyboard movement
    const moveSpeed = 72; // % per second
    if (keys.left) playerX = Math.max(8, playerX - moveSpeed * dt);
    if (keys.right) playerX = Math.min(92, playerX + moveSpeed * dt);
    playerEl.style.left = `${playerX}%`;

    // Spawn drops
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnDrop();
      spawnTimer = happiness >= 75 ? 0.52 : 0.72;
    }

    const arenaH = arenaEl.clientHeight;
    const arenaW = arenaEl.clientWidth;
    const playerPxX = (playerX / 100) * arenaW;
    const catchY = arenaH - 86;

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.y += d.speed * dt;
      d.el.style.top = `${d.y}px`;

      const dropPxX = (d.x / 100) * arenaW;
      const hitX = Math.abs(dropPxX - playerPxX) < 58;
      const hitY = d.y >= catchY - 22 && d.y <= catchY + 42;

      if (hitX && hitY) {
        const isIce = d.food.id === 'iceCube';
        const delta = isIce ? d.food.points : Math.max(8, Math.round(d.food.points * 0.75));
        happiness = Math.max(0, Math.min(100, happiness + delta));
        if (!isIce) {
          caught += 1;
          sfx.playChomp(Math.floor(happiness / 25));
          spawnPop(d.x, d.y, `+${delta}% 🌶️`, '#e63946');
          renderPlayer(true);
          setTimeout(() => {
            if (running) renderPlayer(false);
          }, 220);
        } else {
          sfx.playOops();
          spawnPop(d.x, d.y, `${delta}% ❄️`, '#0077b6');
        }

        d.el.remove();
        drops.splice(i, 1);
        updateHUD();

        if (happiness >= 100 && !giftShown) {
          giftShown = true;
          running = false;
          setTimeout(() => showGiftModal({ onReplay: resetAndStart }), 500);
          return;
        }
        continue;
      }

      if (d.y > arenaH + 36) {
        d.el.remove();
        drops.splice(i, 1);
      }
    }

    rafId = requestAnimationFrame(loop);
  }

  function start() {
    running = true;
    overlayEl.classList.add('hidden');
    lastFrame = performance.now();
    spawnTimer = 0.25;
    renderPlayer(false);
    rafId = requestAnimationFrame(loop);
  }

  function reset() {
    running = false;
    cancelAnimationFrame(rafId);
    clearDrops();
    happiness = 0;
    caught = 0;
    giftShown = false;
    playerX = 50;
    playerEl.style.left = '50%';
    overlayEl.classList.remove('hidden');
    renderPlayer(false);
    updateHUD();
  }

  function resetAndStart() {
    reset();
    start();
  }

  // Pointer (mouse & touch) controls
  const onPointerMove = (e) => {
    if (!running) return;
    const rect = arenaEl.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * 100;
    playerX = Math.max(8, Math.min(92, rel));
    playerEl.style.left = `${playerX}%`;
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
  };
  const onKeyUp = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  };

  arenaEl.addEventListener('pointermove', onPointerMove);
  arenaEl.addEventListener('pointerdown', onPointerMove);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  startBtn.addEventListener('click', start);
  resetBtn.addEventListener('click', reset);

  renderPlayer(false);
  updateHUD();

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    clearDrops();
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}
