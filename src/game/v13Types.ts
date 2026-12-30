import type { Face, Tone, WheelLayout } from "./rouletteStories";
import type { V13SceneKey } from "../art/v13Art";

export type { V13ExtraSceneKey, V13SceneKey } from "../art/v13Art";

export type V13Variant = "novel" | "energy" | "climax";

export type SchoolId =
  "hongo_ct" | "oshima_hybrid" | "mountain_visit" | "online_ssh";

export type ActionCardId = "preparation" | "study" | "meeting" | "life";

export type ContentType = "PT" | "PD" | "WS" | "CT";

export interface V13VariantMeta {
  id: V13Variant;
  shortLabel: string;
  label: string;
  summary: string;
}

export interface SchoolOption {
  id: SchoolId;
  name: string;
  projectName: string;
  formatLabel: string;
  areaLabel: string;
  studentAtmosphere: string;
  recruitingNote: string;
}

export interface V13Metrics {
  preparation: number; // 0..99 (時期別の上限キャップあり)
  study: number; // 0..99
  bond: number; // 0..99
  condition: number; // 0..100 (20以下で無理をすると翌週風邪で1週間休み)
}

export interface V13Flags {
  mayPrepCount: number; // 5月（W1〜W3）に企画準備を選んだ回数（0回＝放置ペナルティ）
  thoroughAnalysis: boolean; // W1対象校分析を丁寧に行った
  zoomChecked: boolean; // W2 Zoom連絡で条件を確認した
  zoomStance: "teacher" | "student" | null; // W2 Zoom後の方向感
  surveySent: boolean; // W3 事前アンケートを送付した
  surveyStyle: "structured" | "freeform" | null; // W3 選択式中心 vs 自由記述多め
  localInsiderInfo: boolean; // W3 他班の地元出身者から裏情報を聞いた（合同班会とは別イベント）
  tutorBoost: boolean; // W2 家庭教師バイトで高校範囲を復習した
  brokeExamBreak: boolean; // W4 試験休みに企画準備を強行した
  examForceStyle: "solo_ai" | "empty_mtg" | null; // W4 強行時のS1 / S2
  caughtCold: boolean; // コンディション低下で風邪ダウンを経験した
  mayAutoFallback: boolean; // 5月に企画準備0回で統括が最低限回したフラグ
  junePrepCount: number; // 6月前半（W5〜W6）に企画準備を選んだ回数
  juneAutoFallback: boolean; // W6でコンセプトが未決のため統括の仮案で進めた
  surveyInsight: "daily" | "meaning" | "followup" | "fallback" | null; // W5集計で掴んだ傾向
  conceptAxis: "todai" | "daily" | "career" | null; // W6で決定したコンセプト軸
  romanceRoute: boolean; // W6班会から自然に入った恋愛ルート
  selectedContents: ContentType[]; // W7〜W9で選んだメインコンテンツ
  pdSpeaker: "rookie" | "senior" | null; // PD登壇者の構成
  contentDraftCount: number; // W7〜W9の制作積み上げ回数
  polishDone: boolean; // 互換用。どちらかの調整を実施した
  polishTextDone: boolean;
  polishTimeDone: boolean;
  jointMeetingDone: boolean; // W7 他班との合同班会に参加した
  mediationDone: boolean; // W8 統括とコン担の認識ズレを仲裁した（O1）
  rookieFollowUp: boolean; // W9 mtgに来ていない新入生へDMフォローした（O2）
  wikiRead: boolean; // W5 団体のWikiを読みふけった
  sendaiTripDone: boolean; // W12 常磐線で仙台へ大回り乗車旅をした（S11）
  practiceDone: boolean; // W10 本番想定リハーサル・現地準備を完了した
  provisionalPracticeDone: boolean; // W10 (仮)資料のまま練習会を実施した
  practiceStyle:
    | "route_check"
    | "local_dl"
    | "hybrid_check"
    | "student_check"
    | "timing"
    | "rush"
    | null;
  romanceDeepened: boolean; // W10 班会（恋愛ルート）帰り道の本音トーク
  brokeFinalExamBreak: boolean; // W11 試験休み②に企画準備を強行した
  readthroughDone: boolean; // W12 読み合わせを実施した
  noContradiction: boolean; // W12 高校生用・大学生用資料を1ページずつ突き合わせた
  localBackupDone: boolean; // W12（またはW10）全員の端末へローカル保存＆進行キュー確認
  netCafeDone: boolean; // W12 旅行先からネカフェ個室でオンライン確認に参加した（S12）
  romanceSealed: boolean; // W12 班会（恋愛ルート）本番終了まで告白を封印して健闘を誓った
}

export interface V13StoryChoice {
  id: string;
  label: string;
  preview: string;
}

export interface V13ActionCard {
  id: ActionCardId;
  categoryLabel: string; // 企画作成 / 勉強 / 班・交流 / 趣味・大学生活
  planTitle: string; // 今週具体的にやることのタイトル
  planSummary: string; // 選ぶ前に中身がわかる短い説明
  sceneKey: V13SceneKey;
  disabled?: boolean;
  disabledReason?: string;
  badge?: string; // 例: 「試験休み中」
}

export interface V13EpisodeInstance {
  actionId: ActionCardId;
  variantId?: string;
  categoryLabel: string;
  title: string;
  body: string;
  sceneKey: V13SceneKey;
  resultSceneKey?: V13SceneKey;
  choices?: readonly V13StoryChoice[];
  resolved?: {
    choiceLabel?: string;
    outcomeBody: string;
    tone: Tone;
    deltas: Partial<V13Metrics>;
    beforeMetrics: V13Metrics;
    afterMetrics: V13Metrics;
    resultSceneKey?: V13SceneKey;
  };
}

export interface V13LogEntry {
  id: string;
  week: number;
  calendarLabel: string;
  categoryLabel: string;
  title: string;
  body: string;
  sceneKey: V13SceneKey;
  tone: Tone;
  deltas?: Partial<V13Metrics>;
}

export interface V13MidtermDetail {
  text: string;
  outcome: "good" | "bad" | "neutral";
}

export interface V13MidtermResult {
  title: string;
  tone: Tone;
  face?: Face;
  summary: string;
  details: readonly V13MidtermDetail[];
  sceneKey?: V13SceneKey;
}

export interface V13LiveScene extends V13MidtermDetail {
  id: string;
  kicker: string;
  title: string;
  sceneKey: V13SceneKey;
}

export interface V13LiveDecisionChoice {
  id: string;
  label: string;
  outcomeBody: string;
  resultSceneKey?: V13SceneKey;
  tone: Tone;
}

export interface V13LiveDecision {
  title: string;
  body: string;
  sceneKey: V13SceneKey;
  choices: readonly [V13LiveDecisionChoice, V13LiveDecisionChoice];
  resolvedChoiceId?: string;
  resolvedBody?: string;
  resolvedTone?: Tone;
  resolvedSceneKey?: V13SceneKey;
}

export interface V13LiveCallResult {
  face: Face;
  tone: Tone;
  title: string;
  body: string;
  sceneKey: V13SceneKey;
}

export interface V13LiveResult extends V13MidtermResult {
  scenes: readonly V13LiveScene[];
  decision?: V13LiveDecision;
  phoneCall?: {
    title: string;
    body: string;
    sceneKey: V13SceneKey;
    result?: V13LiveCallResult;
  };
}

export type V13RomanceChoiceId = "confess" | "keep";

interface V13RomanceChoiceOption {
  id: V13RomanceChoiceId;
  label: string;
}

export interface V13RomanceChoice {
  title: string;
  body: string;
  sceneKey: "romanceChoiceStory";
  choices: readonly [V13RomanceChoiceOption, V13RomanceChoiceOption];
}

export interface V13RomanceEpilogue {
  title: string;
  body: string;
  tone: Tone;
  sceneKey: "romanceEnding";
}

export interface V13AfterpartyResult {
  title: string;
  tone: Tone;
  summary: string;
  details: readonly V13MidtermDetail[];
  sceneKey: "afterpartyDone" | "afterpartyYukariDone";
}

export interface V13CampResult {
  title: string;
  tone: Tone;
  summary: string;
  sceneKey: "summerCampAllDone";
  details: readonly V13MidtermDetail[];
  /** Legacy UI field. The epilogue now lives on V13GameState. */
  romanceEpilogue?: V13RomanceEpilogue | null;
}

export interface V13CausalLink {
  id: string;
  weekLabel: string;
  cause: string;
  effect: string;
  tone: Tone;
}

export interface V13FinalSummary {
  overallTitle: string;
  overallNote: string;
  aftermathBody: string;
  shinkansenNote: string | null;
  highlights: readonly V13MidtermDetail[];
  causalLinks: V13CausalLink[];
}

export type V13Phase =
  | "cutin" // 週頭カットイン（第W週 / 試験休み / 風邪ダウン / 本番週）
  | "energy_roll" // 方式2のみ：今週の行動回数ルーレット（1〜3回）
  | "choose_actions" // 今週の具体予定4枚から一気に必要数を選んで確定
  | "event_play" // 選んだ行動を1つずつ体験（1行動＝1話＋直結選択）
  | "midterm_ready" // W4終了時：中間レポート・テスト判定（方式3はルーレット）
  | "midterm_result" // 中間判定の結果
  | "finals_ready" // W11終了時：期末テスト＆進振り判定（方式3はルーレット）
  | "finals_result" // 期末テスト＆進振り判定の結果
  | "live_ready" // W13：企画本番
  | "live_result" // 企画本番の結果＆蓄積ハイライト回収
  | "afterparty_result"
  | "camp_result"
  | "romance_choice"
  | "romance_result"
  | "final_summary"; // W13：エピローグ後日談＆全13週SVGダイジェスト

export type V13WeeklyPlanVariants = Readonly<
  Record<number, Readonly<Partial<Record<ActionCardId, string>>>>
>;

export interface V13GameState {
  variant: V13Variant;
  teamName: string;
  schoolId: SchoolId;
  week: number; // 1..maxWeeks
  seed: number;
  weeklyPlanVariants: V13WeeklyPlanVariants;
  maxWeeks: number; // 13（5月〜8月本番・夏合宿・エピローグ完結）
  metrics: V13Metrics;
  flags: V13Flags;

  phase: V13Phase;
  cutinTitle: string;
  cutinSubtitle: string;
  cutinKind: "normal" | "exam" | "cold" | "climax";

  weekActionLimit: number; // 0(風邪) / 1 / 2 / 3
  actionCountNote: string | null;
  pendingColdWeek: boolean; // 体調20以下で無理をしたフラグ → 翌週風邪ダウン

  // 今週選んだ行動のキュー（1つずつ順番に再生）
  queuedActions: ActionCardId[];
  weeklyMeetingRomance?: boolean;
  activeEpisode: V13EpisodeInstance | null;

  midtermResult: V13MidtermResult | null;
  finalsResult: V13MidtermResult | null;
  liveResult: V13LiveResult | null;
  afterpartyResult: V13AfterpartyResult | null;
  campResult: V13CampResult | null;
  romanceChoice?: V13RomanceChoice;
  romanceEpilogue: V13RomanceEpilogue | null;
  finalSummary: V13FinalSummary | null;
  aftermathSceneKey?: V13SceneKey;
  logs: V13LogEntry[];
}

export interface ActionCountWheelInfo {
  wheel: WheelLayout;
  conditionLabel: string;
  hint: string;
}

export interface MidtermWheelInfo {
  wheel: WheelLayout;
  readinessLabel: string;
  capNote?: string | null;
}
