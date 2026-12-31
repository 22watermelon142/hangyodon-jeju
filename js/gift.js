import { MAX_HAPPINESS, renderHangyodonSVG } from './hangyodon.js';
import { sfx } from './sound.js';

/**
 * Easy-to-edit gift configuration! Customize this for your friend.
 */
export const GIFT_CONFIG = {
  title: 'Happy Gift Day, Bestie! 🌶️💙',
  message:
    "You fed Hangyodon all the Buldak & Mala Hot Pot his little fish heart could dream of! Here's your custom gift note — edit js/gift.js to add your friend's name, inside jokes, or a real dinner invite!",
  voucherTitle: 'OFFICIAL SPICY DINNER VOUCHER',
  voucherSubtitle: 'Good for 1x Hot Pot or Buldak feast on me!'
};

let confettiAnimId = null;

export function showGiftModal({ onReplay } = {}) {
  const modal = document.getElementById('gift-modal');
  const titleEl = document.getElementById('gift-title');
  const msgEl = document.getElementById('gift-message');
  const hangEl = document.getElementById('gift-hangyodon');
  const closeBtn = document.getElementById('gift-close');
  const replayBtn = document.getElementById('gift-replay');
  const keepBtn = document.getElementById('gift-keep-eating');

  titleEl.textContent = GIFT_CONFIG.title;
  msgEl.textContent = GIFT_CONFIG.message;
  hangEl.innerHTML = renderHangyodonSVG({ happiness: MAX_HAPPINESS, withSayuri: true });

  modal.classList.remove('hidden');
  sfx.playFanfare();
  startConfetti();

  const close = () => {
    modal.classList.add('hidden');
    stopConfetti();
  };

  closeBtn.onclick = close;
  keepBtn.onclick = close;
  replayBtn.onclick = () => {
    close();
    if (onReplay) onReplay();
  };
}

function startConfetti() {
  stopConfetti();
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#43bfb8', '#ff6b6b', '#ffca3a', '#ff9ebb', '#2ec4b6', '#e63946'];
  const pieces = Array.from({ length: 95 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.6,
    w: 7 + Math.random() * 7,
    h: 5 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 2.4,
    vy: 2.2 + Math.random() * 3.4,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.14,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > canvas.height + 20) {
        p.y = -15;
        p.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    confettiAnimId = requestAnimationFrame(tick);
  };
  confettiAnimId = requestAnimationFrame(tick);
}

function stopConfetti() {
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
}
