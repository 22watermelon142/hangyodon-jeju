/**
 * Illustrated Jeju Island SVG backdrops featuring:
 * - Hallasan volcanic silhouette
 * - Emerald Jeju sea & gentle waves
 * - Yellow canola flower hills (유채꽃)
 * - Hallabong tangerine trees (한라봉)
 * - Cute Dol Hareubang stone statue (돌하르방)
 *
 * Variants: 'day' | 'sunset' | 'night'
 */

export function renderJejuBackground(variant = 'day') {
  const palettes = {
    day: {
      skyTop: '#89e0f5',
      skyBottom: '#fff3d6',
      sunOrMoon: '#ffe066',
      sunGlow: 'rgba(255, 224, 102, 0.35)',
      cloud: '#ffffff',
      halla: '#6d9dc5',
      hallaSnow: '#eaf6ff',
      seaTop: '#2ec4b6',
      seaBottom: '#1c9da1',
      hillBack: '#74c69d',
      hillFront: '#95d5b2',
      canola: '#ffd166',
      rock: '#4a5568',
      stone: '#718096',
      stoneLight: '#a0aec0',
      stars: false,
      lanterns: false
    },
    sunset: {
      skyTop: '#ff9e7d',
      skyBottom: '#ffe7b8',
      sunOrMoon: '#ff6b6b',
      sunGlow: 'rgba(255, 107, 107, 0.35)',
      cloud: '#fff0dc',
      halla: '#7f6a93',
      hallaSnow: '#ffd8be',
      seaTop: '#38a3a5',
      seaBottom: '#22577a',
      hillBack: '#6b9080',
      hillFront: '#84a98c',
      canola: '#ffbe0b',
      rock: '#3d405b',
      stone: '#6c757d',
      stoneLight: '#9fa8b0',
      stars: false,
      lanterns: false
    },
    night: {
      skyTop: '#161a38',
      skyBottom: '#35254d',
      sunOrMoon: '#fff3b0',
      sunGlow: 'rgba(255, 243, 176, 0.28)',
      cloud: 'rgba(173, 181, 225, 0.22)',
      halla: '#2b2d54',
      hallaSnow: '#4c5280',
      seaTop: '#1d4e68',
      seaBottom: '#142c44',
      hillBack: '#264653',
      hillFront: '#2a5a5b',
      canola: '#e9c46a',
      rock: '#1f2433',
      stone: '#4a5568',
      stoneLight: '#718096',
      stars: true,
      lanterns: true
    }
  };

  const p = palettes[variant] || palettes.day;
  const gradId = `jeju-sky-${variant}`;
  const seaId = `jeju-sea-${variant}`;

  const starsMarkup = p.stars
    ? `
      <g fill="#fff8d6" opacity="0.85">
        <circle cx="95" cy="48" r="2.2"/>
        <circle cx="190" cy="32" r="1.6"/>
        <circle cx="310" cy="56" r="2"/>
        <circle cx="460" cy="28" r="2.4"/>
        <circle cx="640" cy="44" r="1.8"/>
        <circle cx="810" cy="34" r="2.2"/>
        <circle cx="920" cy="64" r="1.6"/>
        <circle cx="1060" cy="42" r="2.4"/>
      </g>
    `
    : '';

  const lanternsMarkup = p.lanterns
    ? `
      <g>
        <path d="M0 18 Q300 72 600 22 Q900 72 1200 18" fill="none" stroke="rgba(255,230,190,0.45)" stroke-width="2.5"/>
        ${[130, 290, 460, 740, 910, 1070]
          .map(
            (x, i) => `
          <g transform="translate(${x}, ${i % 2 === 0 ? 38 : 48})">
            <ellipse cx="0" cy="12" rx="11" ry="14" fill="${i % 2 === 0 ? '#ff6b6b' : '#ffb703'}" stroke="#25303b" stroke-width="2"/>
            <rect x="-5" y="-3" width="10" height="4" rx="1.5" fill="#25303b"/>
            <rect x="-4" y="25" width="8" height="3" rx="1" fill="#25303b"/>
          </g>
        `
          )
          .join('')}
      </g>
    `
    : '';

  return `
    <svg class="jeju-bg-svg" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.skyTop}"/>
          <stop offset="100%" stop-color="${p.skyBottom}"/>
        </linearGradient>
        <linearGradient id="${seaId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.seaTop}"/>
          <stop offset="100%" stop-color="${p.seaBottom}"/>
        </linearGradient>
      </defs>

      <!-- Sky -->
      <rect width="1200" height="460" fill="url(#${gradId})"/>
      ${starsMarkup}

      <!-- Sun / Moon -->
      <circle cx="965" cy="96" r="56" fill="${p.sunGlow}"/>
      <circle cx="965" cy="96" r="34" fill="${p.sunOrMoon}"/>

      <!-- Soft Jeju Clouds -->
      <g fill="${p.cloud}" opacity="0.88">
        <path d="M120 96 C120 80, 146 74, 158 84 C168 68, 200 70, 206 88 C222 86, 232 104, 214 108 H132 C122 108, 120 102, 120 96 Z"/>
        <path d="M730 82 C730 69, 752 64, 764 72 C774 58, 804 60, 810 76 C824 75, 832 90, 816 94 H742 C732 94, 730 88, 730 82 Z"/>
      </g>

      <!-- Hallasan Mountain (Iconic broad volcanic shield peak) -->
      <path d="M180 295 C320 235, 470 132, 600 124 C730 132, 880 235, 1020 295 Z" fill="${p.halla}"/>
      <!-- Subtle crater rim / mist cap -->
      <path d="M518 148 Q560 136 600 124 Q640 136 682 148 Q646 164 600 156 Q554 164 518 148 Z" fill="${p.hallaSnow}" opacity="0.55"/>

      <!-- Sparkling Jeju Ocean -->
      <rect x="0" y="278" width="1200" height="182" fill="url(#${seaId})"/>
      <!-- Shimmering wave highlights -->
      <g stroke="rgba(255,255,255,0.42)" stroke-width="3" stroke-linecap="round" fill="none">
        <path d="M140 310 Q170 302 200 310 T260 310"/>
        <path d="M520 300 Q555 292 590 300 T660 300"/>
        <path d="M840 316 Q875 308 910 316 T980 316"/>
        <path d="M360 338 Q390 331 420 338"/>
        <path d="M700 342 Q735 335 770 342"/>
      </g>

      <!-- Left & Right Coastal Canola Flower Hills -->
      <path d="M0 328 Q160 284 350 358 Q440 392 510 460 H0 Z" fill="${p.hillBack}"/>
      <path d="M0 364 Q190 326 390 412 L460 460 H0 Z" fill="${p.hillFront}"/>

      <path d="M1200 324 Q1030 286 850 360 Q760 396 690 460 H1200 Z" fill="${p.hillBack}"/>
      <path d="M1200 366 Q1010 332 820 416 L750 460 H1200 Z" fill="${p.hillFront}"/>

      <!-- Yellow Canola (유채꽃) clusters -->
      <g fill="${p.canola}">
        <circle cx="58" cy="390" r="8"/><circle cx="74" cy="384" r="7"/><circle cx="88" cy="394" r="8"/>
        <circle cx="152" cy="406" r="9"/><circle cx="170" cy="398" r="8"/><circle cx="186" cy="410" r="7"/>
        <circle cx="258" cy="422" r="8"/><circle cx="274" cy="416" r="7"/>
        <circle cx="940" cy="418" r="8"/><circle cx="958" cy="410" r="9"/><circle cx="976" cy="422" r="7"/>
        <circle cx="1062" cy="396" r="9"/><circle cx="1082" cy="388" r="8"/><circle cx="1102" cy="400" r="8"/>
      </g>

      <!-- Volcanic Black Basalt Coastal Rocks -->
      <g fill="${p.rock}">
        <ellipse cx="325" cy="378" rx="28" ry="12"/>
        <ellipse cx="356" cy="384" rx="18" ry="9"/>
        <ellipse cx="868" cy="378" rx="30" ry="13"/>
        <ellipse cx="834" cy="386" rx="18" ry="9"/>
      </g>

      <!-- Left Hallabong Tangerine Tree (한라봉) -->
      <g transform="translate(88, 252)">
        <rect x="34" y="64" width="14" height="58" rx="6" fill="#7f5539" stroke="#25303b" stroke-width="3"/>
        <circle cx="41" cy="44" r="34" fill="#40916c" stroke="#25303b" stroke-width="3"/>
        <circle cx="16" cy="56" r="24" fill="#52b788" stroke="#25303b" stroke-width="3"/>
        <circle cx="66" cy="56" r="24" fill="#52b788" stroke="#25303b" stroke-width="3"/>
        <!-- Bright Jeju Tangerines -->
        <circle cx="22" cy="48" r="7.5" fill="#ff8800" stroke="#25303b" stroke-width="2"/>
        <circle cx="46" cy="30" r="8" fill="#ff9f1c" stroke="#25303b" stroke-width="2"/>
        <circle cx="64" cy="54" r="7.5" fill="#ff8800" stroke="#25303b" stroke-width="2"/>
        <circle cx="40" cy="60" r="7" fill="#ff9f1c" stroke="#25303b" stroke-width="2"/>
      </g>

      <!-- Right Cute Dol Hareubang (돌하르방) Statue -->
      <g transform="translate(1038, 278)">
        <!-- Base body -->
        <path d="M18 102 C14 70, 18 52, 26 48 H54 C62 52, 66 70, 62 102 Z" fill="${p.stone}" stroke="#25303b" stroke-width="3"/>
        <!-- Folded hands on belly -->
        <ellipse cx="32" cy="76" rx="10" ry="6" fill="${p.stoneLight}" stroke="#25303b" stroke-width="2.5"/>
        <ellipse cx="48" cy="80" rx="10" ry="6" fill="${p.stoneLight}" stroke="#25303b" stroke-width="2.5"/>
        <!-- Head -->
        <rect x="24" y="20" width="32" height="32" rx="12" fill="${p.stoneLight}" stroke="#25303b" stroke-width="3"/>
        <!-- Iconic mushroom-shaped hat -->
        <path d="M14 24 C14 6, 66 6, 66 24 C66 28, 14 28, 14 24 Z" fill="${p.stone}" stroke="#25303b" stroke-width="3"/>
        <!-- Cute big round eyes & broad nose -->
        <circle cx="33" cy="34" r="3.2" fill="#25303b"/>
        <circle cx="47" cy="34" r="3.2" fill="#25303b"/>
        <ellipse cx="40" cy="40" rx="3.2" ry="4.5" fill="${p.stone}" stroke="#25303b" stroke-width="2"/>
        <path d="M35 46 Q40 49 45 46" fill="none" stroke="#25303b" stroke-width="2" stroke-linecap="round"/>
      </g>

      ${lanternsMarkup}
    </svg>
  `;
}
