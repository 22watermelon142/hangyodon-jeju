import { FOODS, getMood, renderHangyodonSVG } from '../hangyodon.js';
import { sfx } from '../sound.js';
import { showGiftModal } from '../gift.js';

const MENU = [
  FOODS.buldak,
  FOODS.hotpotBeef,
  FOODS.fishball,
  FOODS.tteokbokki,
  FOODS.dumpling,
  FOODS.goldenChili
];

export function mountFeederMockup(root) {
  let happiness = 0;
  let bites = 0;
  let giftShown = false;
  let mouthOpen = false;
  let chompTimer = null;

  root.innerHTML = `
    <section class="mockup-feeder">
      <div class="feeder-layout">
        <div class="meter-card">
          <div class="meter-top">
            <span>💙 Hangyodon's Happiness: <strong id="f-pct">0%</strong> (<span id="f-bites">0</span> bites)</span>
            <span class="mood-pill" id="f-mood">🥺 Hungry &amp; Waiting</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" id="f-fill"></div>
          </div>
        </div>

        <div class="feeder-stage" id="f-stage">
          <div class="feeder-speech" id="f-speech">Feed me something spicy on Jeju Island~! 🏝️🌶️</div>
          <div class="feeder-character-zone" id="f-char" title="Drop spicy food here or click to boop!"></div>
          <div class="feeder-table-edge">
            <div class="table-prop">🍊 Jeju Seaside Table</div>
            <div class="table-prop">🍲 Bubbling Mala Hot Pot</div>
            <div class="table-prop">🍜 Steaming Buldak Bowl</div>
            <button class="secondary-btn" id="f-reset" style="padding:5px 12px;font-size:0.8rem;">↺ Reset</button>
          </div>
        </div>

        <div class="feeder-tray" id="f-tray">
          ${MENU.map(
            (item) => `
            <button class="food-card" draggable="true" data-food="${item.id}" type="button">
              <div class="food-icon">${item.svg}</div>
              <strong>${item.name}</strong>
              <span class="food-meta">${item.spice} +${item.points}%</span>
            </button>
          `
          ).join('')}
        </div>

        <p class="feeder-tip">
          💡 Tip: <strong>Click</strong> any spicy dish OR <strong>drag &amp; drop</strong> it right onto Hangyodon's mouth!
        </p>
      </div>
    </section>
  `;

  const stageEl = root.querySelector('#f-stage');
  const charEl = root.querySelector('#f-char');
  const speechEl = root.querySelector('#f-speech');
  const pctEl = root.querySelector('#f-pct');
  const bitesEl = root.querySelector('#f-bites');
  const moodEl = root.querySelector('#f-mood');
  const fillEl = root.querySelector('#f-fill');
  const resetBtn = root.querySelector('#f-reset');

  function renderChar(chomping = false) {
    charEl.innerHTML = renderHangyodonSVG({
      happiness,
      mouthOpen,
      chomping,
      withSayuri: true
    });
  }

  function updateHUD(customQuote) {
    const mood = getMood(happiness);
    pctEl.textContent = `${happiness}%`;
    bitesEl.textContent = String(bites);
    moodEl.textContent = `${mood.emoji} ${mood.label}`;
    fillEl.style.width = `${happiness}%`;
    speechEl.textContent = customQuote || mood.quote;
  }

  function spawnPop(text, color = '#e63946') {
    const pop = document.createElement('div');
    pop.className = 'float-pop';
    pop.textContent = text;
    pop.style.color = color;
    pop.style.left = `${44 + Math.random() * 16}%`;
    pop.style.top = `${36 + Math.random() * 12}%`;
    stageEl.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  }

  function feed(foodId) {
    const item = FOODS[foodId];
    if (!item) return;

    bites += 1;
    happiness = Math.min(100, happiness + item.points);
    mouthOpen = false;

    if (foodId === 'buldak') {
      sfx.playSlurp();
    } else {
      sfx.playChomp(Math.floor(happiness / 25));
    }

    renderChar(true);
    updateHUD(item.reaction);
    spawnPop(`+${item.points}% ${item.spice}`, '#e63946');
    if (happiness >= 50) {
      setTimeout(() => spawnPop('💙✨', '#2ec4b6'), 120);
    }

    clearTimeout(chompTimer);
    chompTimer = setTimeout(() => renderChar(false), 380);

    if (happiness >= 100 && !giftShown) {
      giftShown = true;
      setTimeout(() => {
        showGiftModal({ onReplay: reset });
      }, 650);
    }
  }

  function reset() {
    happiness = 0;
    bites = 0;
    giftShown = false;
    mouthOpen = false;
    renderChar(false);
    updateHUD();
  }

  // Click or drag food cards
  root.querySelectorAll('.food-card').forEach((btn) => {
    const id = btn.dataset.food;
    btn.addEventListener('click', () => feed(id));

    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', id);
      mouthOpen = true;
      renderChar(false);
    });
    btn.addEventListener('dragend', () => {
      mouthOpen = false;
      stageEl.classList.remove('drag-over');
      renderChar(false);
    });
  });

  // Drop zone on stage
  stageEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    stageEl.classList.add('drag-over');
  });
  stageEl.addEventListener('dragleave', () => {
    stageEl.classList.remove('drag-over');
  });
  stageEl.addEventListener('drop', (e) => {
    e.preventDefault();
    stageEl.classList.remove('drag-over');
    const id = e.dataTransfer.getData('text/plain');
    if (id) feed(id);
  });

  // Boop Hangyodon for a cute wiggle
  charEl.addEventListener('click', () => {
    sfx.playChomp(3);
    spawnPop('💙 Hehe!', '#2ec4b6');
    renderChar(true);
    clearTimeout(chompTimer);
    chompTimer = setTimeout(() => renderChar(false), 340);
  });

  resetBtn.addEventListener('click', reset);

  renderChar(false);
  updateHUD();

  return () => {
    clearTimeout(chompTimer);
  };
}
