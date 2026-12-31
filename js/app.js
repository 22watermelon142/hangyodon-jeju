import { mountRushMockup } from './mockups/rush.js';
import { renderJejuBackground } from './jeju.js';
import { showGiftModal } from './gift.js';
import { sfx } from './sound.js';

const stageRoot = document.getElementById('stage-root');
const jejuPageBg = document.getElementById('jeju-page-bg');
const soundToggle = document.getElementById('sound-toggle');
const giftPreviewBtn = document.getElementById('gift-preview-btn');

let cleanupCurrent = null;

function mountGame() {
  if (cleanupCurrent) {
    cleanupCurrent();
    cleanupCurrent = null;
  }
  document.body.classList.remove('fever-bg');
  jejuPageBg.innerHTML = renderJejuBackground('day');
  cleanupCurrent = mountRushMockup(stageRoot);
}

soundToggle.addEventListener('click', () => {
  const muted = sfx.toggleMute();
  soundToggle.textContent = muted ? '🔇' : '🔊';
  soundToggle.title = muted ? 'Unmute sound effects' : 'Mute sound effects';
});

giftPreviewBtn.addEventListener('click', () => {
  showGiftModal({
    onReplay: mountGame
  });
});

mountGame();
