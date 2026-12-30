import {
  faces,
  type Activity,
  type Face,
  type WheelLayout,
} from "./rouletteStories";

export const sectorDegrees = 360 / faces.length;
export const chargeBarFullMs = 1000;
export const chargeTrembleRampMs = 1000;
export const maxChargeMs = chargeBarFullMs + chargeTrembleRampMs;
export const maxChargeWindupDeg = -60;

export function easeOutQuint(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return 1 - (1 - clamped) ** 5;
}

export function easeOutCubic(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return 1 - (1 - clamped) ** 3;
}

export function chargeBarProgress(elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  return Math.min(1, elapsedMs / chargeBarFullMs);
}

export function chargeTrembleIntensity(elapsedMs: number): number {
  if (elapsedMs < chargeBarFullMs) return 0;
  return Math.min(1, (elapsedMs - chargeBarFullMs) / chargeTrembleRampMs);
}

export function isChargeTrembling(elapsedMs: number): boolean {
  return elapsedMs >= chargeBarFullMs;
}

export function chargeWindupAngle(elapsedMs: number): number {
  const bar = chargeBarProgress(elapsedMs);
  if (bar <= 0) return 0;
  if (bar >= 1) return maxChargeWindupDeg;
  return maxChargeWindupDeg * easeOutCubic(bar);
}

export function chargePowerRatio(elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  return Math.min(1, elapsedMs / maxChargeMs);
}

export function spinAngleAtProgress(
  startAngleDeg: number,
  targetAngleDeg: number,
  progress: number,
): number {
  return (
    startAngleDeg + (targetAngleDeg - startAngleDeg) * easeOutQuint(progress)
  );
}

export function targetRotationForFace(face: Face, spins: number): number {
  return spins * 360 - (face - 1) * sectorDegrees;
}

export function faceAtRotation(angleDeg: number): Face {
  const normalized = ((-angleDeg % 360) + 360) % 360;
  const index = Math.floor(
    ((normalized + sectorDegrees / 2) % 360) / sectorDegrees,
  );
  return faces[index];
}

export const ranks = [
  "G",
  "F",
  "E",
  "D",
  "C",
  "B",
  "A",
  "S",
  "SS",
  "SSS",
] as const;

export type Rank = (typeof ranks)[number];

export const pointsPerRank = 10;
export const maxStatusPoints = ranks.length * pointsPerRank - 1;
export const startingStatusPoints = 5;

export type RankInfo = {
  rank: Rank;
  index: number;
  points: number;
  inRank: number;
  neededForNext: number | null;
  nextRank: Rank | null;
  progressPercent: number;
  isMax: boolean;
};

export function clampStatusPoints(points: number): number {
  return Math.max(0, Math.min(maxStatusPoints, Math.round(points)));
}

export function rankFromPoints(points: number): RankInfo {
  const clamped = clampStatusPoints(points);
  const index = Math.min(ranks.length - 1, Math.floor(clamped / pointsPerRank));
  const rank = ranks[index];
  const isMax = index === ranks.length - 1;
  const inRank = clamped - index * pointsPerRank;
  const nextRank = isMax ? null : ranks[index + 1];
  const neededForNext = isMax ? null : pointsPerRank - inRank;
  const progressPercent = isMax
    ? 100
    : Math.round((inRank / pointsPerRank) * 100);

  return {
    rank,
    index,
    points: clamped,
    inRank,
    neededForNext,
    nextRank,
    progressPercent,
    isMax,
  };
}

// 1〜10の出目に応じたステータス変化量（企画準備は失敗でも少し前進）
const preparationDeltaByFace: Record<Face, number> = {
  1: 2,
  2: 4,
  3: 6,
  4: 9,
  5: 11,
  6: 13,
  7: 16,
  8: 19,
  9: 22,
  10: 25,
};

const standardDeltaByFace: Record<Face, number> = {
  1: -6,
  2: -4,
  3: -2,
  4: 8,
  5: 11,
  6: 14,
  7: 17,
  8: 20,
  9: 23,
  10: 26,
};

export function statusDeltaForRoll(
  activity: Activity,
  face: Face,
  scale = 1,
): number {
  const base =
    activity === "preparation"
      ? preparationDeltaByFace[face]
      : standardDeltaByFace[face];
  if (scale === 1) return base;
  const scaled = Math.round(base * scale);
  if (scaled === 0) return base > 0 ? 1 : -1;
  return scaled;
}

export function makeWheel(
  bad: number,
  normal: number,
  good: number,
): WheelLayout {
  const sectors = [
    ...Array.from({ length: bad }, () => "bad" as const),
    ...Array.from({ length: normal }, () => "normal" as const),
    ...Array.from({ length: good }, () => "good" as const),
  ];
  if (sectors.length !== 10) {
    throw new Error(`WheelLayout must have 10 sectors, got ${sectors.length}`);
  }
  return sectors as unknown as WheelLayout;
}

// 週間ルーレット（10枠）：ランク帯ごとに×を減らし◎を増やす
export function weeklyWheelForPoints(points: number): WheelLayout {
  const { index } = rankFromPoints(points);
  if (index >= 8) return makeWheel(1, 3, 6); // SS〜SSS
  if (index >= 6) return makeWheel(2, 3, 5); // A〜S
  if (index >= 4) return makeWheel(2, 4, 4); // C〜B
  if (index >= 2) return makeWheel(3, 4, 3); // E〜D
  return makeWheel(3, 5, 2); // G〜F
}

// 晴れ舞台ルーレット（10枠）：G〜SSSの全10ランクで細かく変化
const milestoneWheelsByRank: readonly WheelLayout[] = [
  makeWheel(6, 3, 1), // G
  makeWheel(5, 3, 2), // F
  makeWheel(4, 4, 2), // E
  makeWheel(4, 3, 3), // D
  makeWheel(3, 4, 3), // C
  makeWheel(3, 3, 4), // B
  makeWheel(2, 3, 5), // A
  makeWheel(2, 2, 6), // S
  makeWheel(1, 3, 6), // SS
  makeWheel(1, 2, 7), // SSS
];

export function milestoneWheelForPoints(points: number): WheelLayout {
  const { index } = rankFromPoints(points);
  return milestoneWheelsByRank[index];
}
