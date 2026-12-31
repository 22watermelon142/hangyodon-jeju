import { FOODS, getMood, renderHangyodonSVG } from '../hangyodon.js';
import { sfx } from '../sound.js';
import { showGiftModal } from '../gift.js';

const POT_ITEMS = [
  { food: FOODS.hotpotBeef, cookMs: 2200, label: 'Mala Beef' },
  { food: FOODS.buldak, cookMs: 2500, label: 'Buldak Noodles' },
  { food: FOODS.fishball, cookMs: 2800, label: 'Fish Ball' },
  { food: FOODS.dumpling, cookMs: 2400, label: 'Dumpling' }
];

export function mountHotpotMockup(root) {
  let happiness = 0;
  let combo = 0;
  let giftShown = false;

  // Cooking state
  let activeItem = null;
  let cookStart = 0;
  let cookProgress = 0; // 0..1.35 (sweet spot: 0.65..0.95)
  let rafId = null;
  let chompTimer = null;

  root.innerHTML = `
    <section class="mockup-hotpot">
      <div class="hotpot-layout">
        <div class="meter-card">
          <div class="meter-top">
            <span>🍲 Mala Bliss Meter: <strong id="hp-pct">0%</strong></span>
            <span class="mood-pill" id="hp-mood">🥺 Hungry &amp; Waiting</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" id="hp-fill"></div>
          </div>
        </div>

        <div class="hotpot-arena">
          <!-- Left: Hangyodon waiting at the night-market stall -->
          <div class="hotpot-diner-card" id="hp-diner">
            <div class="hotpot-combo-row">
              <span class="combo-badge" id="hp-combo">🔥 Streak: 0</span>
              <button class="secondary-btn" id="hp-reset" style="padding:4px 10px;font-size:0.78rem;">↺ Reset</button>
            </div>
            <div id="hp-char" style="width:225px;height:215px;"></div>
            <div class="feeder-speech" id="hp-speech" style="margin-bottom:0;">
              Dip an ingredient in the spicy broth! 🍲
            </div>
          </div>

          <!-- Right: Bubbling Mala Hot Pot -->
          <div class="hotpot-pot-card">
            <div class="pot-visual">
              <div class="pot-bubble" style="width:22px;height:22px;top:24%;left:22%;animation-delay:0s;"></div>
              <div class="pot-bubble" style="width:16px;height:16px;top:68%;left:72%;animation-delay:0.5s;"></div>
              <div class="pot-bubble" style="width:26px;height:26px;top:72%;left:26%;animation-delay:1.1s;"></div>
              <div class="pot-bubble" style="width:18px;height:18px;top:22%;left:74%;animation-delay:0.8s;"></div>

              <div class="cook-ring-wrap" id="hp-ring-wrap" title="Click when PERFECT to scoop!">
                <svg class="cook-ring-svg" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="10"/>
                  <!-- Sweet spot arc (65% to 95%) -->
                  <circle cx="70" cy="70" r="58" fill="none" stroke="#2ec4b6" stroke-width="10"
                          stroke-dasharray="109 365" stroke-dashoffset="-237" opacity="0.9"/>
                  <!-- Live cook progress arc -->
                  <circle id="hp-arc" cx="70" cy="70" r="58" fill="none" stroke="#ffd166" stroke-width="10"
                          stroke-linecap="round" stroke-dasharray="365" stroke-dashoffset="365"/>
                </svg>
                <div class="cook-item-center" id="hp-pot-center">
                  <span style="font-size:2rem;">🥢</span>
                  <span class="cook-status-pill">Pick a bite below</span>
                </div>
              </div>
            </div>

            <div class="pot-controls">
              <div class="dip-buttons" id="hp-dip-btns">
                ${POT_ITEMS.map(
                  (entry, i) => `
                  <button class="dip-btn" data-idx="${i}" type="button">
                    <span>🍲</span> ${entry.label}
                  </button>
                `
                ).join('')}
              </div>
              <button class="scoop-btn" id="hp-scoop" disabled type="button">
                🥢 Scoop &amp; Feed Hangyodon!
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const pctEl = root.querySelector('#hp-pct');
  const moodEl = root.querySelector('#hp-mood');
  const fillEl = root.querySelector('#hp-fill');
  const comboEl = root.querySelector('#hp-combo');
  const charEl = root.querySelector('#hp-char');
  const dinerEl = root.querySelector('#hp-diner');
  const speechEl = root.querySelector('#hp-speech');
  const potCenterEl = root.querySelector('#hp-pot-center');
  const arcEl = root.querySelector('#hp-arc');
  const scoopBtn = root.querySelector('#hp-scoop');
  const dipBtns = Array.from(root.querySelectorAll('.dip-btn'));
  const ringWrap = root.querySelector('#hp-ring-wrap');
  const resetBtn = root.querySelector('#hp-reset');

  const CIRC = 365;

  function renderChar(chomping = false) {
    charEl.innerHTML = renderHangyodonSVG({
      happiness,
      mouthOpen: Boolean(activeItem),
      chomping,
      withSayuri: true
    });
  }

  function updateHUD(quote) {
    const mood = getMood(happiness);
    pctEl.textContent = `${happiness}%`;
    moodEl.textContent = `${mood.emoji} ${mood.label}`;
    fillEl.style.width = `${happiness}%`;
    comboEl.textContent = `🔥 Streak: ${combo}`;
    if (quote) speechEl.textContent = quote;
  }

  function spawnPop(text, color = '#ffd166') {
    const pop = document.createElement('div');
    pop.className = 'float-pop';
    pop.textContent = text;
    pop.style.color = color;
    pop.style.left = '50%';
    pop.style.top = '38%';
    dinerEl.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  }

  function startDip(idx) {
    if (activeItem) return;
    activeItem = POT_ITEMS[idx];
    cookStart = performance.now();
    cookProgress = 0;
    sfx.playSizzle();

    dipBtns.forEach((b) => (b.disabled = true));
    scoopBtn.disabled = false;
    renderChar(false);
    speechEl.textContent = 'Ooh! Scoop it in the teal PERFECT zone!!';

    const tick = (now) => {
      if (!activeItem) return;
      cookProgress = (now - cookStart) / activeItem.cookMs;
      const clamped = Math.min(1, cookProgress);
      arcEl.style.strokeDashoffset = String(CIRC * (1 - clamped));

      let statusText = 'Simmering...';
      let pillClass = '';
      if (cookProgress >= 0.65 && cookProgress <= 0.96) {
        statusText = 'PERFECT! SCOOP!';
        pillClass = 'sweet';
        arcEl.style.stroke = '#2ec4b6';
      } else if (cookProgress > 0.96) {
        statusText = 'TOO SPICY / OVERCOOKED!';
        pillClass = 'burnt';
        arcEl.style.stroke = '#ff4d6d';
      } else {
        arcEl.style.stroke = '#ffd166';
      }

      potCenterEl.innerHTML = `
        ${activeItem.food.svg}
        <span class="cook-status-pill ${pillClass}">${statusText}</span>
      `;

      if (cookProgress >= 1.28) {
        finishScoop(true);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
  }

  function finishScoop(timedOut = false) {
    if (!activeItem) return;
    cancelAnimationFrame(rafId);

    const item = activeItem;
    activeItem = null;
    dipBtns.forEach((b) => (b.disabled = false));
    scoopBtn.disabled = true;
    arcEl.style.strokeDashoffset = String(CIRC);

    let gain = 0;
    let msg = '';
    if (timedOut || cookProgress > 0.96) {
      combo = 0;
      gain = 5;
      msg = 'Whoa, super smoky! Still tasty tho! 😅';
      sfx.playOops();
      spawnPop('OVERCOOKED +5%', '#ff8fa3');
    } else if (cookProgress >= 0.65) {
      combo += 1;
      gain = Math.min(28, item.food.points + combo * 3);
      msg = combo >= 3 ? `🔥 ${combo}x MALA COMBO!! HEAVEN!!` : `PERFECT DIP!! ${item.food.reaction}`;
      sfx.playSlurp();
      spawnPop(`PERFECT! +${gain}%`, '#2ec4b6');
    } else {
      combo = 0;
      gain = 8;
      msg = 'A little under-simmered, but yummy! 😋';
      sfx.playChomp(1);
      spawnPop('EARLY +8%', '#ffd166');
    }

    happiness = Math.min(100, happiness + gain);
    potCenterEl.innerHTML = `
      <span style="font-size:2rem;">🥢</span>
      <span class="cook-status-pill">Pick next bite!</span>
    `;

    renderChar(true);
    updateHUD(msg);
    clearTimeout(chompTimer);
    chompTimer = setTimeout(() => renderChar(false), 380);

    if (happiness >= 100 && !giftShown) {
      giftShown = true;
      setTimeout(() => showGiftModal({ onReplay: reset }), 650);
    }
  }

  function reset() {
    cancelAnimationFrame(rafId);
    activeItem = null;
    happiness = 0;
    combo = 0;
    giftShown = false;
    dipBtns.forEach((b) => (b.disabled = false));
    scoopBtn.disabled = true;
    arcEl.style.strokeDashoffset = String(CIRC);
    potCenterEl.innerHTML = `
      <span style="font-size:2rem;">🥢</span>
      <span class="cook-status-pill">Pick a bite below</span>
    `;
    renderChar(false);
    updateHUD('Dip an ingredient in the spicy broth! 🍲');
  }

  dipBtns.forEach((btn) => {
    btn.addEventListener('click', () => startDip(Number(btn.dataset.idx)));
  });
  scoopBtn.addEventListener('click', () => finishScoop(false));
  ringWrap.addEventListener('click', () => {
    if (activeItem) finishScoop(false);
  });
  resetBtn.addEventListener('click', reset);

  renderChar(false);
  updateHUD();

  return () => {
    cancelAnimationFrame(rafId);
    clearTimeout(chompTimer);
  };
}
