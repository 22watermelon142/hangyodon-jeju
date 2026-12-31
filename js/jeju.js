/**
 * Storybook-cartoony Jeju Island full-page SVG backdrop featuring:
 * - Layered Hallasan volcanic peak (with Baengnokdam crater dip) & Jeju oreum hills
 * - Emerald Jeju ocean with white coastal seafoam, sun glints, and a tiny red-and-white lighthouse
 * - Traditional Jeju black-basalt stone wall (돌담) & blooming yellow canola meadows (유채꽃)
 * - Lush Hallabong tangerine trees (한라봉) with signature bumpy fruit & coastal Jeju palm
 * - Detailed, charming cartoony Dol Hareubang (돌하르방) basalt grandfather statue
 *
 * Variants: 'day' | 'sunset' | 'night'
 */

export function renderJejuBackground(variant = 'day') {
  const palettes = {
    day: {
      skyTop: '#6fd3f7',
      skyMid: '#aee8fb',
      skyBottom: '#fff5d9',
      sunOrMoon: '#ffe066',
      sunGlow: 'rgba(255, 224, 102, 0.36)',
      cloud: '#ffffff',
      cloudShade: '#dff4ff',
      hallaLight: '#6b9ac4',
      hallaShade: '#537ea8',
      hallaMist: '#eef8ff',
      oreum: '#78b897',
      seaTop: '#38d3c3',
      seaMid: '#22b3b0',
      seaBottom: '#188894',
      hillBack: '#68b984',
      hillFront: '#88d498',
      hillHighlight: '#a8e6af',
      canola: '#ffd43b',
      canolaDeep: '#fab005',
      rock: '#3f4756',
      rockLight: '#5a6578',
      stoneDark: '#5b6472',
      stoneMid: '#7c8696',
      stoneLight: '#a6b0bf',
      stonePore: '#434b57',
      trunk: '#7f5539',
      trunkDark: '#5e3c26',
      leafDark: '#2d6a4f',
      leafMid: '#40916c',
      leafLight: '#5ec28d',
      stars: false,
      lanterns: false
    },
    sunset: {
      skyTop: '#ff9671',
      skyMid: '#ffc085',
      skyBottom: '#fff0c9',
      sunOrMoon: '#ff6b6b',
      sunGlow: 'rgba(255, 107, 107, 0.34)',
      cloud: '#fff4e6',
      cloudShade: '#ffd7ba',
      hallaLight: '#8a6f9c',
      hallaShade: '#6c547d',
      hallaMist: '#ffe3cc',
      oreum: '#769a82',
      seaTop: '#45b6b0',
      seaMid: '#2b8a99',
      seaBottom: '#1f5f7a',
      hillBack: '#658f79',
      hillFront: '#82b08d',
      hillHighlight: '#a1c9a2',
      canola: '#ffbe0b',
      canolaDeep: '#fb8500',
      rock: '#3a3d52',
      rockLight: '#545873',
      stoneDark: '#585d6e',
      stoneMid: '#7b8091',
      stoneLight: '#a5aab8',
      stonePore: '#3f4352',
      trunk: '#724932',
      trunkDark: '#523221',
      leafDark: '#2b5e47',
      leafMid: '#3d7d5e',
      leafLight: '#5da67c',
      stars: false,
      lanterns: false
    },
    night: {
      skyTop: '#151936',
      skyMid: '#282652',
      skyBottom: '#433261',
      sunOrMoon: '#fff3b0',
      sunGlow: 'rgba(255, 243, 176, 0.28)',
      cloud: 'rgba(182, 190, 232, 0.26)',
      cloudShade: 'rgba(120, 130, 180, 0.2)',
      hallaLight: '#333663',
      hallaShade: '#24264a',
      hallaMist: '#596094',
      oreum: '#2b4f59',
      seaTop: '#1e5570',
      seaMid: '#183f59',
      seaBottom: '#12283d',
      hillBack: '#22454f',
      hillFront: '#2a5a5b',
      hillHighlight: '#36706c',
      canola: '#e9c46a',
      canolaDeep: '#d4a348',
      rock: '#202536',
      rockLight: '#323a52',
      stoneDark: '#3f4759',
      stoneMid: '#586278',
      stoneLight: '#7a869e',
      stonePore: '#2b3140',
      trunk: '#543929',
      trunkDark: '#3b261a',
      leafDark: '#1b4238',
      leafMid: '#275c4c',
      leafLight: '#357862',
      stars: true,
      lanterns: true
    }
  };

  const p = palettes[variant] || palettes.day;
  const skyId = `jeju-sky-${variant}`;
  const seaId = `jeju-sea-${variant}`;

  const starsMarkup = p.stars
    ? `
      <g fill="#fff8d6" opacity="0.88">
        <circle cx="95" cy="48" r="2.2"/><circle cx="190" cy="32" r="1.6"/>
        <circle cx="310" cy="56" r="2"/><circle cx="460" cy="28" r="2.4"/>
        <circle cx="640" cy="44" r="1.8"/><circle cx="810" cy="34" r="2.2"/>
        <circle cx="920" cy="64" r="1.6"/><circle cx="1060" cy="42" r="2.4"/>
      </g>
    `
    : '';

  // Helper: cute Hallabong fruit (signature top bump + tiny green leaf + shine)
  const hallabongFruit = (cx, cy, r = 8) => `
    <g transform="translate(${cx}, ${cy})">
      <circle cx="0" cy="1.5" r="${r}" fill="#ff8800" stroke="#25303b" stroke-width="2"/>
      <ellipse cx="0" cy="${-r + 1.5}" rx="${r * 0.42}" ry="${r * 0.3}" fill="#ff9f1c" stroke="#25303b" stroke-width="1.8"/>
      <path d="M1 ${-r - 0.5} C4 ${-r - 5}, 10 ${-r - 3}, 8 ${-r + 1} C5 ${-r + 2}, 2 ${-r + 1}, 1 ${-r - 0.5} Z" fill="#40916c" stroke="#25303b" stroke-width="1.5"/>
      <circle cx="${-r * 0.32}" cy="${-r * 0.1}" r="${r * 0.24}" fill="#ffe066" opacity="0.78"/>
    </g>
  `;

  // Helper: cute 4-petal yellow canola blossom
  const canolaFlower = (x, y, s = 1) => `
    <g transform="translate(${x}, ${y}) scale(${s})">
      <circle cx="-4" cy="0" r="4.2" fill="${p.canola}"/>
      <circle cx="4" cy="0" r="4.2" fill="${p.canola}"/>
      <circle cx="0" cy="-4" r="4.2" fill="${p.canola}"/>
      <circle cx="0" cy="4" r="4.2" fill="${p.canola}"/>
      <circle cx="0" cy="0" r="2.4" fill="${p.canolaDeep}"/>
    </g>
  `;

  return `
    <svg class="jeju-bg-svg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.skyTop}"/>
          <stop offset="55%" stop-color="${p.skyMid}"/>
          <stop offset="100%" stop-color="${p.skyBottom}"/>
        </linearGradient>
        <linearGradient id="${seaId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.seaTop}"/>
          <stop offset="50%" stop-color="${p.seaMid}"/>
          <stop offset="100%" stop-color="${p.seaBottom}"/>
        </linearGradient>
      </defs>

      <!-- Sky -->
      <rect width="1200" height="520" fill="url(#${skyId})"/>
      ${starsMarkup}

      <!-- Glowing Sun / Moon -->
      <circle cx="965" cy="94" r="68" fill="${p.sunGlow}"/>
      <circle cx="965" cy="94" r="48" fill="${p.sunGlow}"/>
      <circle cx="965" cy="94" r="32" fill="${p.sunOrMoon}" stroke="rgba(255,255,255,0.6)" stroke-width="3"/>

      <!-- Fluffy Layered Cartoony Clouds -->
      <g opacity="0.94">
        <g transform="translate(95, 76)">
          <path d="M10 38 C4 38, 0 32, 4 25 C8 16, 22 14, 32 19 C42 4, 72 4, 82 19 C96 14, 114 22, 112 34 C112 38, 106 40, 98 40 H14 Z" fill="${p.cloudShade}" transform="translate(0, 4)"/>
          <path d="M10 36 C4 36, 0 30, 4 23 C8 14, 22 12, 32 17 C42 2, 72 2, 82 17 C96 12, 114 20, 112 32 C112 36, 106 38, 98 38 H14 Z" fill="${p.cloud}"/>
        </g>
        <g transform="translate(690, 62) scale(0.88)">
          <path d="M10 38 C4 38, 0 32, 4 25 C8 16, 22 14, 32 19 C42 4, 72 4, 82 19 C96 14, 114 22, 112 34 C112 38, 106 40, 98 40 H14 Z" fill="${p.cloudShade}" transform="translate(0, 4)"/>
          <path d="M10 36 C4 36, 0 30, 4 23 C8 14, 22 12, 32 17 C42 2, 72 2, 82 17 C96 12, 114 20, 112 32 C112 36, 106 38, 98 38 H14 Z" fill="${p.cloud}"/>
        </g>
        <g transform="translate(365, 118) scale(0.68)" opacity="0.82">
          <path d="M10 36 C4 36, 0 30, 4 23 C8 14, 22 12, 32 17 C42 2, 72 2, 82 17 C96 12, 114 20, 112 32 C112 36, 106 38, 98 38 H14 Z" fill="${p.cloud}"/>
        </g>
      </g>

      <!-- Tiny Cartoony Seagulls -->
      <g stroke="#25303b" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.55">
        <path d="M485 96 Q492 88 500 96 Q508 88 515 96"/>
        <path d="M530 112 Q536 106 542 112 Q548 106 554 112"/>
        <path d="M845 128 Q851 122 857 128 Q863 122 869 128"/>
      </g>

      <!-- Hallasan Mountain (Iconic broad volcanic shield with Baengnokdam crater dip) -->
      <g>
        <!-- Main sunlit silhouette -->
        <path d="M135 325 C285 268, 435 162, 558 144 Q600 156 642 144 C765 162, 915 268, 1065 325 Z" fill="${p.hallaLight}"/>
        <!-- Shaded eastern slope for depth -->
        <path d="M600 152 Q622 150 642 144 C765 162, 915 268, 1065 325 H625 C648 258, 636 196, 600 152 Z" fill="${p.hallaShade}" opacity="0.65"/>
        <!-- Soft mist / snow-kissed crater cap -->
        <path d="M506 168 Q536 152 558 144 Q600 157 642 144 Q664 152 694 168 Q656 184 624 174 Q600 186 576 174 Q544 184 506 168 Z" fill="${p.hallaMist}" opacity="0.72"/>
        <!-- Gentle drifting mountain mist ribbon -->
        <path d="M405 232 Q465 218 525 232 T645 232" fill="none" stroke="${p.cloud}" stroke-width="10" stroke-linecap="round" opacity="0.35"/>
      </g>

      <!-- Secondary Jeju Oreum (Volcanic cone hill on the right horizon) -->
      <path d="M770 322 C835 256, 915 236, 985 262 C1045 284, 1110 306, 1185 322 Z" fill="${p.oreum}" opacity="0.9"/>

      <!-- Sparkling Emerald Jeju Ocean -->
      <rect x="0" y="314" width="1200" height="206" fill="url(#${seaId})"/>

      <!-- Tiny Red-and-White Jeju Coastal Lighthouse (on distant basalt point) -->
      <g transform="translate(846, 286)">
        <ellipse cx="14" cy="32" rx="22" ry="7" fill="${p.rock}"/>
        <path d="M8 30 L10 8 H18 L20 30 Z" fill="#ffffff" stroke="#25303b" stroke-width="2"/>
        <rect x="9" y="15" width="10" height="6" fill="#e63946"/>
        <rect x="8.5" y="4" width="11" height="5" rx="1.5" fill="#ffd166" stroke="#25303b" stroke-width="1.8"/>
        <path d="M7 5 L14 -1 L21 5 Z" fill="#e63946" stroke="#25303b" stroke-width="1.8" stroke-linejoin="round"/>
      </g>

      <!-- Ocean Wave Shimmer & Sun Glints -->
      <g stroke="rgba(255,255,255,0.48)" stroke-width="3.2" stroke-linecap="round" fill="none">
        <path d="M220 342 Q252 334 284 342 T348 342"/>
        <path d="M510 336 Q545 328 580 336 T650 336"/>
        <path d="M760 352 Q792 344 824 352"/>
        <path d="M410 374 Q448 366 486 374 T562 374"/>
        <path d="M625 384 Q660 376 695 384"/>
      </g>

      <!-- White Seafoam Shoreline Curves -->
      <path d="M0 372 Q180 338 380 412 Q450 438 515 520" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="9" stroke-linecap="round"/>
      <path d="M1200 368 Q1020 336 820 412 Q750 438 685 520" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="9" stroke-linecap="round"/>

      <!-- Left & Right Rolling Coastal Hills -->
      <path d="M0 366 Q175 316 375 406 Q445 438 505 520 H0 Z" fill="${p.hillBack}" stroke="#25303b" stroke-width="3"/>
      <path d="M0 408 Q195 366 390 456 L455 520 H0 Z" fill="${p.hillFront}" stroke="#25303b" stroke-width="3"/>
      <path d="M0 420 Q150 388 305 442" fill="none" stroke="${p.hillHighlight}" stroke-width="8" stroke-linecap="round" opacity="0.65"/>

      <path d="M1200 362 Q1025 316 825 406 Q755 438 695 520 H1200 Z" fill="${p.hillBack}" stroke="#25303b" stroke-width="3"/>
      <path d="M1200 406 Q1005 366 810 456 L745 520 H1200 Z" fill="${p.hillFront}" stroke="#25303b" stroke-width="3"/>
      <path d="M1200 418 Q1050 388 895 442" fill="none" stroke="${p.hillHighlight}" stroke-width="8" stroke-linecap="round" opacity="0.65"/>

      <!-- Traditional Jeju Black-Basalt Stone Wall (돌담) along left meadow -->
      <g fill="${p.rock}" stroke="#25303b" stroke-width="2.2">
        <rect x="224" y="424" width="24" height="14" rx="6"/>
        <rect x="249" y="430" width="22" height="14" rx="6"/>
        <rect x="272" y="438" width="24" height="14" rx="6"/>
        <rect x="296" y="446" width="22" height="13" rx="6"/>
        <rect x="234" y="413" width="22" height="13" rx="6" fill="${p.rockLight}"/>
        <rect x="259" y="419" width="22" height="13" rx="6" fill="${p.rockLight}"/>
        <rect x="283" y="427" width="21" height="13" rx="6" fill="${p.rockLight}"/>
      </g>

      <!-- Volcanic Basalt Coastal Boulders -->
      <g stroke="#25303b" stroke-width="2.6">
        <ellipse cx="366" cy="436" rx="30" ry="14" fill="${p.rock}"/>
        <ellipse cx="360" cy="432" rx="14" ry="5" fill="${p.rockLight}" stroke="none"/>
        <ellipse cx="400" cy="444" rx="18" ry="9" fill="${p.rock}"/>

        <ellipse cx="834" cy="434" rx="32" ry="14" fill="${p.rock}"/>
        <ellipse cx="828" cy="430" rx="15" ry="5" fill="${p.rockLight}" stroke="none"/>
        <ellipse cx="798" cy="443" rx="18" ry="9" fill="${p.rock}"/>
      </g>

      <!-- Blooming Yellow Canola Flower Clusters (유채꽃) -->
      <g>
        ${canolaFlower(42, 446, 1.05)}
        ${canolaFlower(64, 434, 0.9)}
        ${canolaFlower(84, 452, 1.1)}
        ${canolaFlower(178, 458, 1.05)}
        ${canolaFlower(202, 448, 0.92)}
        ${canolaFlower(224, 466, 0.95)}
        ${canolaFlower(314, 478, 0.88)}

        ${canolaFlower(888, 472, 0.92)}
        ${canolaFlower(914, 460, 1.05)}
        ${canolaFlower(942, 474, 0.96)}
        ${canolaFlower(1124, 448, 1.08)}
        ${canolaFlower(1148, 436, 0.95)}
        ${canolaFlower(1166, 456, 1.0)}
      </g>

      <!-- Swaying Jeju Coastal Palm Tree (left-midshore) -->
      <g transform="translate(232, 268)">
        <!-- Curved segmented trunk -->
        <path d="M22 146 Q14 96 34 44" fill="none" stroke="#25303b" stroke-width="15" stroke-linecap="round"/>
        <path d="M22 146 Q14 96 34 44" fill="none" stroke="#a67c52" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M18 118 L27 116 M18 96 L28 94 M22 74 L32 73" stroke="#7f5539" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Lush palm fronds -->
        <g stroke="#25303b" stroke-width="2.6" stroke-linejoin="round">
          <path d="M34 44 C10 26, -12 32, -16 48 C-2 42, 16 44, 34 44 Z" fill="${p.leafMid}"/>
          <path d="M34 44 C18 14, 4 6, -6 14 C8 20, 20 30, 34 44 Z" fill="${p.leafLight}"/>
          <path d="M34 44 C44 12, 68 8, 78 22 C62 24, 48 32, 34 44 Z" fill="${p.leafLight}"/>
          <path d="M34 44 C58 28, 82 38, 84 56 C68 46, 52 44, 34 44 Z" fill="${p.leafMid}"/>
          <path d="M34 44 C28 58, 12 68, 4 76 C18 68, 28 58, 34 44 Z" fill="${p.leafDark}"/>
        </g>
      </g>

      <!-- Lush Cartoony Hallabong Tangerine Tree (Left Foreground) -->
      <g transform="translate(52, 232)">
        <!-- Ground shadow -->
        <ellipse cx="78" cy="194" rx="44" ry="11" fill="rgba(37,48,59,0.18)"/>
        <!-- Organic curved trunk & branches -->
        <path d="M62 194 C67 166, 68 134, 65 104 L46 84 L55 78 L72 96 L84 94 L102 76 L110 83 L92 104 C89 134, 92 166, 98 194 Z"
              fill="${p.trunk}" stroke="#25303b" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M84 106 C83 136, 86 168, 92 192" fill="none" stroke="${p.trunkDark}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>

        <!-- Back shadow foliage layer -->
        <g fill="${p.leafDark}" stroke="#25303b" stroke-width="3.2">
          <circle cx="38" cy="88" r="32"/>
          <circle cx="118" cy="88" r="32"/>
          <circle cx="78" cy="48" r="38"/>
        </g>

        <!-- Mid lush canopy puffs -->
        <g fill="${p.leafMid}" stroke="#25303b" stroke-width="3.2">
          <circle cx="48" cy="76" r="30"/>
          <circle cx="108" cy="76" r="30"/>
          <circle cx="78" cy="56" r="34"/>
          <circle cx="78" cy="92" r="28"/>
        </g>

        <!-- Sunlit highlight puffs (no heavy inner stroke, soft storybook feel) -->
        <g fill="${p.leafLight}">
          <circle cx="64" cy="44" r="18"/>
          <circle cx="94" cy="52" r="16"/>
          <circle cx="44" cy="68" r="15"/>
          <circle cx="106" cy="70" r="14"/>
        </g>

        <!-- Plump Jeju Hallabong Tangerines! -->
        ${hallabongFruit(42, 74, 8.5)}
        ${hallabongFruit(82, 42, 9)}
        ${hallabongFruit(112, 74, 8.5)}
        ${hallabongFruit(68, 86, 8.2)}
        ${hallabongFruit(96, 98, 7.8)}
      </g>

      <!-- Smaller Companion Tangerine Tree (Far Right Background) -->
      <g transform="translate(918, 306) scale(0.62)">
        <path d="M62 190 C67 162, 68 134, 66 106 H90 C88 134, 91 162, 96 190 Z" fill="${p.trunk}" stroke="#25303b" stroke-width="4"/>
        <circle cx="46" cy="84" r="30" fill="${p.leafDark}" stroke="#25303b" stroke-width="4"/>
        <circle cx="110" cy="84" r="30" fill="${p.leafDark}" stroke="#25303b" stroke-width="4"/>
        <circle cx="78" cy="58" r="36" fill="${p.leafMid}" stroke="#25303b" stroke-width="4"/>
        <circle cx="70" cy="48" r="18" fill="${p.leafLight}"/>
        ${hallabongFruit(56, 78, 9)}
        ${hallabongFruit(92, 64, 9)}
      </g>

      <!-- Detailed Cartoony Dol Hareubang (돌하르방 — Jeju Stone Grandfather) -->
      <g transform="translate(996, 256)">
        <!-- Ground shadow -->
        <ellipse cx="62" cy="182" rx="48" ry="12" fill="rgba(37,48,59,0.22)"/>

        <!-- Carved volcanic stone pedestal -->
        <path d="M18 180 L24 162 H100 L106 180 C106 185, 18 185, 18 180 Z"
              fill="${p.stoneDark}" stroke="#25303b" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M26 167 H96" stroke="${p.stoneLight}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>

        <!-- Sturdy Dol Hareubang Torso & Broad Shoulders -->
        <path d="M28 164 C22 128, 22 96, 32 82 C42 72, 82 72, 92 82 C102 96, 102 128, 96 164 Z"
              fill="${p.stoneMid}" stroke="#25303b" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Sunlit left shoulder highlight -->
        <path d="M35 88 C29 102, 29 128, 33 156" fill="none" stroke="${p.stoneLight}" stroke-width="5" stroke-linecap="round" opacity="0.65"/>

        <!-- Volcanic basalt porous speckles on body -->
        <g fill="${p.stonePore}" opacity="0.45">
          <circle cx="42" cy="144" r="2.2"/><circle cx="84" cy="146" r="2.4"/>
          <circle cx="78" cy="102" r="2"/><circle cx="44" cy="100" r="1.8"/>
          <circle cx="62" cy="152" r="2"/>
        </g>

        <!-- Classic Asymmetrical Folded Hands on Belly (one slightly higher!) -->
        <!-- Left arm & hand (slightly higher) -->
        <path d="M27 110 C28 124, 40 128, 56 124 C62 122, 62 110, 54 109 C44 108, 36 108, 27 110 Z"
              fill="${p.stoneLight}" stroke="#25303b" stroke-width="3" stroke-linejoin="round"/>
        <path d="M51 113 H58 M51 118 H58" stroke="#25303b" stroke-width="1.8" stroke-linecap="round"/>

        <!-- Right arm & hand (slightly lower) -->
        <path d="M97 118 C96 132, 84 137, 68 134 C62 132, 62 120, 70 119 C80 118, 88 118, 97 118 Z"
              fill="${p.stoneLight}" stroke="#25303b" stroke-width="3" stroke-linejoin="round"/>
        <path d="M66 123 H73 M66 128 H73" stroke="#25303b" stroke-width="1.8" stroke-linecap="round"/>

        <!-- Big Carved Ears -->
        <ellipse cx="30" cy="60" rx="8" ry="12" fill="${p.stoneMid}" stroke="#25303b" stroke-width="3"/>
        <ellipse cx="94" cy="60" rx="8" ry="12" fill="${p.stoneMid}" stroke="#25303b" stroke-width="3"/>

        <!-- Rounded Stone Head -->
        <rect x="33" y="34" width="58" height="50" rx="22" fill="${p.stoneLight}" stroke="#25303b" stroke-width="3.4"/>
        <!-- Subtle chin shadow -->
        <path d="M44 80 Q62 85 80 80" fill="none" stroke="${p.stoneDark}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>

        <!-- Iconic Mushroom-Shaped Dol Hareubang Hat -->
        <path d="M18 40 C18 12, 106 12, 106 40 C106 46, 94 48, 62 48 C30 48, 18 46, 18 40 Z"
              fill="${p.stoneDark}" stroke="#25303b" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Hat crown highlight & brim detail -->
        <path d="M34 26 Q62 17 86 25" fill="none" stroke="${p.stoneLight}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
        <path d="M24 41 Q62 45 100 41" fill="none" stroke="#25303b" stroke-width="2.2" opacity="0.45"/>

        <!-- Iconic Big Round Bulging Dol Hareubang Eyes -->
        <circle cx="49" cy="57" r="7.2" fill="${p.stoneMid}" stroke="#25303b" stroke-width="2.6"/>
        <circle cx="49" cy="57" r="3.4" fill="#25303b"/>
        <circle cx="47.5" cy="55.5" r="1.3" fill="#ffffff"/>

        <circle cx="75" cy="57" r="7.2" fill="${p.stoneMid}" stroke="#25303b" stroke-width="2.6"/>
        <circle cx="75" cy="57" r="3.4" fill="#25303b"/>
        <circle cx="73.5" cy="55.5" r="1.3" fill="#ffffff"/>

        <!-- Broad Carved Bulbous Nose -->
        <path d="M58 56 C55 64, 54 70, 62 71 C70 70, 69 64, 66 56"
              fill="${p.stoneMid}" stroke="#25303b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Gentle Grandfather Smile -->
        <path d="M52 75 Q62 80 72 75" fill="none" stroke="#25303b" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Little basalt pores on cheeks & hat -->
        <g fill="${p.stonePore}" opacity="0.4">
          <circle cx="40" cy="68" r="1.5"/><circle cx="84" cy="69" r="1.6"/>
          <circle cx="78" cy="30" r="1.8"/><circle cx="42" cy="33" r="1.6"/>
        </g>

        <!-- Cute grass tufts & canola flower right beside his base -->
        <path d="M16 180 Q12 168 6 168 M18 180 Q18 166 22 164" fill="none" stroke="${p.leafDark}" stroke-width="3" stroke-linecap="round"/>
        ${canolaFlower(14, 166, 0.72)}
      </g>
    </svg>
  `;
}
