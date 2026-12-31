import { mountFeederMockup } from './mockups/feeder.js';
import { mountHotpotMockup } from './mockups/hotpot.js';
import { mountRushMockup } from './mockups/rush.js';
import { renderJejuBackground } from './jeju.js';
import { showGiftModal } from './gift.js';
import { sfx } from './sound.js';

const MOCKUPS = {
  feeder: { mount: mountFeederMockup, jejuVariant: 'sunset' },
  hotpot: { mount: mountHotpotMockup, jejuVariant: 'night' },
  rush: { mount: mountRushMockup, jejuVariant: 'day' }
};

const stageRoot = document.getElementById('stage-root');
const jejuPageBg = document.getElementById('jeju-page-bg');
const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
const soundToggle = document.getElementById('sound-toggle');
const giftPreviewBtn = document.getElementById('gift-preview-btn');

let activeKey = 'rush';
let cleanupCurrent = null;

function selectMockup(key) {
  const entry = MOCKUPS[key];
  if (!entry) return;
  if (cleanupCurrent) {
    cleanupCurrent();
    cleanupCurrent = null;
  }
  activeKey = key;
  document.body.classList.remove('fever-bg');

  // Render full-page Jeju Island background matching this mockup's time of day
  jejuPageBg.innerHTML = renderJejuBackground(entry.jejuVariant);

  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.mockup === key;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  cleanupCurrent = entry.mount(stageRoot);
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => selectMockup(btn.dataset.mockup));
});

soundToggle.addEventListener('click', () => {
  const muted = sfx.toggleMute();
  soundToggle.textContent = muted ? '🔇' : '🔊';
  soundToggle.title = muted ? 'Unmute sound effects' : 'Mute sound effects';
});

giftPreviewBtn.addEventListener('click', () => {
  showGiftModal({
    onReplay: () => selectMockup(activeKey)
  });
});

// Boot with Buldak Rush (Catcher)
selectMockup('rush');
