/**
 * Expressive custom SVG illustrations for Hangyodon, Sayuri (his pink octopus pal),
 * and spicy dishes (Buldak noodles, Mala Hot Pot, Chili Fish Ball, Tteokbokki, etc.).
 */

export const MAX_HAPPINESS = 817;

export const MOODS = [
  { level: 0, min: 0, label: 'Hungry & Waiting', emoji: '🥺', quote: 'Feed me something spicy~!' },
  { level: 1, min: 160, label: 'Getting Cozy', emoji: '😋', quote: 'Ooh! That spice hits nice!' },
  { level: 2, min: 370, label: 'Rosy & Happy!', emoji: '🥰', quote: 'More Buldak! More Hot Pot!!' },
  { level: 3, min: 610, label: 'Spicy Happiness Mode', emoji: '🔥', quote: 'SO GOOD!! My cheeks are glowing!!' },
  { level: 4, min: 817, label: 'ULTIMATE NIRVANA', emoji: '✨', quote: 'BEST SPICY FEAST EVER!! 💙🌶️' }
];

export function getMood(happiness) {
  let current = MOODS[0];
  for (const m of MOODS) {
    if (happiness >= m.min) current = m;
  }
  return current;
}

/**
 * Renders Hangyodon as an expressive inline SVG.
 * @param {object} opts
 * @param {number} opts.happiness - 0..100
 * @param {boolean} [opts.mouthOpen] - open mouth ready to chomp/catch
 * @param {boolean} [opts.chomping] - triggers chomp animation class
 * @param {boolean} [opts.withSayuri] - include tiny cheering pink octopus Sayuri
 */
export function renderHangyodonSVG({
  happiness = 0,
  mouthOpen = false,
  chomping = false,
  withSayuri = true
} = {}) {
  const mood = getMood(happiness);
  const ratio = Math.min(1, Math.max(0, happiness / MAX_HAPPINESS));
  const blushOpacity = Math.min(0.9, 0.15 + ratio * 0.78);
  const showSparkles = ratio >= 0.45;
  const showHearts = ratio >= 0.75;
  const showSteam = ratio >= 0.6;
  const showCrown = happiness >= MAX_HAPPINESS;

  // Eyes evolve as happiness increases
  let eyesMarkup = '';
  if (mood.level >= 4) {
    // Pure joyful curved happy eyes + stars
    eyesMarkup = `
      <ellipse cx="78" cy="96" rx="22" ry="20" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="142" cy="96" rx="22" ry="20" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <path d="M64 98 Q78 82 92 98" fill="none" stroke="#25303b" stroke-width="5" stroke-linecap="round"/>
      <path d="M128 98 Q142 82 156 98" fill="none" stroke="#25303b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="78" cy="86" r="3" fill="#ffca3a"/>
      <circle cx="142" cy="86" r="3" fill="#ffca3a"/>
    `;
  } else if (mood.level >= 3) {
    // Heart-sparkle eyes!
    eyesMarkup = `
      <ellipse cx="78" cy="96" rx="22" ry="21" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="142" cy="96" rx="22" ry="21" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <circle cx="79" cy="96" r="11" fill="#25303b"/>
      <circle cx="141" cy="96" r="11" fill="#25303b"/>
      <circle cx="74" cy="91" r="4.5" fill="#ffffff"/>
      <circle cx="136" cy="91" r="4.5" fill="#ffffff"/>
      <circle cx="83" cy="100" r="2.2" fill="#ff9eb5"/>
      <circle cx="145" cy="100" r="2.2" fill="#ff9eb5"/>
    `;
  } else if (mood.level >= 2) {
    // Big sparkly happy eyes
    eyesMarkup = `
      <ellipse cx="78" cy="96" rx="21" ry="20" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="142" cy="96" rx="21" ry="20" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <circle cx="80" cy="97" r="10.5" fill="#25303b"/>
      <circle cx="140" cy="97" r="10.5" fill="#25303b"/>
      <circle cx="76" cy="92" r="4" fill="#ffffff"/>
      <circle cx="136" cy="92" r="4" fill="#ffffff"/>
      <circle cx="84" cy="101" r="1.8" fill="#ffffff"/>
      <circle cx="144" cy="101" r="1.8" fill="#ffffff"/>
    `;
  } else {
    // Classic adorable round Hangyodon eyes
    eyesMarkup = `
      <ellipse cx="78" cy="96" rx="21" ry="19" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="142" cy="96" rx="21" ry="19" fill="#ffffff" stroke="#25303b" stroke-width="4"/>
      <circle cx="81" cy="98" r="9.5" fill="#25303b"/>
      <circle cx="139" cy="98" r="9.5" fill="#25303b"/>
      <circle cx="77" cy="94" r="3.2" fill="#ffffff"/>
      <circle cx="135" cy="94" r="3.2" fill="#ffffff"/>
    `;
  }

  // Iconic plump coral fish lips (closed smile vs wide open chomp)
  const mouthMarkup = mouthOpen
    ? `
      <!-- Open mouth ready to eat -->
      <ellipse cx="110" cy="138" rx="34" ry="23" fill="#ff7e88" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="110" cy="139" rx="23" ry="14" fill="#8d1b2d"/>
      <ellipse cx="110" cy="148" rx="14" ry="6" fill="#ff9aa2"/>
    `
    : `
      <!-- Iconic plump smiling fish lips -->
      <path d="M74 134 C82 119, 138 119, 146 134 C150 144, 140 156, 110 156 C80 156, 70 144, 74 134 Z"
            fill="#ff7e88" stroke="#25303b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M84 137 Q110 ${mood.level >= 2 ? '151' : '144'} 136 137"
            fill="none" stroke="#25303b" stroke-width="3.5" stroke-linecap="round"/>
    `;

  // Little cheering pink octopus Sayuri on the side
  const sayuriMarkup = withSayuri
    ? `
      <g class="sayuri" transform="translate(178, 128) scale(${mood.level >= 3 ? 1.08 : 0.96})">
        <path d="M12 24 C8 32, 4 36, 10 38 C15 40, 18 33, 21 31 C24 35, 29 40, 34 37 C38 35, 34 29, 32 24"
              fill="#ff9ebb" stroke="#25303b" stroke-width="3" stroke-linecap="round"/>
        <circle cx="22" cy="16" r="14" fill="#ff9ebb" stroke="#25303b" stroke-width="3"/>
        <circle cx="17" cy="15" r="2.2" fill="#25303b"/>
        <circle cx="27" cy="15" r="2.2" fill="#25303b"/>
        <path d="M19 20 Q22 23 25 20" fill="none" stroke="#25303b" stroke-width="2.2" stroke-linecap="round"/>
        ${mood.level >= 2 ? '<circle cx="13" cy="19" r="2.3" fill="#ff5d8f" opacity="0.7"/><circle cx="31" cy="19" r="2.3" fill="#ff5d8f" opacity="0.7"/>' : ''}
      </g>
    `
    : '';

  const extrasMarkup = `
    ${showSteam ? `
      <g opacity="0.85">
        <path d="M34 86 Q22 72 32 58" fill="none" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/>
        <path d="M186 86 Q198 72 188 58" fill="none" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/>
      </g>
    ` : ''}
    ${showSparkles ? `
      <g fill="#ffca3a" stroke="#25303b" stroke-width="2">
        <path d="M30 48 L34 38 L38 48 L48 52 L38 56 L34 66 L30 56 L20 52 Z"/>
        <path d="M182 40 L185 33 L188 40 L195 43 L188 46 L185 53 L182 46 L175 43 Z"/>
      </g>
    ` : ''}
    ${showHearts ? `
      <g fill="#ff4d6d" stroke="#25303b" stroke-width="2">
        <path d="M44 26 C44 20, 35 20, 35 26 C35 32, 44 37, 44 37 C44 37, 53 32, 53 26 C53 20, 44 20, 44 26 Z"/>
        <path d="M174 22 C174 17, 166 17, 166 22 C166 27, 174 31, 174 31 C174 31, 182 27, 182 22 C182 17, 174 17, 174 22 Z"/>
      </g>
    ` : ''}
    ${showCrown ? `
      <g transform="translate(86, 12)">
        <path d="M4 26 L0 6 L14 16 L24 2 L34 16 L48 6 L44 26 Z" fill="#ffd166" stroke="#25303b" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="24" cy="18" r="3.5" fill="#e63946"/>
      </g>
    ` : ''}
  `;

  return `
    <svg viewBox="0 0 225 215" class="hangyodon-svg mood-${mood.level} ${chomping ? 'chomp' : ''}" aria-label="Hangyodon feeling ${mood.label}">
      ${extrasMarkup}

      <!-- Little body / belly -->
      <ellipse cx="110" cy="184" rx="54" ry="26" fill="#43bfb8" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="110" cy="188" rx="34" ry="15" fill="#a8f0e8"/>

      <!-- Cute waving flippers -->
      <ellipse cx="52" cy="172" rx="16" ry="10" transform="rotate(${mood.level >= 2 ? '-28' : '15'} 52 172)" fill="#43bfb8" stroke="#25303b" stroke-width="4"/>
      <ellipse cx="168" cy="172" rx="16" ry="10" transform="rotate(${mood.level >= 2 ? '28' : '-15'} 168 172)" fill="#43bfb8" stroke="#25303b" stroke-width="4"/>

      <!-- Iconic dorsal fin on top of head -->
      <path d="M84 52 C86 30, 100 28, 105 42 C110 24, 124 26, 125 44 C135 32, 146 40, 138 56 Z"
            fill="#2aa8a1" stroke="#25303b" stroke-width="4" stroke-linejoin="round"/>

      <!-- Cheek fins (ears) -->
      <path d="M44 106 C24 96, 22 122, 42 126 Z" fill="#2aa8a1" stroke="#25303b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M176 106 C196 96, 198 122, 178 126 Z" fill="#2aa8a1" stroke="#25303b" stroke-width="4" stroke-linejoin="round"/>

      <!-- Main round turquoise head -->
      <ellipse cx="110" cy="112" rx="68" ry="62" fill="#43bfb8" stroke="#25303b" stroke-width="4"/>

      <!-- Forehead shine -->
      <ellipse cx="86" cy="68" rx="16" ry="7" transform="rotate(-14 86 68)" fill="#8cebe3" opacity="0.7"/>

      <!-- Rosy spicy-blush cheeks -->
      <ellipse cx="64" cy="124" rx="15" ry="9" fill="#ff5d73" opacity="${blushOpacity.toFixed(2)}"/>
      <ellipse cx="156" cy="124" rx="15" ry="9" fill="#ff5d73" opacity="${blushOpacity.toFixed(2)}"/>

      <!-- Eyes -->
      ${eyesMarkup}

      <!-- Lips / Mouth -->
      ${mouthMarkup}

      <!-- Best friend Sayuri -->
      ${sayuriMarkup}
    </svg>
  `;
}

/**
 * Cute crisp SVG food icons for Buldak, Mala Hot Pot, and spicy sides.
 */
export const FOODS = {
  buldak: {
    id: 'buldak',
    name: 'Buldak Noodles',
    points: 14,
    spice: '🔥🔥🔥',
    reaction: 'SLURP!! SO SPICY!!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <path d="M8 32 H56 C55 48, 45 56, 32 56 C19 56, 9 48, 8 32 Z" fill="#25303b" stroke="#25303b" stroke-width="3"/>
      <path d="M12 34 H52 C51 44, 43 50, 32 50 C21 50, 13 44, 12 34 Z" fill="#d62828"/>
      <path d="M16 32 Q22 22 28 32 Q34 20 40 32 Q46 22 50 32" fill="none" stroke="#ff595e" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 30 Q26 18 32 28 Q38 18 44 30" fill="none" stroke="#ffca3a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="42" cy="28" r="6" fill="#fff" stroke="#25303b" stroke-width="2"/>
      <circle cx="42" cy="28" r="3" fill="#ffb703"/>
      <line x1="22" y1="8" x2="36" y2="28" stroke="#8d5524" stroke-width="3" stroke-linecap="round"/>
      <line x1="30" y1="6" x2="40" y2="26" stroke="#8d5524" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  hotpotBeef: {
    id: 'hotpotBeef',
    name: 'Mala Hot Pot Beef',
    points: 16,
    spice: '🔥🔥🔥🔥',
    reaction: 'MALA MAGIC!!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <circle cx="32" cy="36" r="22" fill="#c1121f" stroke="#25303b" stroke-width="3.5"/>
      <circle cx="32" cy="36" r="17" fill="#e63946"/>
      <path d="M20 36 C22 26, 36 26, 40 34 C44 42, 24 46, 20 36 Z" fill="#b54848" stroke="#fff3e6" stroke-width="2.5"/>
      <path d="M25 35 Q31 32 36 37" fill="none" stroke="#fff3e6" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 14 Q26 8 22 4" fill="none" stroke="#ff9f1c" stroke-width="3" stroke-linecap="round"/>
      <path d="M36 14 Q40 8 36 4" fill="none" stroke="#ff9f1c" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  fishball: {
    id: 'fishball',
    name: 'Chili Fish Ball',
    points: 11,
    spice: '🔥🔥',
    reaction: 'BOUNCY & SPICY!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <line x1="12" y1="54" x2="52" y2="12" stroke="#c68b59" stroke-width="4" stroke-linecap="round"/>
      <circle cx="24" cy="41" r="10" fill="#ffe5b4" stroke="#25303b" stroke-width="3"/>
      <circle cx="38" cy="26" r="10" fill="#ffcf87" stroke="#25303b" stroke-width="3"/>
      <circle cx="24" cy="41" r="3" fill="#e63946"/>
      <circle cx="38" cy="26" r="3" fill="#e63946"/>
    </svg>`
  },
  tteokbokki: {
    id: 'tteokbokki',
    name: 'Spicy Tteokbokki',
    points: 13,
    spice: '🔥🔥🔥',
    reaction: 'CHEWY HEAVEN!!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <rect x="12" y="24" width="26" height="12" rx="6" transform="rotate(-24 25 30)" fill="#ff595e" stroke="#25303b" stroke-width="3"/>
      <rect x="24" y="34" width="26" height="12" rx="6" transform="rotate(14 37 40)" fill="#e63946" stroke="#25303b" stroke-width="3"/>
      <circle cx="22" cy="28" r="2" fill="#fff8e8"/>
      <circle cx="38" cy="39" r="2" fill="#fff8e8"/>
      <circle cx="44" cy="22" r="5" fill="#52b788" stroke="#25303b" stroke-width="2.5"/>
    </svg>`
  },
  dumpling: {
    id: 'dumpling',
    name: 'Chili Oil Dumpling',
    points: 12,
    spice: '🔥🔥',
    reaction: 'SO JUICY!!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <ellipse cx="32" cy="44" rx="22" ry="10" fill="#e63946" opacity="0.85"/>
      <path d="M14 40 C14 22, 50 22, 50 40 C50 48, 14 48, 14 40 Z" fill="#fff3d6" stroke="#25303b" stroke-width="3"/>
      <path d="M22 28 Q26 22 32 27 Q38 22 42 28" fill="none" stroke="#25303b" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="28" cy="38" r="2" fill="#d62828"/>
      <circle cx="37" cy="36" r="2.2" fill="#d62828"/>
    </svg>`
  },
  goldenChili: {
    id: 'goldenChili',
    name: '2x Buldak Sauce!',
    points: 22,
    spice: '🌶️⚡ MAX',
    reaction: 'ULTRA SPICY HAPPINESS!!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <path d="M44 16 C50 32, 38 52, 16 52 C26 42, 34 32, 36 18 Z" fill="#ff2e63" stroke="#25303b" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M36 18 C36 12, 42 10, 46 12" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/>
      <path d="M20 20 L23 14 L26 20 L32 23 L26 26 L23 32 L20 26 L14 23 Z" fill="#ffca3a" stroke="#25303b" stroke-width="2"/>
    </svg>`
  },
  hallabong: {
    id: 'hallabong',
    name: 'Jeju Hallabong',
    points: 15,
    spice: '🍊✨ JEJU',
    reaction: 'SWEET JEJU REFRESH!!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <circle cx="32" cy="37" r="19" fill="#ff8c00" stroke="#25303b" stroke-width="3"/>
      <ellipse cx="32" cy="18" rx="8" ry="6" fill="#ff9f1c" stroke="#25303b" stroke-width="3"/>
      <path d="M32 14 C36 6, 46 8, 45 15 C41 16, 35 16, 32 14 Z" fill="#40916c" stroke="#25303b" stroke-width="2.5"/>
      <circle cx="25" cy="32" r="3.5" fill="#ffd166" opacity="0.7"/>
    </svg>`
  },
  iceCube: {
    id: 'iceCube',
    name: 'Plain Ice Cube',
    points: -8,
    spice: '❄️ Mild',
    reaction: 'Brrr! Too mild!',
    svg: `<svg viewBox="0 0 64 64" width="52" height="52">
      <rect x="14" y="14" width="36" height="36" rx="9" fill="#bde0fe" stroke="#25303b" stroke-width="3"/>
      <path d="M22 24 L32 24 M22 30 L28 30" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  }
};
