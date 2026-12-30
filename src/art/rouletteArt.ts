import type { Tone } from "../game/rouletteStories";

export const storySceneKeys = [
  "map",
  "walk",
  "workshop",
  "readthrough",
  "yakiniku",
  "karaoke",
  "drive",
  "party",
  "lecture",
  "english",
  "sports",
  "examPrep",
  "milestone-study",
  "milestone-preparation",
  "milestone-meeting",
] as const;

export type StorySceneKey = (typeof storySceneKeys)[number];

// 既存の personSVG と同じ絵柄を部位ごとの <g> に分け、パペット風にアニメーション可能にする
export function puppetPersonSVG(
  type: string,
  value: number,
  mood: "auto" | "celebrate" | "slump" = "auto",
) {
  const tired = value < 40;
  const happy = value >= 70;
  const celebrating = mood === "celebrate";
  const slumping = mood === "slump";
  const hair =
    type === "rookie" ? "#604231" : type === "team" ? "#2b4852" : "#3c3b4f";
  const shirt =
    type === "rookie" ? "#e8a24e" : type === "team" ? "#4b9d93" : "#678cb9";

  // 疲れている時はランクアップでも無理な満面笑顔にせず、ホッと小さく笑う表情にする
  let mouth: string;
  let eyes: string;
  let ariaMood: string;
  if (slumping) {
    mouth = "M56 78 Q65 71 74 78";
    eyes = '<path d="M49 60l10 3m13 0l10-3"/>';
    ariaMood = "しょんぼりした";
  } else if (tired && celebrating) {
    mouth = "M58 75 Q65 81 72 75";
    eyes = '<path d="M49 61l10 2m13 0l10-2"/>';
    ariaMood = "疲れながらもほっと笑う";
  } else if (tired) {
    mouth = "M56 77 Q65 71 74 77";
    eyes = '<path d="M49 60l10 3m13 0l10-3"/>';
    ariaMood = "疲れた";
  } else if (celebrating || happy) {
    mouth = "M55 71 Q65 87 76 71";
    eyes = '<path d="M49 64q5-7 10 0m13 0q5-7 10 0"/>';
    ariaMood = "うれしそうな";
  } else {
    mouth = "M58 75 Q65 80 73 75";
    eyes = '<path d="M54 61v4m22-4v4"/>';
    ariaMood = "落ち着いた";
  }

  const skin = tired ? "#ecd1b5" : "#f6d3b4";

  return `<svg class="puppet-svg" viewBox="0 0 130 185" role="img" aria-label="${ariaMood}表情">
    <ellipse class="puppet-shadow" cx="65" cy="177" rx="43" ry="6" fill="#668c7826"/>
    <g class="puppet-body">
      <g class="puppet-legs">
        <path d="M43 145l-2 27h19l5-23 5 23h19l-3-27" fill="#3d5260" stroke="#29404b" stroke-width="2.5"/>
        <path d="M38 171h23v8H34q-2-5 4-8m32 0h20q8 4 6 8H70" fill="#fff9e8" stroke="#29404b" stroke-width="2.5"/>
      </g>
      <g class="puppet-upper">
        <g class="puppet-arm-left">
          <path d="M41 96l-9 2q-10 14-13 29l10 4 17-24" fill="${shirt}" stroke="#29404b" stroke-width="2.5"/>
          <path d="M18 126q-6 15 4 17 10 1 10-14" fill="#f6c9a8" stroke="#29404b" stroke-width="2.5"/>
        </g>
        <g class="puppet-arm-right">
          <path d="M89 96l9 2q10 14 13 29l-10 4-17-24" fill="${shirt}" stroke="#29404b" stroke-width="2.5"/>
          <path d="M101 129q0 15 10 14 10-2 3-17" fill="#f6c9a8" stroke="#29404b" stroke-width="2.5"/>
        </g>
        <g class="puppet-torso">
          <path d="M41 95q24-13 48 0l10 54H30z" fill="${shirt}" stroke="#29404b" stroke-width="2.5"/>
          <path d="M53 107l12 7 12-7" fill="none" stroke="#fff9e8" stroke-width="3"/>
          ${type === "solo" ? '<path d="M51 127h28v12H51z" fill="#fff8e7" stroke="#29404b" stroke-width="1.5"/>' : ""}
        </g>
        <g class="puppet-head">
          <path d="M55 83v18q10 8 20 0V83" fill="#f6c9a8" stroke="#29404b" stroke-width="2.5"/>
          <circle cx="33" cy="61" r="7" fill="#f6c9a8" stroke="#29404b" stroke-width="2"/>
          <circle cx="97" cy="61" r="7" fill="#f6c9a8" stroke="#29404b" stroke-width="2"/>
          <path d="M32 47q-1-32 33-32t33 32v19q-2 27-33 27T32 66z" fill="${skin}" stroke="#29404b" stroke-width="2.5"/>
          <path d="M32 58q-12-37 17-42 23-18 44 4 18 12 5 39l-8-22q-13 6-23-8-8 16-27 14z" fill="${hair}" stroke="#29404b" stroke-width="2.5"/>
          <g fill="none" stroke="#38414b" stroke-width="2.8" stroke-linecap="round">${eyes}<path d="${mouth}"/></g>
          ${tired ? '<path d="M48 70h10m15 0h10" stroke="#c3988a" stroke-width="2"/>' : '<ellipse cx="44" cy="72" rx="6" ry="3" fill="#e9988560"/><ellipse cx="85" cy="72" rx="6" ry="3" fill="#e9988560"/>'}
          ${tired && celebrating ? '<path d="M98 40q4 7 0 11q-4-4 0-11z" fill="#7bbbe0" stroke="#3c6f8c" stroke-width="1.2"/>' : ""}
        </g>
      </g>
    </g>
  </svg>`;
}

function accentForTone(tone: Tone) {
  return tone === "good"
    ? "#245746"
    : tone === "normal"
      ? "#3b7660"
      : "#b8552f";
}

function mapScene(tone: Tone) {
  const routeStroke = accentForTone(tone);
  const badge = tone === "good" ? "★" : tone === "normal" ? "◎" : "？";

  return `<svg class="story-anim-svg story-anim-map" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#eef5e9" stroke="#adc4b0" stroke-width="2"/>
    <g class="map-sheet">
      <path d="M28 24 L102 18 L178 24 L252 18 L252 94 L178 100 L102 94 L28 100 Z" fill="#fffdf6" stroke="#6f8c7a" stroke-width="2.2"/>
      <path d="M102 18 L102 94 M178 24 L178 100" stroke="#cddbc9" stroke-width="1.6" stroke-dasharray="4 3"/>
      <rect x="44" y="34" width="38" height="22" rx="4" fill="#d9eadc" stroke="#7ea28c" stroke-width="1.5"/>
      <text x="63" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#2c5345">赤門</text>
      <rect x="122" y="42" width="44" height="22" rx="4" fill="#f3e6b8" stroke="#b99c4e" stroke-width="1.5"/>
      <text x="144" y="57" text-anchor="middle" font-size="9" font-weight="700" fill="#5e4918">安田講堂</text>
      <rect x="196" y="34" width="42" height="22" rx="4" fill="#d8e7f2" stroke="#6d92ad" stroke-width="1.5"/>
      <text x="217" y="49" text-anchor="middle" font-size="8.5" font-weight="700" fill="#294860">${tone === "bad" ? "弥生も!" : "三四郎池"}</text>
      <path class="map-route-line anim-draw" d="${tone === "bad" ? "M63 62 Q92 88 144 70 T217 62 Q180 92 63 82" : "M63 62 Q98 84 144 68 T217 60"}" fill="none" stroke="${routeStroke}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="180" stroke-dashoffset="0"/>
      <circle class="map-pin pin-1" cx="63" cy="62" r="5" fill="#d96b43" stroke="#fffdf6" stroke-width="1.8"/>
      <circle class="map-pin pin-2" cx="144" cy="68" r="5" fill="#2f7d5f" stroke="#fffdf6" stroke-width="1.8"/>
      <circle class="map-pin pin-3" cx="217" cy="60" r="5" fill="#3a6ea5" stroke="#fffdf6" stroke-width="1.8"/>
      <g class="map-badge">
        <circle cx="242" cy="30" r="11" fill="${routeStroke}"/>
        <text x="242" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${badge}</text>
      </g>
    </g>
  </svg>`;
}

function walkScene(tone: Tone) {
  const accent = accentForTone(tone);
  const timeText =
    tone === "good" ? "30分OK" : tone === "normal" ? "60分!" : "ひとり…";
  const steps = [
    { id: 1, x: 34, y: 80, rot: -10 },
    { id: 2, x: 60, y: 86, rot: -5 },
    { id: 3, x: 88, y: 75, rot: 1 },
    { id: 4, x: 116, y: 84, rot: 5 },
    { id: 5, x: 144, y: 77, rot: 10 },
    { id: 6, x: 170, y: 89, rot: 14 },
  ];
  const footprintMarkup = steps
    .map(
      ({ id, x, y, rot }) => `<g class="walk-step walk-step-${id}">
      <g transform="translate(${x} ${y}) rotate(${rot})" fill="${accent}">
        <ellipse cx="-4.2" cy="0" rx="3.4" ry="2.5"/>
        <ellipse cx="2.6" cy="0" rx="4.4" ry="3.1"/>
      </g>
    </g>`,
    )
    .join("");

  return `<svg class="story-anim-svg story-anim-walk" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#eaf4ec" stroke="#a6c4ad" stroke-width="2"/>
    <path d="M16 88 Q98 70 188 86" fill="none" stroke="#d5c7a8" stroke-width="22" stroke-linecap="round"/>
    <path d="M16 88 Q98 70 188 86" fill="none" stroke="#fffdf6" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.8"/>
    <g fill="#73a67b" stroke="#3c6648" stroke-width="1.6">
      <circle cx="42" cy="38" r="13"/>
      <circle cx="56" cy="43" r="10"/>
      <circle cx="156" cy="36" r="12"/>
    </g>
    <path d="M44 50v14M156 48v14" stroke="#7c5b42" stroke-width="3.5" stroke-linecap="round"/>
    ${footprintMarkup}
    <g class="walk-clock">
      <circle cx="226" cy="54" r="26" fill="#fffdf7" stroke="#354f40" stroke-width="2.5"/>
      <circle cx="226" cy="54" r="21" fill="none" stroke="#d9e5db" stroke-width="1.5"/>
      <line x1="226" y1="54" x2="226" y2="41" stroke="#354f40" stroke-width="2.4" stroke-linecap="round"/>
      <line class="walk-clock-hand" x1="226" y1="54" x2="241" y2="54" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="226" cy="54" r="2.6" fill="#354f40"/>
    </g>
    <rect class="scene-pop" x="198" y="84" width="56" height="17" rx="8" fill="${accent}"/>
    <text class="scene-pop" x="226" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${timeText}</text>
  </svg>`;
}

function workshopScene(tone: Tone) {
  const accent = accentForTone(tone);
  return `<svg class="story-anim-svg story-anim-workshop" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#f3f6ec" stroke="#b6c6ad" stroke-width="2"/>
    <path d="M56 92l-8 12M186 92l8 12" stroke="#6c7d72" stroke-width="3" stroke-linecap="round"/>
    <rect x="28" y="18" width="182" height="74" rx="6" fill="#fffdf7" stroke="#648071" stroke-width="2.5"/>
    <rect x="36" y="25" width="76" height="8" rx="3" fill="#d9eadc"/>
    <g class="ws-note ws-note-1">
      <rect x="38" y="40" width="38" height="28" rx="3" fill="#f7df94" stroke="#c8a84a" stroke-width="1.4" transform="rotate(-4 57 54)"/>
      <path d="M44 50h24M44 57h18" stroke="#8a6c22" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g class="ws-note ws-note-2">
      <rect x="86" y="42" width="38" height="28" rx="3" fill="#c7e4e8" stroke="#6e9fa8" stroke-width="1.4" transform="rotate(3 105 56)"/>
      <path d="M92 52h24M92 59h16" stroke="#396670" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g class="ws-note ws-note-3">
      <rect x="134" y="38" width="38" height="28" rx="3" fill="#f3cfc3" stroke="#be836f" stroke-width="1.4" transform="rotate(-2 153 52)"/>
      <path d="M140 48h24M140 55h20" stroke="#7d4736" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g class="ws-slide">
      <rect x="218" y="26" width="46" height="58" rx="5" fill="#fffdf7" stroke="#5c768a" stroke-width="2"/>
      <rect x="224" y="34" width="34" height="16" rx="2" fill="${tone === "bad" ? "#f4c8ba" : "#d6e9df"}"/>
      <path d="M225 58h30M225 66h24M225 74h20" stroke="#7a909e" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="scene-pop">
      <circle cx="241" cy="24" r="10" fill="${accent}"/>
      <text x="241" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${tone === "good" ? "★" : tone === "normal" ? "!" : "☎"}</text>
    </g>
  </svg>`;
}

function readthroughScene(tone: Tone) {
  const accent = accentForTone(tone);
  const slideLabel = tone === "bad" ? "別校向け!?" : "当日クイズ";
  return `<svg class="story-anim-svg story-anim-readthrough" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#eef4f5" stroke="#a6bec4" stroke-width="2"/>
    <g class="rt-script">
      <path d="M26 30 Q62 24 80 32 L80 92 Q62 86 26 92 Z" fill="#fffdf7" stroke="#4d6870" stroke-width="2"/>
      <path d="M80 32 Q98 24 134 30 L134 92 Q98 86 80 92 Z" fill="#f7f4e8" stroke="#4d6870" stroke-width="2"/>
      <path d="M36 44h34M36 54h30M36 64h34M36 74h24" stroke="#7d959c" stroke-width="2" stroke-linecap="round"/>
      <path d="M90 44h34M90 54h28M90 64h32" stroke="#7d959c" stroke-width="2" stroke-linecap="round"/>
      <rect class="rt-highlight" x="88" y="70" width="36" height="8" rx="3" fill="${tone === "bad" ? "#f1b59b" : "#b9dfc4"}"/>
    </g>
    <g class="rt-screen">
      <rect x="152" y="22" width="106" height="68" rx="6" fill="#2c4450" stroke="#223540" stroke-width="2"/>
      <rect x="158" y="28" width="94" height="54" rx="3" fill="#fffdf7"/>
      <g class="rt-slide-card">
        <rect x="164" y="34" width="82" height="18" rx="3" fill="${tone === "bad" ? "#f4c4b2" : "#cfe5d7"}"/>
        <text x="205" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="${tone === "bad" ? "#8c2f14" : "#245746"}">${slideLabel}</text>
        <path d="M168 62h46M168 70h64" stroke="#859ba6" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <path d="M196 90h18l4 8h-26z" fill="#4f6b78"/>
    </g>
    <g class="scene-pop">
      <circle cx="250" cy="24" r="10" fill="${accent}"/>
      <text x="250" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${tone === "good" ? "✓" : tone === "normal" ? "15m" : "！"}</text>
    </g>
  </svg>`;
}

function yakinikuScene(tone: Tone) {
  const accent = accentForTone(tone);
  if (tone === "bad") {
    return `<svg class="story-anim-svg story-anim-yakiniku" viewBox="0 0 280 116" aria-hidden="true">
      <rect x="6" y="8" width="268" height="100" rx="10" fill="#fdf1e7" stroke="#d8b094" stroke-width="2"/>
      <path class="yk-steam yk-steam-1" d="M114 48 q-5-8 0-16 t0-14" fill="none" stroke="#d9a07c" stroke-width="2.6" stroke-linecap="round"/>
      <path class="yk-steam yk-steam-2" d="M140 44 q-5-8 0-16 t0-14" fill="none" stroke="#d9a07c" stroke-width="2.6" stroke-linecap="round"/>
      <path class="yk-steam yk-steam-3" d="M166 48 q-5-8 0-16 t0-14" fill="none" stroke="#d9a07c" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="140" cy="64" rx="52" ry="14" fill="#f3c477" stroke="#8a4b29" stroke-width="2.2"/>
      <path d="M90 66 Q140 104 190 66 Z" fill="#d95b43" stroke="#7d2f1e" stroke-width="2.4"/>
      <path d="M108 78h64" stroke="#f7e3b5" stroke-width="2.2" stroke-dasharray="6 4"/>
      <rect class="scene-pop" x="200" y="24" width="58" height="20" rx="10" fill="${accent}"/>
      <text class="scene-pop" x="229" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">中華に変更</text>
    </svg>`;
  }

  return `<svg class="story-anim-svg story-anim-yakiniku" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#fcf0e6" stroke="#d6ad8e" stroke-width="2"/>
    <ellipse cx="136" cy="72" rx="84" ry="26" fill="#465259" stroke="#2c353b" stroke-width="2.6"/>
    <ellipse cx="136" cy="70" rx="74" ry="20" fill="#703628"/>
    <g stroke="#b7c0c4" stroke-width="1.8">
      <line x1="74" y1="62" x2="198" y2="62"/>
      <line x1="66" y1="70" x2="206" y2="70"/>
      <line x1="74" y1="78" x2="198" y2="78"/>
      <line x1="96" y1="53" x2="96" y2="87"/>
      <line x1="136" y1="50" x2="136" y2="90"/>
      <line x1="176" y1="53" x2="176" y2="87"/>
    </g>
    <g class="yk-meat yk-meat-1">
      <ellipse cx="102" cy="67" rx="18" ry="9" fill="#c95b42" stroke="#6e2a1b" stroke-width="1.8" transform="rotate(-8 102 67)"/>
      <path d="M92 66q10-4 20 0" stroke="#f5cfb8" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="yk-meat yk-meat-2">
      <ellipse cx="144" cy="73" rx="20" ry="9.5" fill="#b84a34" stroke="#6e2a1b" stroke-width="1.8" transform="rotate(6 144 73)"/>
      <path d="M132 73q12-3 24 0" stroke="#f5cfb8" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="yk-meat yk-meat-3">
      <ellipse cx="174" cy="63" rx="14" ry="8" fill="#d97548" stroke="#6e2a1b" stroke-width="1.8" transform="rotate(-10 174 63)"/>
    </g>
    <path class="yk-steam yk-steam-1" d="M98 48 q-6-9 0-18 t0-12" fill="none" stroke="#e09a72" stroke-width="2.6" stroke-linecap="round"/>
    <path class="yk-steam yk-steam-2" d="M138 45 q-6-9 0-18 t0-12" fill="none" stroke="#e09a72" stroke-width="2.6" stroke-linecap="round"/>
    <path class="yk-steam yk-steam-3" d="M174 47 q-6-9 0-18 t0-12" fill="none" stroke="#e09a72" stroke-width="2.6" stroke-linecap="round"/>
    <rect class="scene-pop" x="206" y="20" width="54" height="20" rx="10" fill="${accent}"/>
    <text class="scene-pop" x="233" y="33" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${tone === "good" ? "大満足!" : "ジュー!"}</text>
  </svg>`;
}

function karaokeScene(tone: Tone) {
  const noteColor =
    tone === "good" ? "#ffd166" : tone === "normal" ? "#8ce0c5" : "#f4a28c";
  return `<svg class="story-anim-svg story-anim-karaoke" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#273654" stroke="#536b94" stroke-width="2"/>
    <line x1="140" y1="8" x2="140" y2="20" stroke="#b9c8e6" stroke-width="2"/>
    <g class="kr-ball">
      <circle cx="140" cy="30" r="13" fill="#dce6f7" stroke="#8aa0c9" stroke-width="1.8"/>
      <path d="M128 30h24M140 17v26M131 22h18M131 38h18" stroke="#7d95c2" stroke-width="1.2"/>
    </g>
    <g class="kr-beam" opacity="0.28">
      <polygon points="140,30 40,104 72,104" fill="#ffe58f"/>
      <polygon points="140,30 208,104 240,104" fill="#80d4ff"/>
    </g>
    <g class="kr-mic">
      <path d="M126 78 L152 54 L160 62 L134 86 Z" fill="#4f5f78" stroke="#e9eef7" stroke-width="1.8"/>
      <circle cx="158" cy="56" r="11" fill="#c7d2e3" stroke="#e9eef7" stroke-width="1.8"/>
      <path d="M150 50l14 12" stroke="#596a85" stroke-width="2"/>
      <path d="M128 84 Q112 94 102 104" fill="none" stroke="#99acc9" stroke-width="2.2"/>
    </g>
    <text class="kr-note kr-note-1" x="64" y="72" font-size="20" font-weight="800" fill="${noteColor}">♪</text>
    <text class="kr-note kr-note-2" x="202" y="64" font-size="22" font-weight="800" fill="${noteColor}">♫</text>
    <text class="kr-note kr-note-3" x="92" y="48" font-size="16" font-weight="800" fill="#ffb4c6">${tone === "bad" ? "…" : "♪"}</text>
  </svg>`;
}

function driveScene(tone: Tone) {
  const sky =
    tone === "good" ? "#cdebfa" : tone === "normal" ? "#e1f0e3" : "#f5d7c4";
  const carColor =
    tone === "good" ? "#3b8c7e" : tone === "normal" ? "#4e7fb2" : "#c7684a";
  return `<svg class="story-anim-svg story-anim-drive" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="${sky}" stroke="#95b3bd" stroke-width="2"/>
    ${
      tone === "good"
        ? '<circle cx="236" cy="30" r="11" fill="#ffd166"/><path d="M6 66 Q76 58 146 66 T274 64 L274 78 L6 78 Z" fill="#5aa9d6"/>'
        : tone === "normal"
          ? '<path d="M6 74 Q74 36 146 66 T274 56 L274 78 L6 78 Z" fill="#8bbd94"/>'
          : '<path d="M6 74 Q84 44 166 66 T274 52 L274 78 L6 78 Z" fill="#b48a78"/><rect x="218" y="20" width="44" height="18" rx="4" fill="#c43838"/><text x="240" y="32" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">15:00</text>'
    }
    <g class="drv-cloud" fill="#fffdf7" opacity="0.9">
      <ellipse cx="64" cy="30" rx="16" ry="7"/>
      <ellipse cx="78" cy="28" rx="12" ry="6"/>
      <ellipse cx="176" cy="36" rx="14" ry="6"/>
    </g>
    <rect x="6" y="76" width="268" height="32" rx="4" fill="#5c6870"/>
    <line class="drv-road" x1="16" y1="92" x2="264" y2="92" stroke="#fff7d6" stroke-width="3" stroke-dasharray="18 14"/>
    <g class="drv-car">
      <path d="M84 78 L96 58 H154 L170 78 Z" fill="${carColor}" stroke="#263842" stroke-width="2.2"/>
      <rect x="74" y="74" width="110" height="18" rx="6" fill="${carColor}" stroke="#263842" stroke-width="2.2"/>
      <path d="M100 62 H124 V74 H92 Z M130 62 H150 L160 74 H130 Z" fill="#e6f5fa" stroke="#263842" stroke-width="1.6"/>
      <circle cx="102" cy="92" r="9" fill="#2e3b42" stroke="#fffdf7" stroke-width="2"/>
      <circle cx="158" cy="92" r="9" fill="#2e3b42" stroke="#fffdf7" stroke-width="2"/>
    </g>
  </svg>`;
}

function partyScene(tone: Tone) {
  const accent = accentForTone(tone);
  return `<svg class="story-anim-svg story-anim-party" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#fff6e8" stroke="#d8b98e" stroke-width="2"/>
    <path d="M18 22 Q140 36 262 22" fill="none" stroke="#9b7b56" stroke-width="1.5"/>
    <g class="pt-flags">
      <polygon points="44,24 58,26 50,37" fill="#e87a5d"/>
      <polygon points="88,28 102,29 94,40" fill="#f2c14e"/>
      <polygon points="134,30 148,30 141,42" fill="#4b9d93"/>
      <polygon points="180,29 194,28 188,40" fill="#678cb9"/>
      <polygon points="224,26 238,24 232,37" fill="#e87a5d"/>
    </g>
    <rect x="26" y="82" width="228" height="18" rx="4" fill="#d9b084" stroke="#8a623c" stroke-width="2"/>
    ${
      tone === "good"
        ? `<path class="yk-steam yk-steam-2" d="M140 52 q-5-8 0-16" fill="none" stroke="#d68c45" stroke-width="2.4" stroke-linecap="round"/>
           <rect x="108" y="60" width="64" height="24" rx="8" fill="#526069" stroke="#29353c" stroke-width="2"/>
           <ellipse cx="140" cy="60" rx="30" ry="7" fill="#d9822b" stroke="#29353c" stroke-width="1.8"/>`
        : tone === "normal"
          ? `<circle cx="140" cy="70" r="22" fill="#f2c464" stroke="#a66929" stroke-width="2"/>
             <path d="M140 48v44M118 70h44" stroke="#c78338" stroke-width="1.5"/>
             <circle cx="131" cy="62" r="3.5" fill="#d9534f"/><circle cx="150" cy="64" r="3.5" fill="#d9534f"/><circle cx="142" cy="78" r="3.5" fill="#4b9d93"/>`
          : `<rect x="102" y="62" width="76" height="22" rx="5" fill="#424c52" stroke="#262e33" stroke-width="2"/>
             <circle cx="118" cy="70" r="6" fill="#c97b3b"/><circle cx="140" cy="70" r="6" fill="#c97b3b"/><circle cx="162" cy="70" r="6" fill="#c97b3b"/>
             <circle class="pt-cam-led" cx="246" cy="24" r="5" fill="#e63946"/>`
    }
    <g class="pt-cup-left">
      <polygon points="52,58 72,58 68,82 56,82" fill="#fffdf7" stroke="#354f40" stroke-width="2"/>
      <rect x="54" y="64" width="16" height="6" fill="#f4b942"/>
    </g>
    <g class="pt-cup-right">
      <polygon points="208,58 228,58 224,82 212,82" fill="#fffdf7" stroke="#354f40" stroke-width="2"/>
      <rect x="210" y="64" width="16" height="6" fill="#6fb98f"/>
    </g>
    <text class="scene-pop" x="140" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="${accent}">${tone === "good" ? "スパイス!" : tone === "normal" ? "カンパイ!" : "録画中!?"}</text>
  </svg>`;
}

function lectureScene(tone: Tone) {
  const accent = accentForTone(tone);
  return `<svg class="story-anim-svg story-anim-lecture" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#ebf2f7" stroke="#a4bccd" stroke-width="2"/>
    <rect x="38" y="24" width="124" height="66" rx="6" fill="#2b3d4f" stroke="#1f2d3b" stroke-width="2.2"/>
    <rect x="45" y="31" width="110" height="52" rx="3" fill="#1d2b38"/>
    <path d="M24 90 H176 L168 98 H32 Z" fill="#9fb2c2" stroke="#354b5c" stroke-width="2"/>
    <line class="lec-code lec-code-1" x1="54" y1="43" x2="108" y2="43" stroke="#7dd3a8" stroke-width="3" stroke-linecap="round"/>
    <line class="lec-code lec-code-2" x1="62" y1="53" x2="132" y2="53" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>
    <line class="lec-code lec-code-3" x1="62" y1="63" x2="118" y2="63" stroke="#7ec8e3" stroke-width="3" stroke-linecap="round"/>
    <line class="lec-code lec-code-4" x1="54" y1="73" x2="96" y2="73" stroke="#f4978e" stroke-width="3" stroke-linecap="round"/>
    <g class="lec-clock">
      <circle cx="224" cy="54" r="24" fill="#fffdf7" stroke="#354b5c" stroke-width="2.4"/>
      <line x1="224" y1="54" x2="215" y2="43" stroke="#354b5c" stroke-width="2.4" stroke-linecap="round"/>
      <line class="lec-clock-hand" x1="224" y1="54" x2="224" y2="38" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="224" cy="54" r="2.4" fill="#354b5c"/>
    </g>
    <text class="scene-pop" x="224" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="${accent}">${tone === "bad" ? "11:00 Zzz" : tone === "good" ? "発展クリア!" : "課題に挑戦"}</text>
  </svg>`;
}

function englishScene(tone: Tone) {
  const accent = accentForTone(tone);
  const leftText = tone === "bad" ? "Where?" : "Hello!";
  const rightText =
    tone === "good" ? "Awesome!" : tone === "normal" ? "I see!" : "No file…";
  return `<svg class="story-anim-svg story-anim-english" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#eff5f0" stroke="#aac4b2" stroke-width="2"/>
    <g class="eng-bubble-l">
      <rect x="26" y="20" width="88" height="30" rx="12" fill="#fffdf7" stroke="#4b8378" stroke-width="2"/>
      <polygon points="56,50 68,50 60,59" fill="#fffdf7" stroke="#4b8378" stroke-width="1.8"/>
      <text x="70" y="39" text-anchor="middle" font-size="11" font-weight="800" fill="#245746">${leftText}</text>
    </g>
    <g class="eng-bubble-r">
      <rect x="164" y="22" width="90" height="30" rx="12" fill="${tone === "bad" ? "#fce8df" : "#d9efe3"}" stroke="${accent}" stroke-width="2"/>
      <polygon points="212,52 224,52 220,61" fill="${tone === "bad" ? "#fce8df" : "#d9efe3"}" stroke="${accent}" stroke-width="1.8"/>
      <text x="209" y="41" text-anchor="middle" font-size="10.5" font-weight="800" fill="${accent}">${rightText}</text>
    </g>
    <g class="eng-book">
      <path d="M74 66 Q116 58 140 68 L140 98 Q116 90 74 98 Z" fill="#fffdf7" stroke="#4b6870" stroke-width="2.2"/>
      <path d="M140 68 Q164 58 206 66 L206 98 Q164 90 140 98 Z" fill="#f6f2e4" stroke="#4b6870" stroke-width="2.2"/>
      <path d="M88 76h38M88 85h32M154 76h38M154 85h30" stroke="#7d969c" stroke-width="2" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function sportsScene(tone: Tone) {
  const accent = accentForTone(tone);
  return `<svg class="story-anim-svg story-anim-sports" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#def0da" stroke="#98bf93" stroke-width="2"/>
    <rect x="6" y="72" width="268" height="36" rx="4" fill="#77b26d"/>
    <line x1="20" y1="84" x2="260" y2="84" stroke="#e9f6e6" stroke-width="2"/>
    <g class="sp-net">
      <path d="M196 34 H254 V84 H196 Z" fill="#ffffff40" stroke="#ffffff" stroke-width="3"/>
      <path d="M210 34v50M225 34v50M240 34v50M196 48h58M196 62h58M196 74h58" stroke="#ffffffaa" stroke-width="1.4"/>
    </g>
    <g class="sp-ball" data-tone="${tone}">
      <circle cx="72" cy="74" r="14" fill="#fffdf7" stroke="#2b3d47" stroke-width="2.2"/>
      <polygon points="72,66 78,71 75,78 69,78 66,71" fill="#2b3d47"/>
    </g>
    <text class="scene-pop" x="140" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">${tone === "good" ? "GOAL!!" : tone === "normal" ? "ナイスパス!" : "Zzz…"}</text>
  </svg>`;
}

function examPrepScene(tone: Tone) {
  const accent = accentForTone(tone);
  return `<svg class="story-anim-svg story-anim-examPrep" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#f5f3e9" stroke="#c3bca3" stroke-width="2"/>
    <rect x="26" y="64" width="60" height="16" rx="3" fill="#678cb9" stroke="#2d445c" stroke-width="2"/>
    <rect x="30" y="48" width="54" height="16" rx="3" fill="#e8a24e" stroke="#6e4b1f" stroke-width="2"/>
    <rect x="24" y="80" width="66" height="16" rx="3" fill="#4b9d93" stroke="#24524c" stroke-width="2"/>
    <rect x="110" y="24" width="102" height="72" rx="5" fill="#fffdf7" stroke="#5b6e66" stroke-width="2.2"/>
    <line x1="126" y1="24" x2="126" y2="96" stroke="#e4a9a2" stroke-width="1.6"/>
    <line class="ex-line ex-line-1" x1="134" y1="42" x2="196" y2="42" stroke="#466158" stroke-width="2.4" stroke-linecap="round"/>
    <line class="ex-line ex-line-2" x1="134" y1="56" x2="188" y2="56" stroke="#466158" stroke-width="2.4" stroke-linecap="round"/>
    <line class="ex-line ex-line-3" x1="134" y1="70" x2="194" y2="70" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    <g class="ex-pen">
      <path d="M188 72 L222 36 L230 44 L196 80 L185 83 Z" fill="#f2b84b" stroke="#4a3a1b" stroke-width="1.8"/>
      <polygon points="185,83 188,72 196,80" fill="#f6d3b4"/>
    </g>
    <rect class="scene-pop" x="218" y="76" width="46" height="18" rx="9" fill="${accent}"/>
    <text class="scene-pop" x="241" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">${tone === "bad" ? "ピンチ…" : tone === "good" ? "手応え◎" : "集中!"}</text>
  </svg>`;
}

function milestoneStudyScene(tone: Tone) {
  const stampColor =
    tone === "good" ? "#c43838" : tone === "normal" ? "#2c7a57" : "#6c5b7b";
  const grade = tone === "good" ? "優上" : tone === "normal" ? "良" : "不可?";
  return `<svg class="story-anim-svg story-anim-milestone-study" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#f4f2eb" stroke="#b9b5a6" stroke-width="2"/>
    <rect x="52" y="16" width="124" height="84" rx="5" fill="#fffdf7" stroke="#53636c" stroke-width="2.2"/>
    <text x="114" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2c3e48">期末試験</text>
    <line x1="66" y1="40" x2="162" y2="40" stroke="#c7d0d4" stroke-width="1.6"/>
    <line class="ex-line ex-line-1" x1="68" y1="54" x2="148" y2="54" stroke="#445c68" stroke-width="2.4" stroke-linecap="round"/>
    <line class="ex-line ex-line-2" x1="68" y1="68" x2="140" y2="68" stroke="#445c68" stroke-width="2.4" stroke-linecap="round"/>
    <line class="ex-line ex-line-3" x1="68" y1="82" x2="132" y2="82" stroke="#445c68" stroke-width="2.4" stroke-linecap="round"/>
    <g class="ms-st-pencil">
      <path d="M138 78 L166 48 L173 55 L145 85 L135 87 Z" fill="#4b9d93" stroke="#234843" stroke-width="1.8"/>
    </g>
    <g class="ms-st-stamp">
      <circle cx="222" cy="58" r="24" fill="#fffdf7" stroke="${stampColor}" stroke-width="3.2" stroke-dasharray="4 2"/>
      <circle cx="222" cy="58" r="19" fill="none" stroke="${stampColor}" stroke-width="1.6"/>
      <text x="222" y="63" text-anchor="middle" font-size="13" font-weight="900" fill="${stampColor}">${grade}</text>
    </g>
  </svg>`;
}

function milestonePreparationScene(tone: Tone) {
  const accent = accentForTone(tone);
  const bubble1 =
    tone === "good"
      ? "ありがとう!"
      : tone === "normal"
        ? "こっちです!"
        : "閉まってる!?";
  const bubble2 =
    tone === "good"
      ? "納得した!"
      : tone === "normal"
        ? "助かった!"
        : "コンビニへ!";
  return `<svg class="story-anim-svg story-anim-milestone-preparation" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="#e5f2ea" stroke="#99bfa8" stroke-width="2"/>
    <rect x="34" y="48" width="84" height="48" fill="#d9a07c" stroke="#7d4f34" stroke-width="2"/>
    <rect x="62" y="28" width="28" height="24" fill="#c98963" stroke="#7d4f34" stroke-width="2"/>
    <circle cx="76" cy="40" r="6" fill="#fffdf7" stroke="#5c3924" stroke-width="1.5"/>
    <path d="M68 96 V72 Q76 62 84 72 V96 Z" fill="#5c3924"/>
    <g>
      <rect x="142" y="54" width="66" height="26" rx="4" fill="#fffdf7" stroke="#354f40" stroke-width="2"/>
      <line x1="175" y1="80" x2="175" y2="98" stroke="#354f40" stroke-width="3"/>
      <text x="175" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="#245746">大学訪問</text>
    </g>
    <g class="ms-pr-bubble-1">
      <rect x="128" y="18" width="76" height="24" rx="11" fill="#fffdf7" stroke="${accent}" stroke-width="2"/>
      <text x="166" y="33" text-anchor="middle" font-size="9.5" font-weight="800" fill="${accent}">${bubble1}</text>
    </g>
    <g class="ms-pr-bubble-2">
      <rect x="192" y="42" width="74" height="24" rx="11" fill="${tone === "bad" ? "#fce4da" : "#d5efe0"}" stroke="${accent}" stroke-width="2"/>
      <text x="229" y="57" text-anchor="middle" font-size="9.5" font-weight="800" fill="${accent}">${bubble2}</text>
    </g>
  </svg>`;
}

function milestoneMeetingScene(tone: Tone) {
  const sky = tone === "bad" ? "#45425a" : "#1f3554";
  const badge =
    tone === "good"
      ? "この班でよかった"
      : tone === "normal"
        ? "カンパイ!"
        : "はしゃぎすぎ…";
  return `<svg class="story-anim-svg story-anim-milestone-meeting" viewBox="0 0 280 116" aria-hidden="true">
    <rect x="6" y="8" width="268" height="100" rx="10" fill="${sky}" stroke="#546d91" stroke-width="2"/>
    <g fill="#ffe58f">
      <circle class="ms-mt-star ms-mt-star-1" cx="42" cy="28" r="2.6"/>
      <circle class="ms-mt-star ms-mt-star-2" cx="98" cy="22" r="2.2"/>
      <circle class="ms-mt-star ms-mt-star-3" cx="176" cy="26" r="2.8"/>
      <circle class="ms-mt-star ms-mt-star-4" cx="238" cy="24" r="2.2"/>
    </g>
    <path d="M6 84 Q78 52 154 78 T274 68 L274 108 L6 108 Z" fill="#2d574c"/>
    <rect x="6" y="88" width="268" height="20" rx="4" fill="#3c4957"/>
    <g class="ms-mt-bus">
      <rect x="44" y="56" width="112" height="34" rx="7" fill="#f7f4e8" stroke="#243545" stroke-width="2.2"/>
      <rect x="44" y="74" width="112" height="8" fill="#4b9d93"/>
      <rect x="52" y="61" width="18" height="10" rx="2" fill="#9cd3e8"/>
      <rect x="75" y="61" width="18" height="10" rx="2" fill="#9cd3e8"/>
      <rect x="98" y="61" width="18" height="10" rx="2" fill="#9cd3e8"/>
      <rect x="121" y="61" width="26" height="10" rx="2" fill="#ffe29a"/>
      <circle cx="68" cy="90" r="7.5" fill="#1f2830" stroke="#dfe6ed" stroke-width="2"/>
      <circle cx="132" cy="90" r="7.5" fill="#1f2830" stroke="#dfe6ed" stroke-width="2"/>
    </g>
    <g class="scene-pop">
      <rect x="166" y="34" width="96" height="26" rx="12" fill="#fffdf7" stroke="#f2c14e" stroke-width="2"/>
      <text x="214" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="#243a4d">${badge}</text>
    </g>
  </svg>`;
}

const sceneBuilders: Record<StorySceneKey, (tone: Tone) => string> = {
  map: mapScene,
  walk: walkScene,
  workshop: workshopScene,
  readthrough: readthroughScene,
  yakiniku: yakinikuScene,
  karaoke: karaokeScene,
  drive: driveScene,
  party: partyScene,
  lecture: lectureScene,
  english: englishScene,
  sports: sportsScene,
  examPrep: examPrepScene,
  "milestone-study": milestoneStudyScene,
  "milestone-preparation": milestonePreparationScene,
  "milestone-meeting": milestoneMeetingScene,
};

export function storySceneSVG(sceneKey: StorySceneKey, tone: Tone): string {
  return sceneBuilders[sceneKey](tone);
}

export function mapStorySceneSVG(tone: Tone): string {
  return storySceneSVG("map", tone);
}
