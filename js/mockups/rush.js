import { FOODS, MAX_HAPPINESS, getMood, renderHangyodonSVG } from '../hangyodon.js';
import { sfx } from '../sound.js';
import { showGiftModal } from '../gift.js';

const SPICY_DROPS = [
  FOODS.buldak,
  FOODS.hotpotBeef,
  FOODS.tteokbokki,
  FOODS.dumpling,
  FOODS.fishball
];

export function mountRushMockup(root) {
  let happiness = 0;
  let caught = 0;
  let streak = 0;
  let running = false;
  let giftShown = false;
  let playerX = 50; // percentage 8..92
  let prevPlayerX = 50;
  let keys = { left: false, right: false };
  let drops = [];
  let lastFrame = 0;
  let spawnTimer = 0;
  let rafId = null;
  let bubbleTimer = null;
  let chompTimer = null;

  let lastRenderedMood = -1;
  let lastMouthOpen = false;
  let isChomping = false;

  root.innerHTML = `
    <section class="mockup-rush">
      <div class="rush-layout">
        <div class="rush-hud">
          <div class="meter-card">
            <div class="meter-top">
              <span>🍜 Hangyodon's Happiness: <strong id="r-pct">0%</strong> <small style="opacity:0.65;">/ ${MAX_HAPPINESS}%</small></span>
              <span class="mood-pill" id="r-mood">🥺 Ready to Catch!</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill" id="r-fill"></div>
            </div>
          </div>
          <div class="rush-stats">
            <div class="stat-chip" id="r-streak-chip">🔥 <span id="r-streak">0</span>x</div>
            <div class="stat-chip">🌶️ <span id="r-caught">0</span></div>
            <button class="secondary-btn" id="r-reset" style="padding:8px 12px;" title="Restart">↺</button>
          </div>
        </div>

        <div class="rush-arena" id="r-arena">
          <div class="rush-player" id="r-player" style="left: 50%;">
            <div class="rush-player-bubble" id="r-bubble">YUM!! 🌶️</div>
            <div id="r-char-svg"></div>
          </div>

          <div class="rush-overlay" id="r-overlay">
            <div class="start-card">
              <div class="gift-ribbon">✨ HAPPY HOLIDAYS! ✨</div>
              <div class="start-hangyodon" id="r-start-char"></div>
              <h2 class="kr-title">🏝️ 한교동 in 제주도 🌶️</h2>
              <p class="start-msg">
                Help Hangyodon reach <strong>817% spicy happiness!</strong><br />
                Slide or use ◀ ▶ to catch spicy food — dodge the ice cubes!
              </p>
              <button class="primary-btn" id="r-start" type="button">Start Catching! 🌶️</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const arenaEl = root.querySelector('#r-arena');
  const playerEl = root.querySelector('#r-player');
  const charSvgEl = root.querySelector('#r-char-svg');
  const startCharEl = root.querySelector('#r-start-char');
  const bubbleEl = root.querySelector('#r-bubble');
  const overlayEl = root.querySelector('#r-overlay');
  const startBtn = root.querySelector('#r-start');
  const resetBtn = root.querySelector('#r-reset');
  const pctEl = root.querySelector('#r-pct');
  const moodEl = root.querySelector('#r-mood');
  const fillEl = root.querySelector('#r-fill');
  const caughtEl = root.querySelector('#r-caught');
  const streakEl = root.querySelector('#r-streak');
  const streakChipEl = root.querySelector('#r-streak-chip');

  function renderPlayer(mouthOpen = false, chomping = false) {
    const mood = getMood(happiness);
    lastRenderedMood = mood.level;
    lastMouthOpen = mouthOpen;
    charSvgEl.innerHTML = renderHangyodonSVG({
      happiness,
      mouthOpen,
      chomping,
      withSayuri: streak >= 3 || happiness >= MAX_HAPPINESS * 0.5
    });
  }

  function showBubble(text) {
    bubbleEl.textContent = text;
    bubbleEl.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubbleEl.classList.remove('show'), 950);
  }

  function updateHUD() {
    const mood = getMood(happiness);
    const fillPct = Math.min(100, (happiness / MAX_HAPPINESS) * 100);
    const isFever = happiness >= MAX_HAPPINESS * 0.75;
    pctEl.textContent = `${happiness}%`;
    moodEl.textContent = `${mood.emoji} ${mood.label}`;
    fillEl.style.width = `${fillPct.toFixed(1)}%`;
    caughtEl.textContent = String(caught);
    streakEl.textContent = String(streak);
    streakChipEl.classList.toggle('streak-hot', streak >= 3);
    arenaEl.classList.toggle('fever', isFever);
    document.body.classList.toggle('fever-bg', isFever);

    if (mood.level !== lastRenderedMood) {
      renderPlayer(lastMouthOpen, isChomping);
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
    setTimeout(() => pop.remove(), 900);
  }

  function spawnDrop() {
    const roll = Math.random();
    let food;
    if (roll < 0.16) {
      food = FOODS.iceCube;
    } else if (roll < 0.27) {
      food = FOODS.hallabong;
    } else if (roll < 0.36) {
      food = FOODS.goldenChili;
    } else {
      food = SPICY_DROPS[Math.floor(Math.random() * SPICY_DROPS.length)];
    }

    const el = document.createElement('div');
    el.className = 'rush-drop';
    el.innerHTML = food.svg;

    const x = 10 + Math.random() * 80;
    const speed = 115 + Math.random() * 68 + (happiness >= MAX_HAPPINESS * 0.75 ? 36 : 0);
    const sway = (Math.random() - 0.5) * 18;
    el.style.left = `${x}%`;
    el.style.top = `-28px`;
    arenaEl.appendChild(el);

    drops.push({ food, x, baseX: x, y: -28, speed, sway, age: 0, el });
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
    const moveSpeed = 78;
    if (keys.left) playerX = Math.max(8, playerX - moveSpeed * dt);
    if (keys.right) playerX = Math.min(92, playerX + moveSpeed * dt);

    // Subtle lean toward movement direction
    const dx = playerX - prevPlayerX;
    prevPlayerX = playerX;
    const tilt = Math.max(-10, Math.min(10, dx * 3.2));
    playerEl.style.left = `${playerX}%`;
    playerEl.style.transform = `translateX(-50%) rotate(${tilt.toFixed(1)}deg)`;

    // Spawn drops
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnDrop();
      spawnTimer = happiness >= MAX_HAPPINESS * 0.75 ? 0.5 : 0.68;
    }

    const arenaH = arenaEl.clientHeight;
    const arenaW = arenaEl.clientWidth;
    const playerPxX = (playerX / 100) * arenaW;
    const catchY = arenaH - 96;

    let foodApproachingMouth = false;

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.age += dt;
      d.y += d.speed * dt;
      d.x = Math.max(6, Math.min(94, d.baseX + Math.sin(d.age * 3.2) * (d.sway * 0.12)));
      d.el.style.top = `${d.y}px`;
      d.el.style.left = `${d.x}%`;

      const dropPxX = (d.x / 100) * arenaW;
      const distX = Math.abs(dropPxX - playerPxX);

      // Open Hangyodon's mouth eagerly when tasty food is right above him!
      if (d.food.id !== 'iceCube' && distX < 92 && d.y > catchY - 145 && d.y < catchY + 10) {
        foodApproachingMouth = true;
      }

      const hitX = distX < 68;
      const hitY = d.y >= catchY - 26 && d.y <= catchY + 46;

      if (hitX && hitY) {
        const isIce = d.food.id === 'iceCube';
        if (!isIce) {
          streak += 1;
          caught += 1;
          const bonus = streak >= 5 ? 30 : streak >= 3 ? 15 : 0;
          const delta = Math.max(55, Math.round(d.food.points * 5.2) + bonus);
          happiness = Math.min(MAX_HAPPINESS, happiness + delta);

          if (d.food.id === 'buldak') {
            sfx.playSlurp();
          } else {
            sfx.playChomp(Math.floor((happiness / MAX_HAPPINESS) * 4));
          }

          const tag = d.food.id === 'hallabong' ? `+${delta}% 🍊` : `+${delta}% 🌶️`;
          spawnPop(d.x, d.y, tag, d.food.id === 'hallabong' ? '#ff8800' : '#e63946');
          showBubble(streak >= 4 ? `🔥 ${streak}x STREAK!! ${d.food.reaction}` : d.food.reaction);

          isChomping = true;
          renderPlayer(false, true);
          clearTimeout(chompTimer);
          chompTimer = setTimeout(() => {
            isChomping = false;
            if (running) renderPlayer(false, false);
          }, 240);
        } else {
          streak = 0;
          const penalty = Math.round(d.food.points * 5.5);
          happiness = Math.max(0, happiness + penalty);
          sfx.playOops();
          spawnPop(d.x, d.y, `${penalty}% ❄️`, '#0077b6');
          showBubble('Brrr! Too mild!! ❄️');
        }

        d.el.remove();
        drops.splice(i, 1);
        updateHUD();

        if (happiness >= MAX_HAPPINESS && !giftShown) {
          giftShown = true;
          running = false;
          renderPlayer(false, false);
          showBubble('817% SPICY HAPPINESS!! 💙🌶️');
          setTimeout(() => showGiftModal({ onReplay: resetAndStart }), 550);
          return;
        }
        continue;
      }

      if (d.y > arenaH + 36) {
        d.el.remove();
        drops.splice(i, 1);
      }
    }

    if (!isChomping && foodApproachingMouth !== lastMouthOpen) {
      renderPlayer(foodApproachingMouth, false);
    }

    rafId = requestAnimationFrame(loop);
  }

  function start() {
    running = true;
    overlayEl.classList.add('hidden');
    lastFrame = performance.now();
    spawnTimer = 0.2;
    renderPlayer(false, false);
    showBubble('Drop the Buldak!! 🍜');
    rafId = requestAnimationFrame(loop);
  }

  function reset() {
    running = false;
    cancelAnimationFrame(rafId);
    clearTimeout(bubbleTimer);
    clearTimeout(chompTimer);
    clearDrops();
    happiness = 0;
    caught = 0;
    streak = 0;
    giftShown = false;
    isChomping = false;
    playerX = 50;
    prevPlayerX = 50;
    playerEl.style.left = '50%';
    playerEl.style.transform = 'translateX(-50%)';
    bubbleEl.classList.remove('show');
    overlayEl.classList.remove('hidden');
    renderPlayer(false, false);
    updateHUD();
  }

  function resetAndStart() {
    reset();
    start();
  }

  const onPointerMove = (e) => {
    if (!running) return;
    const rect = arenaEl.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * 100;
    playerX = Math.max(8, Math.min(92, rel));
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

  if (startCharEl) {
    startCharEl.innerHTML = renderHangyodonSVG({ happiness: 650, withSayuri: true });
  }
  renderPlayer(false, false);
  updateHUD();

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    clearTimeout(bubbleTimer);
    clearTimeout(chompTimer);
    clearDrops();
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}
