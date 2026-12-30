import type { Tone } from "../game/rouletteStories";

export const v13PoolSceneKeys = [
  "foodParttimeStory",
  "foodParttimeDone",
  "templeIncenseStory",
  "templeIncenseDone",
  "mysterySolveStory",
  "mysterySolveDone",
  "cinemaStory",
  "cinemaDone",
  "boardgameCafeStory",
  "boardgameCafeDone",
  "markdownStory",
  "markdownDone",
  "ramenStory",
  "ramenDone",
  "libraryReadStory",
  "libraryReadDone",
  "sentoStory",
  "sentoDone",
  "homeCookStory",
  "homeCookDone",
  "seniorLectureStory",
  "seniorLectureDone",
  "refBookStory",
  "refBookDone",
  "karaokeStudyStory",
  "karaokeStudyDone",
  "shikeprintStory",
  "shikeprintDone",
  "utolClearStory",
  "utolClearDone",
  "quietReportStory",
  "quietReportDone",
  "rentalPartyStory",
  "rentalPartyDone",
  "cemeteryTourStory",
  "cemeteryTourDone",
] as const;

export type V13PoolSceneKey = (typeof v13PoolSceneKeys)[number];

function leaderBust(
  x: number,
  y: number,
  shirt: string,
  animClass: string,
  expression: "smile" | "happy" | "focused" | "sweat" = "smile",
  scale = 1,
): string {
  const mouth =
    expression === "happy"
      ? `<path d="M38 51 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>`
      : expression === "focused"
        ? `<path d="M40 53 h8" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`
        : expression === "sweat"
          ? `<path d="M40 54 q4-3 8 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`
          : `<path d="M40 52 q4 3.5 8 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`;
  const eyes =
    expression === "happy"
      ? `<path d="M33 43 q3-3.5 6 0 M49 43 q3-3.5 6 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>`
      : `<circle cx="36" cy="43" r="2.6" fill="#29404b"/><circle cx="52" cy="43" r="2.6" fill="#29404b"/>`;
  const sweat =
    expression === "sweat"
      ? `<path class="sweat-drop" d="M66 26 q5 7 0 11 q-5-4 0-11z" fill="#5aa9d6"/>`
      : "";
  const transform =
    scale === 1
      ? `translate(${x}, ${y})`
      : `translate(${x}, ${y}) scale(${scale})`;
  const head = `<circle cx="44" cy="40" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
      <path d="M22 41 q-3-26 22-26 q24 0 22 26 q-9-11-18-9 q-9 9-26 9z" fill="#2b4852" stroke="#29404b" stroke-width="2.1"/>
      ${eyes}
      ${mouth}
      <ellipse cx="30" cy="48" rx="3.8" ry="2" fill="#e9988566"/>
      <ellipse cx="58" cy="48" rx="3.8" ry="2" fill="#e9988566"/>
      ${sweat}`;
  const neckAndBody = `<rect x="38" y="56" width="12" height="14" rx="4" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
    <path d="M20 67 q24-9 48 0 l7 39 H13 z" fill="${shirt}" stroke="#29404b" stroke-width="2.3"/>
    <path d="M34 73 l10 7 10-7" fill="none" stroke="#fffdf7" stroke-width="2.4" stroke-linecap="round"/>`;
  if (animClass === "head-bob") {
    return `<g transform="${transform}">
    ${neckAndBody}
    <g class="${animClass}">
      ${head}
    </g>
  </g>`;
  }
  return `<g transform="${transform}">
    <g class="${animClass}">
      ${neckAndBody}
      ${head}
    </g>
  </g>`;
}

function peerBust(
  x: number,
  y: number,
  hair: string,
  shirt: string,
  animClass: string,
  scale = 0.88,
): string {
  return `<g transform="translate(${x}, ${y}) scale(${scale})">
    <g class="${animClass}">
      <rect x="34" y="51" width="12" height="14" rx="4" fill="#f5d2b3" stroke="#29404b" stroke-width="2"/>
      <path d="M18 61 q22-8 44 0 l6 36 H12 z" fill="${shirt}" stroke="#29404b" stroke-width="2.3"/>
      <circle cx="40" cy="36" r="20" fill="#f5d2b3" stroke="#29404b" stroke-width="2.3"/>
      <path d="M20 38 q-2-24 20-24 q22 0 20 24 q-8-10-16-8 q-8 8-24 8z" fill="${hair}" stroke="#29404b" stroke-width="2.1"/>
      <circle cx="33" cy="39" r="2.4" fill="#29404b"/>
      <circle cx="47" cy="39" r="2.4" fill="#29404b"/>
      <path d="M36 47 q4 3.5 8 0" fill="none" stroke="#29404b" stroke-width="2.1" stroke-linecap="round"/>
    </g>
  </g>`;
}

/* =========================================================
 * #1 (W2 趣味) 飲食バイト：口頭オンリー伝授 → 初シフト完走＆手順整理
 * ========================================================= */
function foodParttimeStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf3e6" stroke="#d5ba92" stroke-width="2"/>
    <rect x="20" y="18" width="420" height="12" rx="4" fill="#d9c09c"/>
    <circle cx="62" cy="40" r="14" fill="#ffe694" opacity="0.6"/>
    <circle cx="230" cy="40" r="14" fill="#ffe694" opacity="0.6"/>
    <circle cx="398" cy="40" r="14" fill="#ffe694" opacity="0.6"/>
    ${peerBust(24, 46, "#5c3d2e", "#d97a4a", "peer-sway", 0.92)}
    <g class="chat-bubble">
      <rect x="112" y="24" width="128" height="36" rx="16" fill="#fffdf7" stroke="#c75d38" stroke-width="2.2"/>
      <polygon points="118,54 106,62 128,58" fill="#fffdf7" stroke="#c75d38" stroke-width="1.8"/>
      <ellipse cx="144" cy="43" rx="12" ry="6" fill="#f0c75e" stroke="#8f361a" stroke-width="1.8"/>
      <path d="M164 42 h14 m-4-4 l4 4 -4 4" fill="none" stroke="#c75d38" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="188" y="34" width="14" height="16" rx="3" fill="#dcebf9" stroke="#3b6ea5" stroke-width="1.8"/>
      <path d="M210 35 v10 m0 4 v2" stroke="#c75d38" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="128" y="70" width="118" height="34" rx="15" fill="#fff4d6" stroke="#c89228" stroke-width="2.2"/>
      <rect x="144" y="78" width="18" height="18" rx="2" fill="#fff" stroke="#7c520a" stroke-width="1.8"/>
      <line x1="142" y1="98" x2="164" y2="76" stroke="#c83e37" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M178 87 q6-8 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#9e6210" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    ${leaderBust(264, 44, "#3e7d6c", "head-bob", "sweat", 0.94)}
    <g transform="translate(362, 48)">
      <rect x="0" y="0" width="74" height="76" rx="7" fill="#fffdf7" stroke="#47665a" stroke-width="2.2"/>
      <circle cx="14" cy="4" r="3" fill="#47665a"/><circle cx="30" cy="4" r="3" fill="#47665a"/><circle cx="46" cy="4" r="3" fill="#47665a"/><circle cx="62" cy="4" r="3" fill="#47665a"/>
      <line class="data-line data-line-1" x1="12" y1="22" x2="62" y2="22" stroke="#3c6655" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="12" y1="36" x2="54" y2="36" stroke="#d97a4a" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="12" y1="50" x2="60" y2="50" stroke="#7b9c8f" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="12" y1="64" x2="42" y2="64" stroke="#7b9c8f" stroke-width="3" stroke-linecap="round"/>
    </g>
    <rect x="14" y="136" width="432" height="28" rx="6" fill="#cfa97e" stroke="#8a653d" stroke-width="2"/>
    <ellipse cx="182" cy="147" rx="26" ry="7" fill="#fffdf7" stroke="#8a653d" stroke-width="2"/>
    <ellipse cx="236" cy="147" rx="22" ry="6" fill="#fffdf7" stroke="#8a653d" stroke-width="2"/>
  </svg>`;
}

function foodParttimeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6ef" stroke="#a3cab0" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="46,30 50,39 59,43 50,47 46,56 42,47 33,43 42,39"/></g>
    <g class="sparkle sparkle-2" fill="#3a9e75"><polygon points="414,28 417,36 425,39 417,42 414,50 411,42 403,39 411,36"/></g>
    ${leaderBust(38, 44, "#2e7360", "cheer-jump", "happy", 0.98)}
    <g transform="translate(154, 24)">
      <rect x="0" y="0" width="166" height="126" rx="10" fill="#fffdf7" stroke="#3c6655" stroke-width="2.4"/>
      <rect x="0" y="0" width="166" height="20" rx="8" fill="#245746"/>
      <g class="check-pop check-1">
        <circle cx="28" cy="44" r="10" fill="#2e855e"/>
        <path d="M23 44 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <rect x="48" y="38" width="96" height="12" rx="6" fill="#d5ebe0"/>
      <g class="check-pop check-2">
        <circle cx="28" cy="76" r="10" fill="#2e855e"/>
        <path d="M23 76 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <rect x="48" y="70" width="84" height="12" rx="6" fill="#d5ebe0"/>
      <g class="check-pop check-3">
        <circle cx="28" cy="108" r="10" fill="#e07a42"/>
        <path d="M23 108 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <rect x="48" y="102" width="102" height="12" rx="6" fill="#fae0d4"/>
    </g>
    <g transform="translate(344, 62)">
      <ellipse cx="44" cy="72" rx="34" ry="10" fill="#fffdf7" stroke="#5b7a6c" stroke-width="2.2"/>
      <ellipse cx="44" cy="60" rx="34" ry="10" fill="#fffdf7" stroke="#5b7a6c" stroke-width="2.2"/>
      <ellipse cx="44" cy="48" rx="34" ry="10" fill="#fffdf7" stroke="#5b7a6c" stroke-width="2.2"/>
      <g class="sparkle sparkle-3" fill="#f0b93c"><polygon points="74,20 77,27 84,30 77,33 74,40 71,33 64,30 71,27"/></g>
    </g>
  </svg>`;
}

/* =========================================================
 * #2 (W2 趣味) お寺で線香を売るバイト：早朝の境内＆香炉 → 朝日と清々しい気分
 * ========================================================= */
function templeIncenseStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f4f2" stroke="#9ec4bc" stroke-width="2"/>
    <circle cx="64" cy="38" r="22" fill="#ffe082" opacity="0.9"/>
    <circle cx="404" cy="54" r="24" fill="#6ea378"/>
    <circle cx="378" cy="64" r="20" fill="#598f64"/>
    <rect x="394" y="72" width="10" height="58" fill="#7d5c3b"/>
    <path d="M124 54 L230 18 L336 54 Z" fill="#4f5f6b" stroke="#2c3a44" stroke-width="2.4"/>
    <path d="M110 56 Q230 42 350 56" fill="none" stroke="#2c3a44" stroke-width="4.2" stroke-linecap="round"/>
    <rect x="148" y="56" width="164" height="74" fill="#f2e6d0" stroke="#7d6448" stroke-width="2"/>
    <rect x="164" y="60" width="11" height="68" fill="#9c4f31"/>
    <rect x="285" y="60" width="11" height="68" fill="#9c4f31"/>
    <rect x="18" y="130" width="424" height="34" rx="6" fill="#c7d5c2" stroke="#8aa186" stroke-width="2"/>
    ${leaderBust(34, 52, "#4b9d93", "head-bob", "smile", 0.92)}
    <g transform="translate(192, 92)">
      <ellipse cx="38" cy="38" rx="36" ry="12" fill="#5c6c75" stroke="#2c3a44" stroke-width="2"/>
      <rect x="10" y="20" width="56" height="20" rx="5" fill="#6f808a" stroke="#2c3a44" stroke-width="2"/>
      <g class="energy-rise"><path d="M24 16 q-6-14 2-26 q6-12 0-22" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/></g>
      <g class="energy-rise energy-2"><path d="M48 16 q6-14-2-26 q-6-12 0-22" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/></g>
    </g>
    <g transform="translate(318, 86)">
      <rect x="0" y="22" width="104" height="44" rx="6" fill="#d9b98c" stroke="#85633a" stroke-width="2"/>
      <rect x="10" y="8" width="22" height="32" rx="3" fill="#6e8c58" stroke="#364f25" stroke-width="1.8"/>
      <rect x="10" y="20" width="22" height="6" fill="#d9534f"/>
      <rect x="41" y="8" width="22" height="32" rx="3" fill="#6e8c58" stroke="#364f25" stroke-width="1.8"/>
      <rect x="41" y="20" width="22" height="6" fill="#d9534f"/>
      <rect x="72" y="8" width="22" height="32" rx="3" fill="#6e8c58" stroke="#364f25" stroke-width="1.8"/>
      <rect x="72" y="20" width="22" height="6" fill="#d9534f"/>
      <ellipse cx="52" cy="54" rx="22" ry="6" fill="#475c6c"/>
    </g>
  </svg>`;
}

function templeIncenseDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf6e6" stroke="#e0c285" stroke-width="2"/>
    <circle cx="378" cy="48" r="30" fill="#ffd966" stroke="#e5a922" stroke-width="2.4"/>
    <path d="M326 48 h12 M340 20 l8 8 M378 8 v10 M416 20 l-8 8 M418 48 h12" stroke="#e5a922" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 136 Q160 112 310 132 T442 126 V166 H18 Z" fill="#c8dec5" stroke="#85ab81" stroke-width="2"/>
    ${leaderBust(54, 48, "#4b9d93", "cheer-jump", "happy", 0.98)}
    <g transform="translate(188, 36)">
      <circle cx="48" cy="50" r="36" fill="#fffdf7" stroke="#2f4d63" stroke-width="3"/>
      <line x1="48" y1="50" x2="48" y2="26" stroke="#2f4d63" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="48" y1="50" x2="68" y2="56" stroke="#e06f52" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="48" cy="50" r="3.5" fill="#2f4d63"/>
    </g>
    <g transform="translate(314, 92)">
      <path d="M18 18 Q44 6 70 18 L76 54 Q44 64 12 54 Z" fill="#d99a36" stroke="#7d5210" stroke-width="2.4"/>
      <rect x="26" y="10" width="36" height="10" rx="4" fill="#c0471f"/>
      <circle cx="44" cy="38" r="11" fill="#ffe694" stroke="#9e6d12" stroke-width="2"/>
    </g>
    <g class="sparkle" fill="#3a9e75"><polygon points="164,34 168,42 176,46 168,50 164,58 160,50 152,46 160,42"/></g>
  </svg>`;
}

/* =========================================================
 * #4 (W4 趣味) 謎解き：暗号シート＆虫眼鏡 → 鍵が開いてひらめき！
 * ========================================================= */
function mysterySolveStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef1f9" stroke="#a6b3d6" stroke-width="2"/>
    ${leaderBust(28, 46, "#4a6fa5", "head-bob", "focused", 0.96)}
    <g transform="translate(148, 22)">
      <rect x="0" y="0" width="212" height="132" rx="10" fill="#fffdf7" stroke="#3c4c7a" stroke-width="2.5"/>
      <rect x="0" y="0" width="212" height="18" rx="8" fill="#324273"/>
      <rect x="18" y="34" width="44" height="40" rx="7" fill="#fff0c2" stroke="#c89428" stroke-width="2.2"/>
      <text x="40" y="61" text-anchor="middle" font-size="22" font-weight="900" fill="#8f5c0c">?</text>
      <path d="M72 54 h18 m-5-5 l5 5 -5 5" fill="none" stroke="#324273" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="98" y="34" width="44" height="40" rx="7" fill="#dcebf9" stroke="#4a7eb5" stroke-width="2.2"/>
      <circle cx="114" cy="54" r="7" fill="none" stroke="#234d7a" stroke-width="2.6"/>
      <path d="M121 54 h14 m-4 0 v6 m-5-6 v4" stroke="#234d7a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M150 54 h16 m-5-5 l5 5 -5 5" fill="none" stroke="#324273" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="184,38 188,49 199,50 190,57 193,68 184,61 175,68 178,57 169,50 180,49" fill="#f0b93c" stroke="#b57d14" stroke-width="1.6"/>
      <line class="data-line data-line-1" x1="20" y1="94" x2="188" y2="94" stroke="#53689c" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="20" y1="110" x2="146" y2="110" stroke="#9aa9cc" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <g class="scan-glass">
      <circle cx="326" cy="84" r="22" fill="#d6e9ff66" stroke="#2c3e6b" stroke-width="4.2"/>
      <circle cx="318" cy="76" r="5" fill="#ffffffbb"/>
      <line x1="342" y1="100" x2="362" y2="120" stroke="#7d5232" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="408,42 412,52 422,56 412,60 408,70 404,60 394,56 404,52"/></g>
  </svg>`;
}

function mysterySolveDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf4fc" stroke="#97b6df" stroke-width="2"/>
    <g class="confetti" fill="#e07a52"><rect x="128" y="20" width="9" height="9" rx="2"/></g>
    <g class="confetti confetti-2" fill="#4b9d93"><rect x="318" y="22" width="9" height="9" rx="2"/></g>
    <g class="confetti confetti-3" fill="#f0b93c"><rect x="394" y="42" width="9" height="9" rx="2"/></g>
    ${leaderBust(46, 46, "#4a6fa5", "cheer-jump", "happy", 0.98)}
    <g transform="translate(186, 22)">
      <path d="M36 46 V28 Q36 8 56 8 Q76 8 76 24" fill="none" stroke="#c89228" stroke-width="8" stroke-linecap="round"/>
      <rect x="18" y="46" width="84" height="76" rx="14" fill="#ffd966" stroke="#b57d14" stroke-width="3"/>
      <circle cx="60" cy="78" r="10" fill="#5e4008"/>
      <polygon points="55,84 65,84 68,104 52,104" fill="#5e4008"/>
    </g>
    <g class="check-pop check-1">
      <circle cx="372" cy="88" r="34" fill="#2e855e" stroke="#fffdf7" stroke-width="3.5"/>
      <path d="M356 88 l11 11 22-23" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="154,32 158,42 168,46 158,50 154,60 150,50 140,46 150,42"/></g>
  </svg>`;
}

/* =========================================================
 * #5 (W4 趣味) ミニシアター映画：映写スクリーン＆ポップコーン → 星の帰り道＆半券
 * ========================================================= */
function cinemaStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#1e2738" stroke="#475878" stroke-width="2"/>
    <polygon points="230,170 78,20 382,20" fill="#fff7d6" opacity="0.08"/>
    <rect x="74" y="16" width="312" height="94" rx="6" fill="#fff8e8" stroke="#c4b28a" stroke-width="2.6"/>
    <rect x="86" y="24" width="288" height="78" rx="3" fill="#d9ecfa"/>
    <circle cx="320" cy="46" r="14" fill="#ffd970"/>
    <path d="M86 82 Q168 48 250 76 T374 60 V102 H86 Z" fill="#487585"/>
    <path d="M86 92 Q188 70 284 90 T374 82 V102 H86 Z" fill="#2b4f5e"/>
    <g class="sparkle" fill="#ffe694"><polygon points="40,34 43,41 50,44 43,47 40,54 37,47 30,44 37,41"/></g>
    <g class="sparkle sparkle-2" fill="#ffe694"><polygon points="420,34 423,41 430,44 423,47 420,54 417,47 410,44 417,41"/></g>
    <rect x="34" y="128" width="96" height="34" rx="10" fill="#7a2f3a" stroke="#4d1a22" stroke-width="2"/>
    <rect x="182" y="124" width="96" height="38" rx="10" fill="#993a47" stroke="#4d1a22" stroke-width="2"/>
    <rect x="330" y="128" width="96" height="34" rx="10" fill="#7a2f3a" stroke="#4d1a22" stroke-width="2"/>
    <g transform="translate(294, 108)">
      <polygon points="8,16 34,16 29,52 13,52" fill="#e65345" stroke="#fffdf7" stroke-width="1.8"/>
      <line x1="16" y1="16" x2="18" y2="52" stroke="#fffdf7" stroke-width="2"/>
      <line x1="26" y1="16" x2="24" y2="52" stroke="#fffdf7" stroke-width="2"/>
      <circle cx="14" cy="14" r="5" fill="#fff2b2"/>
      <circle cx="21" cy="10" r="6" fill="#fff8d6"/>
      <circle cx="28" cy="14" r="5" fill="#fff2b2"/>
    </g>
    <g transform="translate(136, 118)">
      <polygon points="4,10 26,10 23,42 7,42" fill="#4b9d93" stroke="#fffdf7" stroke-width="1.8"/>
      <line x1="18" y1="10" x2="23" y2="0" stroke="#ffe694" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function cinemaDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#24324a" stroke="#5b6f94" stroke-width="2"/>
    <path d="M388 30 a18 18 0 1 0 18 26 a14 14 0 1 1 -18 -26 z" fill="#ffe694"/>
    <g class="sparkle" fill="#ffe082"><polygon points="62,28 65,35 72,38 65,41 62,48 59,41 52,38 59,35"/></g>
    <g class="sparkle sparkle-2" fill="#9fd3ff"><polygon points="334,26 337,33 344,36 337,39 334,46 331,39 324,36 331,33"/></g>
    <g class="sparkle sparkle-3" fill="#ffe082"><polygon points="172,34 174,39 179,41 174,43 172,48 170,43 165,41 170,39"/></g>
    ${leaderBust(54, 46, "#587fa8", "head-bob", "happy", 0.96)}
    <g transform="translate(186, 48)">
      <rect x="0" y="0" width="184" height="84" rx="10" fill="#fff7e2" stroke="#d9a53b" stroke-width="2.8"/>
      <line x1="130" y1="4" x2="130" y2="80" stroke="#d9a53b" stroke-width="2.4" stroke-dasharray="5 4"/>
      <circle cx="64" cy="42" r="24" fill="#26344c"/>
      <circle cx="64" cy="42" r="6" fill="#fff7e2"/>
      <circle cx="64" cy="26" r="4" fill="#fff7e2"/>
      <circle cx="64" cy="58" r="4" fill="#fff7e2"/>
      <circle cx="48" cy="42" r="4" fill="#fff7e2"/>
      <circle cx="80" cy="42" r="4" fill="#fff7e2"/>
      <polygon points="157,26 161,37 172,38 164,45 166,56 157,50 148,56 150,45 142,38 153,37" fill="#e07a52"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #6 (W6 趣味) ボドゲカフェ：雨窓とボドゲ棚＆コマ → サイコロ6＆王冠
 * ========================================================= */
function boardgameCafeStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7efe3" stroke="#d2b48c" stroke-width="2"/>
    <g transform="translate(22, 16)">
      <rect x="0" y="0" width="94" height="114" rx="6" fill="#c79e6e" stroke="#7d5a32" stroke-width="2"/>
      <rect x="8" y="10" width="36" height="24" rx="3" fill="#e06f52"/>
      <rect x="48" y="10" width="38" height="24" rx="3" fill="#4b9d93"/>
      <rect x="8" y="42" width="44" height="24" rx="3" fill="#f0b93c"/>
      <rect x="56" y="42" width="30" height="24" rx="3" fill="#5278b8"/>
      <rect x="8" y="74" width="32" height="28" rx="3" fill="#7c5fa8"/>
      <rect x="44" y="74" width="42" height="28" rx="3" fill="#3c8260"/>
    </g>
    <g transform="translate(132, 16)">
      <rect x="0" y="0" width="96" height="50" rx="6" fill="#d9eaf5" stroke="#7da3bd" stroke-width="2"/>
      <line x1="22" y1="8" x2="14" y2="28" stroke="#6aa0c7" stroke-width="2" stroke-linecap="round"/>
      <line x1="48" y1="12" x2="40" y2="34" stroke="#6aa0c7" stroke-width="2" stroke-linecap="round"/>
      <line x1="76" y1="8" x2="68" y2="30" stroke="#6aa0c7" stroke-width="2" stroke-linecap="round"/>
    </g>
    <rect x="128" y="122" width="314" height="40" rx="8" fill="#d9b789" stroke="#856138" stroke-width="2"/>
    <g transform="translate(142, 72)">
      <rect x="0" y="0" width="196" height="62" rx="8" fill="#fffdf7" stroke="#47665a" stroke-width="2.2"/>
      <rect x="12" y="12" width="30" height="18" rx="3" fill="#ffe694"/>
      <rect x="48" y="12" width="30" height="18" rx="3" fill="#c9e8ec"/>
      <rect x="84" y="12" width="30" height="18" rx="3" fill="#fad6ca"/>
      <rect x="120" y="12" width="30" height="18" rx="3" fill="#d8ecd7"/>
      <rect x="156" y="12" width="28" height="18" rx="3" fill="#e3d7f5"/>
      <g class="token-hop"><circle cx="27" cy="20" r="7.5" fill="#d9534f" stroke="#29404b" stroke-width="1.8"/></g>
      <g class="token-hop token-2"><circle cx="99" cy="20" r="7.5" fill="#2563a8" stroke="#29404b" stroke-width="1.8"/></g>
      <g class="token-hop token-3"><circle cx="170" cy="20" r="7.5" fill="#2e855e" stroke="#29404b" stroke-width="1.8"/></g>
      <rect x="78" y="38" width="40" height="18" rx="4" fill="#fff" stroke="#29404b" stroke-width="1.8"/>
      <circle cx="88" cy="47" r="2.3" fill="#29404b"/>
      <circle cx="98" cy="47" r="2.3" fill="#d9534f"/>
      <circle cx="108" cy="47" r="2.3" fill="#29404b"/>
    </g>
    ${leaderBust(352, 44, "#4b9d93", "head-bob", "smile", 0.92)}
  </svg>`;
}

function boardgameCafeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef6ee" stroke="#9bc6a4" stroke-width="2"/>
    <g class="confetti" fill="#e07a52"><rect x="86" y="18" width="9" height="9" rx="2"/></g>
    <g class="confetti confetti-2" fill="#f0b93c"><rect x="218" y="16" width="9" height="9" rx="2"/></g>
    <g class="confetti confetti-3" fill="#4b9d93"><rect x="348" y="20" width="9" height="9" rx="2"/></g>
    ${leaderBust(42, 48, "#4b9d93", "cheer-jump", "happy", 0.96)}
    ${peerBust(130, 52, "#5c3d2e", "#e07a52", "peer-sway", 0.9)}
    <g transform="translate(232, 40)">
      <rect x="0" y="0" width="96" height="96" rx="16" fill="#fffdf7" stroke="#29404b" stroke-width="2.8"/>
      <circle cx="27" cy="25" r="6.5" fill="#d9534f"/>
      <circle cx="69" cy="25" r="6.5" fill="#d9534f"/>
      <circle cx="27" cy="48" r="6.5" fill="#d9534f"/>
      <circle cx="69" cy="48" r="6.5" fill="#d9534f"/>
      <circle cx="27" cy="71" r="6.5" fill="#d9534f"/>
      <circle cx="69" cy="71" r="6.5" fill="#d9534f"/>
    </g>
    <g transform="translate(348, 48)">
      <polygon points="8,54 16,18 36,36 52,12 68,36 88,18 96,54" fill="#ffd966" stroke="#b57d14" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="8" y="54" width="88" height="16" rx="5" fill="#f0b93c" stroke="#b57d14" stroke-width="2.4"/>
      <circle cx="32" cy="62" r="3.5" fill="#d9534f"/>
      <circle cx="52" cy="62" r="3.5" fill="#2563a8"/>
      <circle cx="72" cy="62" r="3.5" fill="#2e855e"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #7 (W7 趣味) Wikiの書き方：記号コードに？＆AIヒント → きれいなドキュメント変換
 * ========================================================= */
function markdownStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf3f7" stroke="#a2c0d1" stroke-width="2"/>
    ${leaderBust(24, 48, "#3e7d6c", "head-bob", "focused", 0.94)}
    <g transform="translate(128, 22)">
      <rect x="0" y="0" width="210" height="128" rx="10" fill="#233340" stroke="#16212b" stroke-width="2.5"/>
      <circle cx="20" cy="14" r="4" fill="#e06f52"/>
      <circle cx="34" cy="14" r="4" fill="#f0b93c"/>
      <circle cx="48" cy="14" r="4" fill="#4b9d93"/>
      <text x="18" y="48" font-size="16" font-weight="900" fill="#8ee3b2">#</text>
      <line class="data-line data-line-1" x1="36" y1="43" x2="150" y2="43" stroke="#8ee3b2" stroke-width="4" stroke-linecap="round"/>
      <text x="18" y="74" font-size="16" font-weight="900" fill="#ffe694">-</text>
      <line class="data-line data-line-2" x1="36" y1="69" x2="178" y2="69" stroke="#ffe694" stroke-width="3.4" stroke-linecap="round"/>
      <text x="16" y="100" font-size="14" font-weight="900" fill="#9fd3ff">**</text>
      <line class="data-line data-line-3" x1="38" y1="95" x2="140" y2="95" stroke="#9fd3ff" stroke-width="3.6" stroke-linecap="round"/>
      <text x="148" y="100" font-size="14" font-weight="900" fill="#9fd3ff">**</text>
    </g>
    <g transform="translate(358, 36)">
      <rect x="0" y="14" width="76" height="64" rx="16" fill="#fffdf7" stroke="#3b7bb8" stroke-width="2.6"/>
      <circle cx="26" cy="44" r="6" fill="#3b7bb8"/>
      <circle cx="50" cy="44" r="6" fill="#3b7bb8"/>
      <path d="M26 60 q12 8 24 0" fill="none" stroke="#3b7bb8" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="38" y1="14" x2="38" y2="2" stroke="#3b7bb8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="2" r="5" fill="#f0b93c"/>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="396,116 400,124 408,128 400,132 396,140 392,132 384,128 392,124"/></g>
  </svg>`;
}

function markdownDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f5ee" stroke="#9ac7ab" stroke-width="2"/>
    <g transform="translate(24, 28)">
      <rect x="0" y="0" width="152" height="120" rx="9" fill="#233340" stroke="#16212b" stroke-width="2.4"/>
      <text x="16" y="40" font-size="15" font-weight="900" fill="#8ee3b2">#</text>
      <line x1="34" y1="35" x2="122" y2="35" stroke="#8ee3b2" stroke-width="4" stroke-linecap="round"/>
      <text x="16" y="68" font-size="15" font-weight="900" fill="#ffe694">-</text>
      <line x1="34" y1="63" x2="134" y2="63" stroke="#ffe694" stroke-width="3.2" stroke-linecap="round"/>
      <text x="14" y="96" font-size="13" font-weight="900" fill="#f7b2a1">**</text>
      <line x1="36" y1="91" x2="112" y2="91" stroke="#f7b2a1" stroke-width="3.6" stroke-linecap="round"/>
      <text x="118" y="96" font-size="13" font-weight="900" fill="#f7b2a1">**</text>
    </g>
    <path d="M186 88 h30 m-8-8 l8 8 -8 8" fill="none" stroke="#245746" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(228, 28)">
      <rect x="0" y="0" width="152" height="120" rx="9" fill="#fffdf7" stroke="#2e855e" stroke-width="2.6"/>
      <rect x="16" y="18" width="96" height="16" rx="4" fill="#245746"/>
      <circle cx="22" cy="54" r="4" fill="#2e855e"/>
      <rect x="34" y="49" width="96" height="10" rx="5" fill="#a8d4bc"/>
      <circle cx="22" cy="76" r="4" fill="#2e855e"/>
      <rect x="34" y="71" width="84" height="10" rx="5" fill="#a8d4bc"/>
      <rect x="16" y="94" width="108" height="12" rx="6" fill="#e07a52"/>
    </g>
    <g class="check-pop check-1">
      <circle cx="416" cy="88" r="24" fill="#2e855e" stroke="#fffdf7" stroke-width="3"/>
      <path d="M405 88 l8 8 15-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #8 (W8 趣味) 下北沢ラーメン：暖簾と熱々の一杯 → 完食＆地図に星ピン
 * ========================================================= */
function ramenStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf2e4" stroke="#d8b58a" stroke-width="2"/>
    <g transform="translate(22, 12)">
      <rect x="0" y="0" width="52" height="44" rx="3" fill="#a8322d" stroke="#6e1e1b" stroke-width="2"/>
      <circle cx="26" cy="22" r="11" fill="none" stroke="#fff7e6" stroke-width="2.2"/>
      <rect x="58" y="0" width="52" height="44" rx="3" fill="#a8322d" stroke="#6e1e1b" stroke-width="2"/>
      <circle cx="84" cy="22" r="11" fill="none" stroke="#fff7e6" stroke-width="2.2"/>
      <rect x="116" y="0" width="52" height="44" rx="3" fill="#a8322d" stroke="#6e1e1b" stroke-width="2"/>
      <circle cx="142" cy="22" r="11" fill="none" stroke="#fff7e6" stroke-width="2.2"/>
    </g>
    <rect x="18" y="134" width="424" height="30" rx="6" fill="#c99e6b" stroke="#855f35" stroke-width="2"/>
    <g transform="translate(116, 48)">
      <g class="energy-rise"><path d="M48 20 q-7-14 2-24" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round"/></g>
      <g class="energy-rise energy-2"><path d="M96 18 q7-14-2-24" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round"/></g>
      <path d="M8 46 H148 Q138 96 78 96 Q18 96 8 46 Z" fill="#2b3d4f" stroke="#182430" stroke-width="2.5"/>
      <ellipse cx="78" cy="46" rx="70" ry="19" fill="#d98a36" stroke="#182430" stroke-width="2.2"/>
      <ellipse cx="48" cy="46" rx="20" ry="12" fill="#b86b43" stroke="#753d21" stroke-width="1.8"/>
      <ellipse cx="106" cy="44" rx="14" ry="10" fill="#fff7e0" stroke="#d49d2a" stroke-width="1.8"/>
      <circle cx="106" cy="44" r="5.5" fill="#f09a2b"/>
      <circle cx="78" cy="53" r="10" fill="#fff" stroke="#e07a8a" stroke-width="2"/>
      <path d="M74 53 q4-5 8 0 q-4 5-8 0" fill="none" stroke="#e07a8a" stroke-width="2"/>
      <rect x="28" y="66" width="100" height="8" rx="3" fill="#d9534f"/>
      <line x1="120" y1="16" x2="174" y2="28" stroke="#6e4720" stroke-width="4" stroke-linecap="round"/>
      <line x1="120" y1="24" x2="174" y2="34" stroke="#6e4720" stroke-width="4" stroke-linecap="round"/>
    </g>
    ${leaderBust(336, 46, "#4b9d93", "head-bob", "happy", 0.94)}
  </svg>`;
}

function ramenDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef6ee" stroke="#9cc7a6" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="44,30 48,39 57,43 48,47 44,56 40,47 31,43 40,39"/></g>
    ${leaderBust(46, 46, "#4b9d93", "cheer-jump", "happy", 0.98)}
    <g transform="translate(178, 22)">
      <rect x="0" y="0" width="134" height="132" rx="16" fill="#263645" stroke="#18232d" stroke-width="2.5"/>
      <rect x="10" y="14" width="114" height="104" rx="7" fill="#eaf4ec"/>
      <path d="M18 98 Q56 64 98 70 T118 34" fill="none" stroke="#85b59e" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M26 42 H112" stroke="#cde2d4" stroke-width="3" stroke-linecap="round"/>
      <circle cx="67" cy="60" r="18" fill="#e06f52" stroke="#fff" stroke-width="2.4"/>
      <polygon points="67,48 70,56 79,57 72,62 74,71 67,66 60,71 62,62 55,57 64,56" fill="#fffdf7"/>
    </g>
    <g transform="translate(340, 74)">
      <path d="M4 18 H88 Q82 54 46 54 Q10 54 4 18 Z" fill="#2b3d4f" stroke="#182430" stroke-width="2.2"/>
      <ellipse cx="46" cy="18" rx="42" ry="10" fill="#fffdf7" stroke="#182430" stroke-width="2"/>
      <line x1="0" y1="14" x2="92" y2="10" stroke="#7d5228" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="0" y1="20" x2="92" y2="16" stroke="#7d5228" stroke-width="3.6" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #9の読書 (W9 趣味) 駒場図書館読書：窓際の木漏れ日と開いた本 → しおり＆夕陽
 * ========================================================= */
function libraryReadStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f3f6ef" stroke="#b5c9b0" stroke-width="2"/>
    <rect x="292" y="18" width="144" height="96" rx="8" fill="#d9eef8" stroke="#7ea8bd" stroke-width="2.2"/>
    <circle cx="332" cy="86" r="24" fill="#8bc28e"/>
    <circle cx="394" cy="92" r="22" fill="#73b077"/>
    <circle cx="404" cy="40" r="14" fill="#ffe694" opacity="0.88"/>
    <line x1="364" y1="18" x2="364" y2="114" stroke="#7ea8bd" stroke-width="2"/>
    <line x1="292" y1="66" x2="436" y2="66" stroke="#7ea8bd" stroke-width="2"/>
    <rect x="20" y="18" width="84" height="114" rx="6" fill="#c8a57a" stroke="#7d5f3a" stroke-width="2"/>
    <rect x="28" y="28" width="12" height="36" fill="#4b9d93"/>
    <rect x="42" y="32" width="12" height="32" fill="#d97a4a"/>
    <rect x="56" y="26" width="14" height="38" fill="#3b6ea5"/>
    <rect x="72" y="30" width="12" height="34" fill="#7c5fa8"/>
    <rect x="28" y="76" width="14" height="40" fill="#d9a53b"/>
    <rect x="44" y="80" width="12" height="36" fill="#245746"/>
    <rect x="58" y="76" width="14" height="40" fill="#c05746"/>
    ${leaderBust(124, 44, "#3e7d6c", "head-bob", "smile", 0.94)}
    <rect x="18" y="132" width="424" height="30" rx="6" fill="#d8be98" stroke="#8c6d45" stroke-width="2"/>
    <g transform="translate(222, 100)">
      <path d="M0 12 Q32 0 64 12 L64 44 Q32 32 0 44 Z" fill="#fffdf7" stroke="#3c6655" stroke-width="2.2"/>
      <path d="M64 12 Q96 0 128 12 L128 44 Q96 32 64 44 Z" fill="#fffdf7" stroke="#3c6655" stroke-width="2.2"/>
      <line class="data-line data-line-1" x1="12" y1="24" x2="52" y2="22" stroke="#7c968b" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="76" y1="22" x2="116" y2="24" stroke="#7c968b" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function libraryReadDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6f0" stroke="#9cc5ab" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="48,30 52,38 60,42 52,46 48,54 44,46 36,42 44,38"/></g>
    <g class="sparkle sparkle-2" fill="#4b9d93"><polygon points="410,30 413,37 420,40 413,43 410,50 407,43 400,40 407,37"/></g>
    ${leaderBust(54, 46, "#3e7d6c", "head-bob", "happy", 0.98)}
    <g transform="translate(184, 30)">
      <rect x="0" y="14" width="126" height="98" rx="9" fill="#3b6ea5" stroke="#22456b" stroke-width="2.6"/>
      <rect x="12" y="22" width="102" height="82" rx="4" fill="#fffdf7"/>
      <polygon points="84,4 102,4 102,52 93,42 84,52" fill="#e06f52"/>
      <line x1="26" y1="54" x2="72" y2="54" stroke="#85a6c4" stroke-width="4" stroke-linecap="round"/>
      <line x1="26" y1="70" x2="94" y2="70" stroke="#c2d6e8" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="26" y1="84" x2="82" y2="84" stroke="#c2d6e8" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(342, 48)">
      <rect x="12" y="34" width="44" height="44" rx="10" fill="#fffdf7" stroke="#6e4b2c" stroke-width="2.4"/>
      <path d="M56 44 q14 0 14 12 t-14 12" fill="none" stroke="#6e4b2c" stroke-width="2.4"/>
      <g class="energy-rise"><path d="M26 28 q-4-10 2-18" fill="none" stroke="#8c6d45" stroke-width="2.6" stroke-linecap="round"/></g>
      <g class="energy-rise energy-2"><path d="M42 26 q4-10-2-18" fill="none" stroke="#8c6d45" stroke-width="2.6" stroke-linecap="round"/></g>
    </g>
  </svg>`;
}

/* =========================================================
 * #10 (W10 趣味) 家の近くの銭湯・サウナ：富士山タイル絵＆湯気＆桶 → 瓶牛乳＆ととのい
 * ========================================================= */
function sentoStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e7f2f8" stroke="#95bcd4" stroke-width="2"/>
    <rect x="22" y="16" width="416" height="86" rx="8" fill="#cce7f7" stroke="#6f9bb5" stroke-width="2"/>
    <polygon points="104,102 230,26 356,102" fill="#4676a8"/>
    <polygon points="194,48 230,26 266,48 247,56 230,46 213,56" fill="#ffffff"/>
    <circle cx="372" cy="40" r="15" fill="#ffdf78"/>
    <rect x="22" y="102" width="416" height="58" rx="6" fill="#7fc2d9" stroke="#47869e" stroke-width="2"/>
    <path d="M36 124 q24-8 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0" fill="none" stroke="#dff4fc" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
    <g class="energy-rise"><path d="M126 100 q-9-16 4-32" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" opacity="0.9"/></g>
    <g class="energy-rise energy-2"><path d="M230 96 q9-16-4-32" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" opacity="0.88"/></g>
    <g class="energy-rise"><path d="M334 100 q-9-16 4-32" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" opacity="0.88"/></g>
    <g transform="translate(56, 110)">
      <ellipse cx="28" cy="28" rx="24" ry="10" fill="#f5cf47" stroke="#b58d12" stroke-width="2.2"/>
      <rect x="8" y="8" width="40" height="20" rx="5" fill="#ffd95e" stroke="#b58d12" stroke-width="2.2"/>
      <rect x="14" y="2" width="28" height="10" rx="4" fill="#fffdf7" stroke="#99b5c4" stroke-width="1.8"/>
    </g>
    <g transform="translate(342, 108)">
      <rect x="6" y="14" width="44" height="32" rx="6" fill="#c9965b" stroke="#7d5324" stroke-width="2.2"/>
      <line x1="6" y1="24" x2="50" y2="24" stroke="#7d5324" stroke-width="2"/>
      <line x1="6" y1="36" x2="50" y2="36" stroke="#7d5324" stroke-width="2"/>
      <line x1="42" y1="16" x2="64" y2="0" stroke="#7d5324" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function sentoDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6fa" stroke="#99c5d9" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="48,30 52,39 61,43 52,47 48,56 44,47 35,43 44,39"/></g>
    <g class="sparkle sparkle-2" fill="#4b9d93"><polygon points="410,28 413,36 421,39 413,42 410,50 407,42 399,39 407,36"/></g>
    <g class="sparkle sparkle-3" fill="#5aa9d6"><polygon points="296,34 299,41 306,44 299,47 296,54 293,47 286,44 293,41"/></g>
    ${leaderBust(66, 46, "#4b9d93", "cheer-jump", "happy", 0.98)}
    <g transform="translate(204, 24)">
      <rect x="18" y="34" width="52" height="90" rx="12" fill="#ffffff" stroke="#3c6b82" stroke-width="2.8"/>
      <rect x="28" y="14" width="32" height="22" rx="4" fill="#ffffff" stroke="#3c6b82" stroke-width="2.4"/>
      <rect x="26" y="6" width="36" height="10" rx="3" fill="#e06f52"/>
      <rect x="24" y="64" width="40" height="22" rx="5" fill="#d9eef8"/>
    </g>
    <g transform="translate(322, 42)">
      <circle cx="44" cy="44" r="32" fill="#fffdf7" stroke="#5b8ca8" stroke-width="2.6"/>
      <circle cx="44" cy="44" r="10" fill="#5b8ca8"/>
      <path d="M44 16 q10 10 4 20 M70 44 q-10 10-20 4 M44 72 q-10-10-4-20 M18 44 q10-10 20-4" fill="none" stroke="#85b9d6" stroke-width="5" stroke-linecap="round"/>
      <rect x="38" y="76" width="12" height="26" rx="4" fill="#5b8ca8"/>
      <rect x="22" y="100" width="44" height="10" rx="5" fill="#3c6b82"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #12 (W11 趣味) 自炊＆早寝：湯気の立つ野菜スープ鍋 → 定食と月夜の22:30
 * ========================================================= */
function homeCookStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e9" stroke="#d9c198" stroke-width="2"/>
    <rect x="16" y="128" width="428" height="36" rx="6" fill="#d6c5ae" stroke="#8f7859" stroke-width="2"/>
    ${leaderBust(36, 44, "#3e7d6c", "head-bob", "smile", 0.94)}
    <g transform="translate(154, 44)">
      <g class="energy-rise"><path d="M42 26 q-7-14 2-24" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round"/></g>
      <g class="energy-rise energy-2"><path d="M84 24 q7-14-2-24" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round"/></g>
      <rect x="14" y="36" width="96" height="50" rx="10" fill="#4f6373" stroke="#293845" stroke-width="2.5"/>
      <rect x="4" y="46" width="12" height="10" rx="3" fill="#293845"/>
      <rect x="108" y="46" width="12" height="10" rx="3" fill="#293845"/>
      <ellipse cx="62" cy="38" rx="47" ry="12" fill="#f2b84b" stroke="#293845" stroke-width="2"/>
      <circle cx="42" cy="38" r="6.5" fill="#5da859"/>
      <circle cx="64" cy="35" r="6.5" fill="#e06d44"/>
      <circle cx="82" cy="39" r="5.5" fill="#fff2cc"/>
    </g>
    <g transform="translate(302, 74)">
      <rect x="0" y="22" width="124" height="34" rx="7" fill="#e8cfa6" stroke="#967342" stroke-width="2.2"/>
      <circle cx="32" cy="39" r="11" fill="#e06d44"/>
      <circle cx="62" cy="39" r="11" fill="#5da859"/>
      <circle cx="92" cy="39" r="11" fill="#f0c75e"/>
    </g>
  </svg>`;
}

function homeCookDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf5ee" stroke="#9fc4a8" stroke-width="2"/>
    <g transform="translate(32, 34)">
      <rect x="0" y="0" width="176" height="108" rx="12" fill="#fffdf7" stroke="#8c6d45" stroke-width="2.5"/>
      <circle cx="56" cy="54" r="30" fill="#4f6373" stroke="#293845" stroke-width="2.2"/>
      <circle cx="56" cy="54" r="23" fill="#f2c464"/>
      <circle cx="48" cy="49" r="5.5" fill="#5da859"/>
      <circle cx="64" cy="57" r="5.5" fill="#e06d44"/>
      <circle cx="128" cy="54" r="24" fill="#fff" stroke="#47665a" stroke-width="2.2"/>
      <circle cx="128" cy="54" r="18" fill="#f7f4eb"/>
      <line x1="94" y1="90" x2="162" y2="90" stroke="#8c6d45" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(234, 34)">
      <circle cx="50" cy="54" r="40" fill="#fffdf7" stroke="#2f4d63" stroke-width="3"/>
      <line x1="50" y1="54" x2="30" y2="42" stroke="#2f4d63" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="50" y1="54" x2="50" y2="82" stroke="#e06f52" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="50" cy="54" r="3.5" fill="#2f4d63"/>
    </g>
    <g transform="translate(350, 28)">
      <rect x="0" y="0" width="84" height="118" rx="12" fill="#2b3d59" stroke="#1d2b40" stroke-width="2.4"/>
      <path d="M46 26 a18 18 0 1 0 18 26 a14 14 0 1 1 -18 -26 z" fill="#ffe694"/>
      <g class="sparkle" fill="#ffe694"><polygon points="24,84 27,91 34,94 27,97 24,104 21,97 14,94 21,91"/></g>
      <g class="sparkle sparkle-2" fill="#9fd3ff"><polygon points="62,74 64,79 69,81 64,83 62,88 60,83 55,81 60,79"/></g>
    </g>
  </svg>`;
}

/* =========================================================
 * #13 (W2 勉強) 後期課程先取り授業：専門グラフの黒板＆教授 → 講義ノート＆電球ひらめき
 * ========================================================= */
function seniorLectureStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ecf3f0" stroke="#9fc1b3" stroke-width="2"/>
    <g transform="translate(114, 16)">
      <rect x="0" y="0" width="232" height="112" rx="8" fill="#234a3c" stroke="#8c673f" stroke-width="4"/>
      <line x1="22" y1="92" x2="206" y2="92" stroke="#d6ebe0" stroke-width="2.2"/>
      <line x1="22" y1="22" x2="22" y2="92" stroke="#d6ebe0" stroke-width="2.2"/>
      <path class="data-line data-line-1" d="M26 82 Q72 24 118 62 T202 28" fill="none" stroke="#8ee3b2" stroke-width="3.6" stroke-linecap="round"/>
      <path class="data-line data-line-2" d="M26 68 Q84 82 140 44 T202 52" fill="none" stroke="#ffe694" stroke-width="2.8" stroke-dasharray="6 4"/>
      <circle cx="118" cy="62" r="4.5" fill="#ffe694"/>
      <circle cx="176" cy="40" r="4.5" fill="#8ee3b2"/>
    </g>
    ${peerBust(18, 48, "#515a66", "#46688a", "peer-sway", 0.92)}
    ${leaderBust(352, 46, "#4b9d93", "head-bob", "focused", 0.92)}
    <rect x="16" y="136" width="428" height="28" rx="6" fill="#d8c09c" stroke="#8f7047" stroke-width="2"/>
  </svg>`;
}

function seniorLectureDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef5f9" stroke="#9ec0d6" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="48,30 52,39 61,43 52,47 48,56 44,47 35,43 44,39"/></g>
    <g class="sparkle sparkle-2" fill="#2e855e"><polygon points="412,30 415,37 422,40 415,43 412,50 409,43 402,40 409,37"/></g>
    <g transform="translate(56, 22)">
      <rect x="0" y="0" width="184" height="132" rx="10" fill="#fffdf7" stroke="#3c6655" stroke-width="2.5"/>
      <rect x="0" y="0" width="184" height="20" rx="8" fill="#2563a8"/>
      <path class="data-line data-line-1" d="M22 72 Q62 34 102 58 T164 38" fill="none" stroke="#2563a8" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="20" y1="92" x2="162" y2="92" stroke="#4b9d93" stroke-width="3.4" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="20" y1="110" x2="132" y2="110" stroke="#d97a4a" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(274, 24)">
      <circle cx="58" cy="52" r="34" fill="#ffe694" stroke="#c89228" stroke-width="2.8"/>
      <path d="M48 56 q10-16 20 0" fill="none" stroke="#b57a12" stroke-width="3" stroke-linecap="round"/>
      <rect x="46" y="86" width="24" height="16" rx="5" fill="#90a5b2" stroke="#29404b" stroke-width="2.2"/>
      <line x1="58" y1="4" x2="58" y2="12" stroke="#e5a922" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="16" y1="52" x2="8" y2="52" stroke="#e5a922" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="100" y1="52" x2="108" y2="52" stroke="#e5a922" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="24" y1="20" x2="18" y2="14" stroke="#e5a922" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="92" y1="20" x2="98" y2="14" stroke="#e5a922" stroke-width="3.4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #15 (W5 勉強) 紹介された本を借りて読む：本棚の付箋本 → スライドと本がつながる
 * ========================================================= */
function refBookStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f2f6ee" stroke="#acc7a4" stroke-width="2"/>
    ${leaderBust(38, 46, "#3e7d6c", "head-bob", "focused", 0.94)}
    <g transform="translate(168, 22)">
      <rect x="0" y="0" width="136" height="130" rx="10" fill="#245746" stroke="#183a2e" stroke-width="2.5"/>
      <rect x="14" y="14" width="108" height="102" rx="5" fill="#fffdf7"/>
      <rect x="28" y="32" width="80" height="14" rx="4" fill="#2563a8"/>
      <line class="data-line data-line-1" x1="28" y1="62" x2="108" y2="62" stroke="#85a697" stroke-width="3.5" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="28" y1="78" x2="96" y2="78" stroke="#85a697" stroke-width="3.5" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="28" y1="94" x2="104" y2="94" stroke="#d97a4a" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g class="sticky-note sticky-1">
      <rect x="304" y="34" width="38" height="20" rx="4" fill="#ffe694" stroke="#c89228" stroke-width="2"/>
    </g>
    <g class="sticky-note sticky-2">
      <rect x="304" y="66" width="44" height="20" rx="4" fill="#dcebf9" stroke="#4a7eb5" stroke-width="2"/>
    </g>
    <g class="sticky-note sticky-3">
      <rect x="304" y="98" width="34" height="20" rx="4" fill="#fad6ca" stroke="#c47e67" stroke-width="2"/>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="392,52 396,61 405,65 396,69 392,78 388,69 379,65 388,61"/></g>
  </svg>`;
}

function refBookDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf5ee" stroke="#98c4a8" stroke-width="2"/>
    <g transform="translate(34, 34)">
      <rect x="0" y="0" width="122" height="104" rx="9" fill="#fffdf7" stroke="#3c6655" stroke-width="2.4"/>
      <rect x="0" y="0" width="122" height="20" rx="7" fill="#3c6655"/>
      <line x1="18" y1="44" x2="104" y2="44" stroke="#7c9c8e" stroke-width="4" stroke-linecap="round"/>
      <line x1="18" y1="64" x2="88" y2="64" stroke="#a6c2b5" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="18" y1="82" x2="96" y2="82" stroke="#a6c2b5" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <path class="data-line data-line-1" d="M162 86 H222" stroke="#e07a42" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="192" cy="86" r="10" fill="#ffe694" stroke="#e07a42" stroke-width="2.4"/>
    <g transform="translate(228, 34)">
      <rect x="0" y="0" width="122" height="104" rx="9" fill="#fff8e0" stroke="#c89228" stroke-width="2.4"/>
      <rect x="0" y="0" width="16" height="104" rx="4" fill="#c89228"/>
      <line x1="30" y1="36" x2="104" y2="36" stroke="#c89228" stroke-width="4" stroke-linecap="round"/>
      <line x1="30" y1="58" x2="98" y2="58" stroke="#dec076" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="30" y1="78" x2="90" y2="78" stroke="#dec076" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g class="check-pop check-1">
      <circle cx="404" cy="86" r="28" fill="#2e855e" stroke="#fffdf7" stroke-width="3.2"/>
      <path d="M391 86 l9 9 18-19" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

/* =========================================================
 * #16 (W8 勉強) カラオケ勉強会：ノートと光るデンモク＆マイク → 熱唱＆ソフトクリーム
 * ========================================================= */
function karaokeStudyStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#2b2640" stroke="#6c5f99" stroke-width="2"/>
    <circle cx="230" cy="28" r="16" fill="#d9e6f7" stroke="#85a6d4" stroke-width="2.2"/>
    <path d="M214 28 H246 M230 12 V44" stroke="#85a6d4" stroke-width="1.6"/>
    <rect x="24" y="118" width="412" height="44" rx="8" fill="#5e4359" stroke="#362333" stroke-width="2"/>
    ${leaderBust(36, 46, "#4b9d93", "head-bob", "focused", 0.92)}
    ${peerBust(346, 50, "#4a3326", "#e07a52", "peer-sway", 0.88)}
    <g transform="translate(148, 76)">
      <rect x="0" y="18" width="96" height="52" rx="6" fill="#fffdf7" stroke="#29404b" stroke-width="2.2"/>
      <line class="data-line data-line-1" x1="14" y1="34" x2="82" y2="34" stroke="#476e5e" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="14" y1="48" x2="70" y2="48" stroke="#85a697" stroke-width="3" stroke-linecap="round"/>
      <rect x="110" y="12" width="66" height="58" rx="9" fill="#3a4c78" stroke="#9fc0ff" stroke-width="2.4"/>
      <text x="143" y="49" text-anchor="middle" font-size="24" font-weight="900" fill="#ffe694">♪</text>
    </g>
    <g class="sparkle" fill="#ffe694"><polygon points="292,58 295,65 302,68 295,71 292,78 289,71 282,68 289,65"/></g>
  </svg>`;
}

function karaokeStudyDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#2e2347" stroke="#856bb8" stroke-width="2"/>
    <polygon points="230,12 110,168 180,168" fill="#ffe694" opacity="0.1"/>
    <polygon points="230,12 280,168 350,168" fill="#ff94b8" opacity="0.1"/>
    <g class="energy-rise"><text x="148" y="56" font-size="24" font-weight="900" fill="#ffe066">♪</text></g>
    <g class="energy-rise energy-2"><text x="276" y="48" font-size="26" font-weight="900" fill="#ff94b8">♫</text></g>
    <g class="sparkle" fill="#8ee3ff"><polygon points="396,34 399,41 406,44 399,47 396,54 393,47 386,44 393,41"/></g>
    ${leaderBust(46, 48, "#4b9d93", "cheer-jump", "happy", 0.94)}
    ${peerBust(336, 52, "#4a3326", "#e07a52", "peer-sway", 0.88)}
    <g transform="translate(178, 46)">
      <circle cx="28" cy="24" r="15" fill="#c7d4e0" stroke="#1f2c38" stroke-width="2.4"/>
      <line x1="15" y1="24" x2="41" y2="24" stroke="#6c7d8c" stroke-width="2"/>
      <rect x="23" y="39" width="10" height="56" rx="4" fill="#3a4c5e" stroke="#1f2c38" stroke-width="2"/>
      <g transform="translate(76, 8)">
        <polygon points="10,44 38,44 28,88 20,88" fill="#e0a958" stroke="#8c5f1f" stroke-width="2"/>
        <path d="M12 44 q12-36 24 0 z" fill="#fffdf7" stroke="#c7b89c" stroke-width="2"/>
        <circle cx="24" cy="20" r="8.5" fill="#fffdf7"/>
      </g>
    </g>
  </svg>`;
}

/* =========================================================
 * #18 (W10 勉強) 自作シケプリ持ち寄り：プリント交換 → ホワイトボード解説＆ひらめき
 * ========================================================= */
function shikeprintStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6f0" stroke="#9fc7ad" stroke-width="2"/>
    ${leaderBust(32, 46, "#4b9d93", "head-bob", "smile", 0.92)}
    ${peerBust(342, 50, "#4a3326", "#3b6ea5", "peer-sway", 0.9)}
    <g transform="translate(154, 36)">
      <rect x="10" y="10" width="124" height="86" rx="8" fill="#e3efe7" stroke="#6f9184" stroke-width="2"/>
      <rect x="0" y="18" width="124" height="86" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="18" width="124" height="18" rx="6" fill="#245746"/>
      <line class="data-line data-line-1" x1="16" y1="52" x2="108" y2="52" stroke="#476e5e" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="68" x2="96" y2="68" stroke="#7d9e90" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="16" y1="84" x2="102" y2="84" stroke="#d97a4a" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="296,24 300,33 309,37 300,41 296,50 292,41 283,37 292,33"/></g>
    <rect x="16" y="136" width="428" height="28" rx="6" fill="#d9c09c" stroke="#8f7048" stroke-width="2"/>
  </svg>`;
}

function shikeprintDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f4fb" stroke="#95bed9" stroke-width="2"/>
    ${leaderBust(36, 48, "#4b9d93", "cheer-jump", "happy", 0.92)}
    <g transform="translate(142, 20)">
      <rect x="0" y="0" width="204" height="130" rx="9" fill="#fffdf7" stroke="#3c6b82" stroke-width="2.6"/>
      <rect x="0" y="0" width="204" height="18" rx="7" fill="#2563a8"/>
      <g class="check-pop check-1">
        <circle cx="32" cy="48" r="11" fill="#2e855e"/>
        <path d="M27 48 l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <line class="data-line data-line-1" x1="54" y1="48" x2="182" y2="48" stroke="#3b6ea5" stroke-width="4" stroke-linecap="round"/>
      <g class="check-pop check-2">
        <circle cx="32" cy="82" r="11" fill="#2e855e"/>
        <path d="M27 82 l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <line class="data-line data-line-2" x1="54" y1="82" x2="164" y2="82" stroke="#4b9d93" stroke-width="4" stroke-linecap="round"/>
      <g class="check-pop check-3">
        <circle cx="32" cy="112" r="11" fill="#f0b93c"/>
        <path d="M27 112 l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <line class="data-line data-line-3" x1="54" y1="112" x2="176" y2="112" stroke="#e07a42" stroke-width="4" stroke-linecap="round"/>
    </g>
    ${peerBust(358, 50, "#4a3326", "#3b6ea5", "peer-sway", 0.88)}
    <g class="sparkle" fill="#f0b93c"><polygon points="122,28 126,37 135,41 126,45 122,54 118,45 109,41 118,37"/></g>
  </svg>`;
}

/* =========================================================
 * #19 (W11 勉強) UTOL未提出課題：赤い未提出ドット群 → 全件緑チェック
 * ========================================================= */
function utolClearStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf1f7" stroke="#a6b6cc" stroke-width="2"/>
    ${leaderBust(34, 48, "#3e7d6c", "head-bob", "focused", 0.94)}
    <g transform="translate(148, 18)">
      <rect x="0" y="0" width="248" height="134" rx="11" fill="#243544" stroke="#17232e" stroke-width="2.5"/>
      <rect x="10" y="10" width="228" height="114" rx="6" fill="#fffdf7"/>
      <rect x="10" y="10" width="228" height="18" rx="4" fill="#2563a8"/>
      <circle cx="34" cy="48" r="10" fill="#d9534f"/>
      <path d="M34 43 v6 m0 4 v1" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      <line class="data-line data-line-1" x1="56" y1="48" x2="218" y2="48" stroke="#53687a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="34" cy="78" r="10" fill="#d9534f"/>
      <path d="M34 73 v6 m0 4 v1" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="56" y1="78" x2="200" y2="78" stroke="#53687a" stroke-width="4" stroke-linecap="round"/>
      <g class="check-pop check-1">
        <circle cx="34" cy="106" r="10" fill="#2e855e"/>
        <path d="M29 106 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <line class="data-line data-line-3" x1="56" y1="106" x2="190" y2="106" stroke="#85a697" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function utolClearDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f5ec" stroke="#94c4a2" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="48,30 52,39 61,43 52,47 48,56 44,47 35,43 44,39"/></g>
    <g class="sparkle sparkle-2" fill="#2e855e"><polygon points="414,28 417,36 425,39 417,42 414,50 411,42 403,39 411,36"/></g>
    ${leaderBust(46, 48, "#3e7d6c", "cheer-jump", "happy", 0.96)}
    <g transform="translate(170, 20)">
      <rect x="0" y="0" width="234" height="134" rx="11" fill="#243544" stroke="#17232e" stroke-width="2.5"/>
      <rect x="10" y="10" width="214" height="114" rx="6" fill="#fffdf7"/>
      <rect x="10" y="10" width="214" height="18" rx="4" fill="#2e855e"/>
      <g class="check-pop check-1">
        <circle cx="117" cy="76" r="32" fill="#e6f7ed" stroke="#2e855e" stroke-width="3.6"/>
        <path d="M101 76 l11 11 22-23" fill="none" stroke="#2e855e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
  </svg>`;
}

/* =========================================================
 * #20 (W12 勉強) 静かな図書館レポート：積まれた本と原稿 → 完成レポート＆夏空
 * ========================================================= */
function quietReportStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef4f2" stroke="#a6c4ba" stroke-width="2"/>
    <rect x="16" y="132" width="428" height="32" rx="6" fill="#d9c39f" stroke="#8f7248" stroke-width="2"/>
    ${leaderBust(32, 46, "#3e7d6c", "head-bob", "focused", 0.94)}
    <g transform="translate(144, 28)">
      <rect x="0" y="0" width="166" height="108" rx="9" fill="#fffdf7" stroke="#3c6655" stroke-width="2.5"/>
      <rect x="0" y="0" width="166" height="18" rx="7" fill="#245746"/>
      <line class="data-line data-line-1" x1="18" y1="38" x2="148" y2="38" stroke="#3c6655" stroke-width="3.5" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="18" y1="56" x2="138" y2="56" stroke="#6f9184" stroke-width="3.5" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="18" y1="74" x2="144" y2="74" stroke="#6f9184" stroke-width="3.5" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="18" y1="92" x2="112" y2="92" stroke="#d97a4a" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(332, 62)">
      <rect x="4" y="48" width="96" height="22" rx="4" fill="#3b6ea5" stroke="#22456b" stroke-width="2"/>
      <rect x="10" y="26" width="84" height="22" rx="4" fill="#d97a4a" stroke="#8a3e1a" stroke-width="2"/>
      <rect x="16" y="4" width="72" height="22" rx="4" fill="#4b9d93" stroke="#245746" stroke-width="2"/>
    </g>
  </svg>`;
}

function quietReportDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f5ee" stroke="#99c4a9" stroke-width="2"/>
    <g transform="translate(320, 18)">
      <rect x="0" y="0" width="116" height="92" rx="8" fill="#cbe8fa" stroke="#7da8c4" stroke-width="2.2"/>
      <circle cx="88" cy="26" r="14" fill="#ffe066"/>
      <ellipse cx="44" cy="54" rx="22" ry="12" fill="#ffffff"/>
      <ellipse cx="64" cy="58" rx="18" ry="10" fill="#ffffff"/>
    </g>
    ${leaderBust(46, 46, "#3e7d6c", "cheer-jump", "happy", 0.98)}
    <g transform="translate(166, 22)">
      <rect x="10" y="8" width="132" height="124" rx="9" fill="#e1ece5" stroke="#6f9184" stroke-width="2"/>
      <rect x="0" y="0" width="132" height="124" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.5"/>
      <rect x="0" y="0" width="132" height="20" rx="7" fill="#245746"/>
      <g class="check-pop check-1">
        <circle cx="66" cy="70" r="24" fill="#2e855e"/>
        <path d="M54 70 l9 9 17-18" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="376,124 380,133 389,137 380,141 376,150 372,141 363,137 372,133"/></g>
  </svg>`;
}

/* =========================================================
 * #21 (W1 班・交流) レンスペパーティ：カレー鍋＆紙コップ＆火気注意ピクト → 乾杯＆紙吹雪
 * ========================================================= */
function rentalPartyStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf3e6" stroke="#d8b98c" stroke-width="2"/>
    <path d="M22 24 Q130 44 230 24 T438 24" fill="none" stroke="#8f7248" stroke-width="1.8"/>
    <circle cx="90" cy="34" r="5" fill="#ffe066"/>
    <circle cx="170" cy="31" r="5" fill="#ff94b8"/>
    <circle cx="290" cy="31" r="5" fill="#8ee3b2"/>
    <circle cx="370" cy="34" r="5" fill="#ffe066"/>
    <g transform="translate(384, 24)">
      <rect x="0" y="0" width="48" height="44" rx="6" fill="#fffdf7" stroke="#c83e37" stroke-width="2.2"/>
      <path d="M24 10 q8 10 0 20 q-8-10 0-20 z" fill="#e06d44"/>
      <line x1="10" y1="34" x2="38" y2="10" stroke="#c83e37" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${peerBust(22, 46, "#4a3326", "#e07a52", "peer-sway", 0.88)}
    ${leaderBust(106, 42, "#4b9d93", "head-bob", "happy", 0.92)}
    ${peerBust(344, 54, "#2c4654", "#3b6ea5", "peer-sway peer-sway-2", 0.88)}
    <rect x="16" y="128" width="428" height="36" rx="8" fill="#d9b789" stroke="#856138" stroke-width="2"/>
    <g transform="translate(202, 70)">
      <g class="energy-rise"><path d="M36 22 q-7-14 2-24" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/></g>
      <g class="energy-rise energy-2"><path d="M72 20 q7-14-2-24" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/></g>
      <rect x="10" y="30" width="88" height="46" rx="10" fill="#4f6373" stroke="#293845" stroke-width="2.4"/>
      <ellipse cx="54" cy="32" rx="43" ry="12" fill="#cf7a24" stroke="#293845" stroke-width="2"/>
      <circle cx="40" cy="32" r="4" fill="#ffe694"/>
      <circle cx="62" cy="34" r="4.5" fill="#5da859"/>
    </g>
    <g transform="translate(304, 108)">
      <polygon points="4,0 24,0 21,28 7,28" fill="#fffdf7" stroke="#d97a4a" stroke-width="2"/>
      <polygon points="30,0 50,0 47,28 33,28" fill="#fffdf7" stroke="#4b9d93" stroke-width="2"/>
    </g>
  </svg>`;
}

function rentalPartyDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef6ee" stroke="#9bc6a4" stroke-width="2"/>
    <g class="confetti" fill="#e07a52"><rect x="74" y="18" width="9" height="9" rx="2"/></g>
    <g class="confetti confetti-2" fill="#f0b93c"><rect x="228" y="16" width="9" height="9" rx="2"/></g>
    <g class="confetti confetti-3" fill="#4b9d93"><rect x="378" y="20" width="9" height="9" rx="2"/></g>
    ${peerBust(38, 50, "#4a3326", "#e07a52", "peer-sway", 0.92)}
    ${leaderBust(134, 44, "#4b9d93", "cheer-jump", "happy", 0.96)}
    ${peerBust(238, 50, "#2c4654", "#3b6ea5", "peer-sway peer-sway-2", 0.92)}
    <g transform="translate(334, 60)">
      <g transform="rotate(-14 26 42)">
        <polygon points="10,14 42,14 36,64 16,64" fill="#fffdf7" stroke="#d97a4a" stroke-width="2.6"/>
        <rect x="13" y="26" width="26" height="8" fill="#d97a4a"/>
      </g>
      <g transform="rotate(14 70 42)">
        <polygon points="54,14 86,14 80,64 60,64" fill="#fffdf7" stroke="#4b9d93" stroke-width="2.6"/>
        <rect x="57" y="26" width="26" height="8" fill="#4b9d93"/>
      </g>
      <g class="sparkle" fill="#f0b93c"><polygon points="48,2 51,10 59,13 51,16 48,24 45,16 37,13 45,10"/></g>
    </g>
  </svg>`;
}

/* =========================================================
 * #23の霊園ツアー (W7 班・交流) 合同班会・霊園散策 → 散策後のカフェ談義
 * ========================================================= */
function cemeteryTourStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf4ec" stroke="#9ec2a5" stroke-width="2"/>
    <circle cx="58" cy="50" r="30" fill="#7ab37e"/>
    <circle cx="92" cy="58" r="24" fill="#639e68"/>
    <rect x="64" y="72" width="12" height="58" fill="#7d5c3b"/>
    <circle cx="400" cy="48" r="28" fill="#7ab37e"/>
    <rect x="394" y="70" width="12" height="60" fill="#7d5c3b"/>
    <path d="M18 134 Q230 116 442 134 V166 H18 Z" fill="#cfd4c8" stroke="#92998a" stroke-width="2"/>
    <g transform="translate(274, 56)">
      <rect x="14" y="0" width="26" height="58" rx="4" fill="#9ea8ad" stroke="#5b666b" stroke-width="2.2"/>
      <rect x="6" y="56" width="42" height="14" rx="3" fill="#828d92" stroke="#5b666b" stroke-width="2"/>
      <rect x="64" y="10" width="24" height="48" rx="4" fill="#b4bec2" stroke="#5b666b" stroke-width="2.2"/>
      <rect x="57" y="56" width="38" height="14" rx="3" fill="#8e999e" stroke="#5b666b" stroke-width="2"/>
    </g>
    ${leaderBust(96, 48, "#4b9d93", "head-bob", "smile", 0.9)}
    ${peerBust(182, 52, "#4a3326", "#e07a52", "peer-sway", 0.88)}
    <g transform="translate(152, 108)">
      <polygon points="0,8 28,2 56,8 84,2 84,38 56,44 28,38 0,44" fill="#fffdf6" stroke="#5c7d6b" stroke-width="2"/>
      <path d="M14 28 Q42 16 70 24" fill="none" stroke="#d97a4a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="70" cy="24" r="3.5" fill="#d97a4a"/>
    </g>
    <g class="sparkle" fill="#f0b93c"><polygon points="246,28 250,37 259,41 250,45 246,54 242,45 233,41 242,37"/></g>
  </svg>`;
}

function cemeteryTourDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f5efe6" stroke="#c9b293" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c"><polygon points="44,28 48,37 57,41 48,45 44,54 40,45 31,41 40,37"/></g>
    <g class="sparkle sparkle-2" fill="#4b9d93"><polygon points="416,30 419,37 426,40 419,43 416,50 413,43 406,40 413,37"/></g>
    ${leaderBust(46, 46, "#4b9d93", "cheer-jump", "happy", 0.94)}
    ${peerBust(336, 50, "#4a3326", "#e07a52", "peer-sway", 0.9)}
    <g transform="translate(158, 42)">
      <rect x="0" y="66" width="150" height="52" rx="9" fill="#d9b789" stroke="#856138" stroke-width="2.2"/>
      <rect x="20" y="34" width="36" height="36" rx="7" fill="#fffdf7" stroke="#6e4b2c" stroke-width="2.2"/>
      <path d="M56 44 q10 0 10 9 t-10 9" fill="none" stroke="#6e4b2c" stroke-width="2.2"/>
      <rect x="92" y="34" width="36" height="36" rx="7" fill="#fffdf7" stroke="#6e4b2c" stroke-width="2.2"/>
      <path d="M128 44 q10 0 10 9 t-10 9" fill="none" stroke="#6e4b2c" stroke-width="2.2"/>
      <g class="energy-rise"><path d="M38 28 q-5-12 2-20" fill="none" stroke="#8c6d45" stroke-width="2.8" stroke-linecap="round"/></g>
      <g class="energy-rise energy-2"><path d="M110 28 q5-12-2-20" fill="none" stroke="#8c6d45" stroke-width="2.8" stroke-linecap="round"/></g>
      <polygon points="56,82 76,78 96,82 96,104 76,108 56,104" fill="#fffdf6" stroke="#5c7d6b" stroke-width="1.8"/>
    </g>
  </svg>`;
}

export const poolSceneBuilders: Record<
  V13PoolSceneKey,
  (tone: Tone) => string
> = {
  foodParttimeStory: foodParttimeStorySVG,
  foodParttimeDone: foodParttimeDoneSVG,
  templeIncenseStory: templeIncenseStorySVG,
  templeIncenseDone: templeIncenseDoneSVG,
  mysterySolveStory: mysterySolveStorySVG,
  mysterySolveDone: mysterySolveDoneSVG,
  cinemaStory: cinemaStorySVG,
  cinemaDone: cinemaDoneSVG,
  boardgameCafeStory: boardgameCafeStorySVG,
  boardgameCafeDone: boardgameCafeDoneSVG,
  markdownStory: markdownStorySVG,
  markdownDone: markdownDoneSVG,
  ramenStory: ramenStorySVG,
  ramenDone: ramenDoneSVG,
  libraryReadStory: libraryReadStorySVG,
  libraryReadDone: libraryReadDoneSVG,
  sentoStory: sentoStorySVG,
  sentoDone: sentoDoneSVG,
  homeCookStory: homeCookStorySVG,
  homeCookDone: homeCookDoneSVG,
  seniorLectureStory: seniorLectureStorySVG,
  seniorLectureDone: seniorLectureDoneSVG,
  refBookStory: refBookStorySVG,
  refBookDone: refBookDoneSVG,
  karaokeStudyStory: karaokeStudyStorySVG,
  karaokeStudyDone: karaokeStudyDoneSVG,
  shikeprintStory: shikeprintStorySVG,
  shikeprintDone: shikeprintDoneSVG,
  utolClearStory: utolClearStorySVG,
  utolClearDone: utolClearDoneSVG,
  quietReportStory: quietReportStorySVG,
  quietReportDone: quietReportDoneSVG,
  rentalPartyStory: rentalPartyStorySVG,
  rentalPartyDone: rentalPartyDoneSVG,
  cemeteryTourStory: cemeteryTourStorySVG,
  cemeteryTourDone: cemeteryTourDoneSVG,
};
