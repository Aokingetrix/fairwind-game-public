import {
  clampStatusPoints,
  makeWheel,
  rankFromPoints,
  startingStatusPoints,
} from "./rouletteRank";
import type { Face, Tone, WheelLayout } from "./rouletteStories";
import {
  ACTION_CATEGORY_LABELS,
  drawWeeklyPlanVariants,
  getSchoolOption,
  getWeeklyActionCards,
  getWeeklyPlanVariant,
  isRomanceEligible,
  W12_ORAL_PREPARATION_CARD,
  WEEK_CALENDAR_LABELS,
} from "./v13Events";
import type {
  ActionCardId,
  ActionCountWheelInfo,
  ContentType,
  MidtermWheelInfo,
  SchoolId,
  V13CausalLink,
  V13LiveCallResult,
  V13LiveDecision,
  V13LiveResult,
  V13LiveScene,
  V13EpisodeInstance,
  V13FinalSummary,
  V13Flags,
  V13GameState,
  V13Metrics,
  V13MidtermDetail,
  V13MidtermResult,
  V13RomanceChoiceId,
  V13SceneKey,
  V13StoryChoice,
  V13Variant,
} from "./v13Types";

export const MAY_PREP_CAP = 39; // 5月（分析・Zoom・アンケート期）の企画準備上限＝Dランク最大
export const COLD_THRESHOLD = 20; // コンディション20以下で無理をすると翌週風邪ダウン

export function prepCapForWeek(week: number): number {
  if (week <= 4) return 39;
  if (week <= 6) return 49;
  if (week <= 7) return 59;
  if (week <= 9) return 69;
  if (week <= 11) return 79;
  return 99;
}

export function prepCapLabelForWeek(week: number): string {
  if (week <= 4) return "5月上限（D 90%）に到達";
  if (week <= 6) return "6月前半上限（C 90%）に到達";
  if (week <= 7) return "制作前半上限（B 90%）に到達";
  if (week <= 9) return "制作期上限（A 90%）に到達";
  if (week <= 11) return "練習会上限（S 90%）に到達";
  return "上限なし";
}

function clampCondition(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function applyMetricDeltas(
  metrics: V13Metrics,
  deltas: Partial<V13Metrics>,
  week: number,
  readthroughDone = false,
): V13Metrics {
  const baseCap = prepCapForWeek(week);
  const cap = week >= 12 && !readthroughDone ? Math.min(baseCap, 79) : baseCap;
  const nextPrep = Math.min(
    cap,
    clampStatusPoints(metrics.preparation + (deltas.preparation ?? 0)),
  );
  return {
    preparation: nextPrep,
    study: clampStatusPoints(metrics.study + (deltas.study ?? 0)),
    bond: clampStatusPoints(metrics.bond + (deltas.bond ?? 0)),
    condition: clampCondition(metrics.condition + (deltas.condition ?? 0)),
  };
}

function calendarLabelFor(week: number): string {
  return WEEK_CALENDAR_LABELS[week - 1] ?? `第${week}週`;
}

function hasCompletedStudyThisWeek(state: V13GameState): boolean {
  return state.logs.some(
    (log) =>
      log.week === state.week && log.id.startsWith(`w${state.week}-study-`),
  );
}

function restedWithColdThisWeek(state: V13GameState): boolean {
  return state.logs.some((log) => log.id === `w${state.week}-cold`);
}

function preparedOralRoles(state: V13GameState): boolean {
  return state.logs.some(
    (log) =>
      log.id.startsWith("w12-preparation-") &&
      // Batch 1 used the live-stage art for the oral run-through.
      (log.sceneKey === "readthroughOralDone" ||
        log.sceneKey === "liveStageReady"),
  );
}

function makeDefaultFlags(): V13Flags {
  return {
    mayPrepCount: 0,
    thoroughAnalysis: false,
    zoomChecked: false,
    zoomStance: null,
    surveySent: false,
    surveyStyle: null,
    localInsiderInfo: false,
    tutorBoost: false,
    brokeExamBreak: false,
    examForceStyle: null,
    caughtCold: false,
    mayAutoFallback: false,
    junePrepCount: 0,
    juneAutoFallback: false,
    surveyInsight: null,
    conceptAxis: null,
    romanceRoute: false,
    selectedContents: [],
    pdSpeaker: null,
    contentDraftCount: 0,
    polishDone: false,
    polishTextDone: false,
    polishTimeDone: false,
    jointMeetingDone: false,
    mediationDone: false,
    rookieFollowUp: false,
    wikiRead: false,
    sendaiTripDone: false,
    practiceDone: false,
    provisionalPracticeDone: false,
    practiceStyle: null,
    romanceDeepened: false,
    brokeFinalExamBreak: false,
    readthroughDone: false,
    noContradiction: false,
    localBackupDone: false,
    netCafeDone: false,
    romanceSealed: false,
  };
}

function cloneState(state: V13GameState): V13GameState {
  return {
    ...state,
    metrics: { ...state.metrics },
    flags: {
      ...state.flags,
      selectedContents: [...state.flags.selectedContents],
    },
    queuedActions: [...state.queuedActions],
    logs: [...state.logs],
    activeEpisode: state.activeEpisode
      ? {
          ...state.activeEpisode,
          resolved: state.activeEpisode.resolved
            ? {
                ...state.activeEpisode.resolved,
                deltas: { ...state.activeEpisode.resolved.deltas },
                beforeMetrics: {
                  ...state.activeEpisode.resolved.beforeMetrics,
                },
                afterMetrics: { ...state.activeEpisode.resolved.afterMetrics },
              }
            : undefined,
        }
      : null,
  };
}

export function isExamWeek(week: number): boolean {
  return week === 4 || week === 11;
}

function cutinMetaForWeek(
  week: number,
  isCold: boolean,
): {
  title: string;
  subtitle: string;
  kind: "normal" | "exam" | "cold" | "climax";
} {
  const cal = calendarLabelFor(week);
  if (week === 13) {
    return {
      title: `第${week}週 · ${cal}`,
      subtitle: "いよいよ企画本番！",
      kind: "climax",
    };
  }
  if (isCold) {
    return {
      title: `第${week}週 · ${cal}`,
      subtitle: "風邪で1週間お休み",
      kind: "cold",
    };
  }
  if (isExamWeek(week)) {
    return {
      title: `第${week}週 · ${cal}`,
      subtitle: "試験休み",
      kind: "exam",
    };
  }
  return {
    title: `第${week}週 · ${cal}`,
    subtitle: "",
    kind: "normal",
  };
}

export function createV13State(
  variant: V13Variant,
  schoolId: SchoolId,
  teamName = "1班",
  seed = Math.floor(Math.random() * 0x100000000),
): V13GameState {
  getSchoolOption(schoolId);
  const cleanedName = teamName.trim() || "1班";
  const cutin = cutinMetaForWeek(1, false);

  return {
    variant,
    teamName: cleanedName,
    schoolId,
    seed,
    weeklyPlanVariants: drawWeeklyPlanVariants(seed, schoolId),
    week: 1,
    maxWeeks: 13,
    metrics: {
      preparation: startingStatusPoints,
      study: startingStatusPoints,
      bond: startingStatusPoints,
      condition: 55,
    },
    flags: makeDefaultFlags(),
    phase: "cutin",
    cutinTitle: cutin.title,
    cutinSubtitle: cutin.subtitle,
    cutinKind: cutin.kind,
    weekActionLimit: 2,
    actionCountNote: null,
    pendingColdWeek: false,
    queuedActions: [],
    activeEpisode: null,
    midtermResult: null,
    finalsResult: null,
    liveResult: null,
    afterpartyResult: null,
    campResult: null,
    romanceEpilogue: null,
    finalSummary: null,
    logs: [],
  };
}

export function actionCountWheelForCondition(
  condition: number,
): ActionCountWheelInfo {
  const c = clampCondition(condition);
  if (c <= 25) {
    return {
      wheel: makeWheel(4, 5, 1),
      conditionLabel: "かなりお疲れ",
      hint: "体調が低めなので1回行動になりやすい状態です。",
    };
  }
  if (c < 55) {
    return {
      wheel: makeWheel(3, 5, 2),
      conditionLabel: "少し疲れぎみ",
      hint: "趣味や班会で体調を上げると3回行動が増えます。",
    };
  }
  if (c < 80) {
    return {
      wheel: makeWheel(2, 5, 3),
      conditionLabel: "元気",
      hint: "いいコンディション！3回行動を狙えます。",
    };
  }
  return {
    wheel: makeWheel(1, 5, 4),
    conditionLabel: "絶好調",
    hint: "体調バッチリ！3回行動が出やすい状態です。",
  };
}

export function midtermWheelForStudy(state: V13GameState): MidtermWheelInfo {
  const { study } = state.metrics;
  const info = rankFromPoints(study);
  if (study < 15 || (state.flags.brokeExamBreak && study < 25)) {
    return {
      wheel: makeWheel(6, 4, 0),
      readinessLabel: `勉強ランク ${info.rank}（準備不足）`,
    };
  }
  if (study < 30) {
    return {
      wheel: makeWheel(3, 5, 2),
      readinessLabel: `勉強ランク ${info.rank}`,
    };
  }
  if (study < 45) {
    return {
      wheel: makeWheel(2, 4, 4),
      readinessLabel: `勉強ランク ${info.rank}`,
    };
  }
  return {
    wheel: makeWheel(1, 3, 6),
    readinessLabel: `勉強ランク ${info.rank}（万全）`,
  };
}

export function advanceFromCutin(state: V13GameState): V13GameState {
  if (state.phase !== "cutin") return state;
  const next = cloneState(state);

  // W13 大一番週：行動選択を挟まずそのまま企画本番へ
  if (next.cutinKind === "climax") {
    next.pendingColdWeek = false;
    next.weekActionLimit = 0;
    next.actionCountNote = null;
    next.phase = "live_ready";
    return next;
  }

  // コンディション低下による風邪ダウン週（1週間強制休養）
  if (next.cutinKind === "cold") {
    next.pendingColdWeek = false;
    next.flags.caughtCold = true;
    next.weekActionLimit = 0;
    const deltas: Partial<V13Metrics> = { condition: 40, bond: 3 };
    const beforeMetrics: V13Metrics = { ...next.metrics };
    const afterMetrics = applyMetricDeltas(beforeMetrics, deltas, next.week);
    next.metrics = afterMetrics;
    const body =
      "企画も勉強も欲張って無理をしすぎた結果、風邪で数日ダウンしてしまった！班員たちが「ここは任せてゆっくり休んで！」とフォローしてくれて、体調管理の大切さが身に染みた。";
    const outcomeBody =
      "今週は予定をすべて見送り、しっかり休養して体力を立て直した。";
    next.activeEpisode = {
      actionId: "life",
      categoryLabel: "体調不良",
      title: "無理がたたって風邪でダウン！",
      body,
      sceneKey: "coldRest",
      resultSceneKey: "coldRest",
      resolved: {
        outcomeBody,
        tone: "good",
        deltas,
        beforeMetrics,
        afterMetrics,
        resultSceneKey: "coldRest",
      },
    };
    next.logs.push({
      id: `w${next.week}-cold`,
      week: next.week,
      calendarLabel: calendarLabelFor(next.week),
      categoryLabel: "体調不良",
      title: "風邪で休み、体力を立て直した",
      body: `${body}${outcomeBody}`,
      sceneKey: "coldRest",
      tone: "good",
      deltas,
    });
    next.phase = "event_play";
    return next;
  }

  if (next.variant === "energy") {
    next.phase = "energy_roll";
    return next;
  }

  next.weekActionLimit = 2;
  next.actionCountNote = null;
  next.phase = "choose_actions";
  return next;
}

export function resolveActionCountRoll(
  state: V13GameState,
  face: Face,
): V13GameState {
  if (state.phase !== "energy_roll") return state;
  const next = cloneState(state);
  const { wheel } = actionCountWheelForCondition(next.metrics.condition);
  const tone = wheel[face - 1];
  const rawLimit = tone === "good" ? 3 : tone === "normal" ? 2 : 1;

  // 試験休みは班会が休みなので最大3枚（企画・勉強・趣味）
  const availableCount = getWeeklyActionCards(
    next.week,
    next.schoolId,
    next.flags,
    next.metrics.preparation,
    next.weeklyPlanVariants,
  ).filter((card) => !card.disabled).length;
  next.weekActionLimit = Math.min(rawLimit, availableCount);

  if (tone === "good") {
    next.actionCountNote = `出目 ${face}：体調バッチリ！今週は3つ動けそう`;
  } else if (tone === "normal") {
    next.actionCountNote = `出目 ${face}：いつものペースで2つ進めよう`;
  } else {
    next.actionCountNote = `出目 ${face}：今週はバタバタ…1つに絞って動こう`;
  }

  next.phase = "choose_actions";
  return next;
}

function contentLabel(type: ContentType): string {
  if (type === "CT") return "キャンパス見学";
  if (type === "PT") return "プレゼン発表";
  if (type === "PD") return "パネルディスカッション";
  return "ワークショップ";
}

function contentChoiceFor(type: ContentType, isFirst: boolean): V13StoryChoice {
  const role = isFirst ? "メインコンテンツにする" : "2本目に組む";
  if (type === "CT") {
    return {
      id: "pick_CT",
      label: "定番のキャンパス見学のルートを作り込む",
      preview: "本郷の見どころと日陰・休憩場所まで歩くルートを計画する。",
    };
  }
  if (type === "PT") {
    return {
      id: "pick_PT",
      label: `プレゼン発表を${role}`,
      preview: "東大の学びや進路の視点をわかりやすいスライドで伝える。",
    };
  }
  if (type === "PD") {
    return {
      id: "pick_PD",
      label: `パネルディスカッションを${role}`,
      preview: "大学生の等身大の体験談や質問を掛け合いで楽しく届ける。",
    };
  }
  return {
    id: "pick_WS",
    label: `ワークショップを${role}`,
    preview: "高校生自身が手を動かして考える体験型の時間を組み立てる。",
  };
}

function contentPoolForSchool(schoolId: SchoolId): ContentType[] {
  return schoolId === "hongo_ct" ? ["CT", "PD", "WS"] : ["PT", "PD", "WS"];
}

const SCHOOL_CAREER_PERSPECTIVES = {
  online_ssh: {
    teacher: "東大も進路の視野に入れてほしい",
    student: "地方国公立に推薦で進学先を決めたい生徒が多い",
    quote: "探究活動を続けて、地方国公立に推薦で行きたいです",
    axes: {
      todai: "東大でできる学びをまっすぐ伝える",
      daily: "探究活動や推薦への関心に寄り添う",
      career: "地方国公立も東大も含めて進学先を考える",
    },
  },
  oshima_hybrid: {
    teacher: "島の外の大学にも興味を持ってほしい",
    student: "高校を出たら島内で就職してもいいと考える生徒もいる",
    quote: "高校を出たら、島の中で働くのもいいと思っています",
    axes: {
      todai: "島の外の大学での学びをまっすぐ伝える",
      daily: "島内で働くことや日常の悩みに寄り添う",
      career: "島内での就職と島外への進学を選択肢として示す",
    },
  },
} satisfies Partial<
  Record<
    SchoolId,
    {
      teacher: string;
      student: string;
      quote: string;
      axes: Record<"todai" | "daily" | "career", string>;
    }
  >
>;

function buildEpisodeForAction(
  state: V13GameState,
  actionId: ActionCardId,
): V13EpisodeInstance {
  const school = getSchoolOption(state.schoolId);
  const week = state.week;

  const makeAutoResolved = (
    outcomeBody: string,
    tone: Tone,
    deltas: Partial<V13Metrics>,
    resultSceneKey: V13SceneKey,
  ) => {
    const beforeMetrics: V13Metrics = { ...state.metrics };
    const afterMetrics = applyMetricDeltas(
      beforeMetrics,
      deltas,
      week,
      state.flags.readthroughDone,
    );
    return {
      outcomeBody,
      tone,
      deltas,
      beforeMetrics,
      afterMetrics,
      resultSceneKey,
    };
  };

  const romance = state.weeklyMeetingRomance ?? isRomanceEligible(state);
  const planVariant = getWeeklyPlanVariant(
    week,
    actionId,
    state.weeklyPlanVariants,
    romance,
  );
  if (planVariant) {
    const { id, title, body, outcomeBody, sceneKey, resultSceneKey, deltas } =
      planVariant;
    return {
      actionId,
      variantId: id,
      categoryLabel: ACTION_CATEGORY_LABELS[actionId],
      title,
      body,
      sceneKey,
      resultSceneKey,
      resolved: makeAutoResolved(outcomeBody, "good", deltas, resultSceneKey),
    };
  }

  if (actionId === "preparation") {
    const perspective =
      state.schoolId === "online_ssh" || state.schoolId === "oshima_hybrid"
        ? SCHOOL_CAREER_PERSPECTIVES[state.schoolId]
        : undefined;
    // 本郷の定番ルートは、作成2枠を室内企画に使っても当日の行程に入る。
    const standardTourLead =
      state.schoolId === "hongo_ct"
        ? "本郷ツアーには、定番ルートでのキャンパス見学が入っている。"
        : "";
    if (week === 1) {
      const schoolSpecificLead =
        state.schoolId === "mountain_visit"
          ? `${school.name}の進学実績を見ると、医学部や地元国公立が圧倒的で東大合格者は数年に1人レベル。年間行事予定表を読むと、夏期講習の合間を縫って開催することになりそうだ。先生に聞くことを議事録にまとめた。`
          : state.schoolId === "online_ssh"
            ? `${school.name}はSSH指定校で探究活動が盛んだ。進学実績では地方国公立が目に留まる。年間行事予定表や過去の実施報告書まで読み込み、先生に聞くことを議事録にまとめた。`
            : state.schoolId === "oshima_hybrid"
              ? `${school.name}は離島からの依頼で、現地へ行くメンバーとオンライン参加のメンバーをどう組み合わせるかが悩みどころ。HPと過去の実施報告書を確認し、先生に聞くことを議事録にまとめた。`
              : `${school.name}のHPを開いたところ、更新が少し古くて情報が少ない！みんなの高校情報やドライブに残っていた2年前の実施報告書も併せて読み込み、Zoom連絡のための議事録を作った。`;
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: `${school.name}の対象校分析`,
        body: schoolSpecificLead,
        sceneKey: "analysisStory",
        resultSceneKey: "analysisDone",
        choices: [
          {
            id: "deep_list",
            label: "高校の公式HPや過去報告書をしっかり読み込む",
            preview:
              "学校側の方針や過去の成功パターンを正確に掴める。生徒の普段の本音までは見えにくい。",
          },
          {
            id: "rough_ideas",
            label: "みんこう等の口コミや地域の評判を中心に調べる",
            preview:
              "高校生の等身大の悩みや空気感を掴みやすい。公式条件や先生の期待とズレることもある。",
          },
        ],
      };
    }

    if (week === 2) {
      const constraints =
        state.schoolId === "online_ssh" ? "通信環境や時間枠" : "会場や時間";
      const perspectiveLead = perspective
        ? `先生は「${perspective.teacher}」と話す。一方、普段の進路相談では、${perspective.student}という。`
        : "先生は「東大の魅力を熱く伝えてほしい」と期待しているが、どうやら生徒は勉強のコツや日常の悩みを聞きたいらしい。";
      const lead = state.flags.thoroughAnalysis
        ? `先週作った議事録をもとに、${school.name}の担当の先生とZoomで打ち合わせ！${constraints}の制約を確認した。`
        : state.flags.mayPrepCount > 0
          ? `先週調べた口コミや地域の評判を踏まえて、${school.name}の担当の先生とZoomで打ち合わせ！${constraints}の制約や過去の経緯は調べきれておらず、急いでメモを取りながら確認した。`
          : `${school.name}の担当の先生とZoomで打ち合わせ。対象校分析ができていなかったので、先生に一つずつ聞きながら${constraints}の制約を確認した。`;
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "担当の先生とのZoom打ち合わせ",
        body: `${lead}${perspectiveLead}`,
        sceneKey: "zoomStory",
        resultSceneKey: "zoomDone",
        choices: [
          {
            id: "listen_teacher",
            label: "先生の期待を軸にしつつ、すぐに確認メールを送る",
            preview: "学校側との認識ズレを防ぎ、信頼を得やすい。",
          },
          {
            id: "focus_student",
            label: "生徒の本音も確かめたいと伝え、アンケート前提で話をまとめる",
            preview: "生徒のニーズに近づけるが、先生とのすり合わせが要になる。",
          },
        ],
      };
    }

    if (week === 3) {
      const lead = state.flags.zoomChecked
        ? ""
        : "先週はZoomで打ち合わせができなかったので、先生にメールで生徒への配布をお願いした。";
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "事前アンケートの作成と送付",
        body: `${lead}企画の中身はまだ白紙。方向性を探るため、${school.name}の生徒に普段の関心や進路の悩みをざっくり聞く事前アンケートを作る。どんな聞き方にしよう？`,
        sceneKey: "surveyStory",
        resultSceneKey: "surveyStructuredDone",
        choices: [
          {
            id: "structured",
            label: "選択式をメインにして、5分で答えられる形にする",
            preview:
              "全体の傾向を綺麗に掴めるが、予想外の深い悩みまでは拾いにくい。",
          },
          {
            id: "freeform",
            label: "自由記述を多めにして、生徒の生の声を引き出す",
            preview:
              "企画の軸になる熱い本音に出会えることもあるが、「特になし」が増えやすい。",
          },
        ],
      };
    }

    if (week === 4) {
      // Week 4: 試験休み強行
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "試験休み中の企画作業",
        body: "本来は試験休みの週だが、今のうちに企画を前に進めようとしている。どう動く？",
        sceneKey: "examForceStory",
        resultSceneKey: "examForceSoloDone",
        choices: [
          {
            id: "solo_ai",
            label: "自分で企画の資料を進める",
            preview: hasCompletedStudyThisWeek(state)
              ? "企画は進むが、別の科目のレポートがギリギリになり体調も削れる。"
              : "企画は進むが、自分のレポートがギリギリになり体調も削れる。",
          },
          {
            id: "empty_mtg",
            label: "班員を呼んで作成mtgを開く",
            preview: "みんな試験勉強中で人が集まらないかもしれない。",
          },
        ],
      };
    }

    if (week === 5) {
      const studentQuote =
        perspective?.quote ?? "そもそも大学に行く意味がわかりません";
      const surveyLead = perspective
        ? `先生は「${perspective.teacher}」と話していたが、回答からは、${perspective.student}ことが見えてきた。`
        : "東大志望は少なく、日々の勉強法や部活との両立に悩む生徒が多い。";
      if (state.flags.mayAutoFallback || !state.flags.surveySent) {
        const hasResponses = state.flags.mayAutoFallback;
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: hasResponses
            ? "事前アンケートの集計とデータ不足"
            : "事前アンケート未送付からの立て直し",
          body: [
            hasResponses
              ? "統括が生徒の関心や悩みを聞くために回した自由記述のアンケートは、「特になし」ばかり。"
              : "事前アンケートを送っておらず、生徒の関心や悩みがまだ見えてこない。",
            perspective
              ? `先生は「${perspective.teacher}」と考えている。普段の進路相談では、${perspective.student}らしい。`
              : "",
            hasResponses
              ? "今ある情報で企画の方向性を探るか、時間を削って聞き直すか迷う。"
              : "先生に普段の様子を聞くか、急いで簡易フォームを配るか決める。",
          ].join(""),
          sceneKey: "surveyUncollectedStory",
          resultSceneKey: "surveyHypothesisDone",
          choices: [
            {
              id: "imagine_forward",
              label: hasResponses
                ? "今の回答と経験をもとに進める"
                : "先生への短い聞き取りと班員の経験をもとに進める",
              preview:
                "スケジュールを守って次週の議論へ進めるが、根拠の薄さが残る。",
            },
            {
              id: "extra_survey",
              label: hasResponses
                ? "先生へお願いし追加アンケートを出す"
                : "先生へお願いし短いアンケートを出す",
              preview:
                "生徒の本音に近づけるが、日程が詰まり体調への負担が大きい。",
            },
          ],
        };
      }
      if (state.flags.surveyStyle === "structured") {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "事前アンケートの集計と分析",
          body: `選択式メインの事前アンケートに回答がずらり！${surveyLead}企画の方向性を考える手がかりになりそうだ。`,
          sceneKey: "surveyAnalysisStory",
          resultSceneKey: "surveyInsightDailyDone",
          choices: [
            {
              id: "focus_daily",
              label: "部活や勉強法の悩みデータを中心にまとめる",
              preview: "等身大の悩みへ寄り添う企画の根拠が強くなる。",
            },
            {
              id: "focus_meaning",
              label: "進路や将来への疑問も含めて全体像を整理する",
              preview: "学校の期待と生徒の本音をつなぐ視点が持ちやすくなる。",
            },
          ],
        };
      }
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "事前アンケートの自由記述を読み込む",
        body: `普段の関心や進路の悩みを聞いた自由記述には「特になし」も目立ったが、シートの隅に「${studentQuote}」の一行を発見。${perspective ? `先生の「${perspective.teacher}」という希望と合わせて考えると、` : ""}企画の軸を探る手がかりになりそうだ。`,
        sceneKey: "surveyAnalysisStory",
        resultSceneKey: "surveyFreeformMeaningDone",
        choices: [
          {
            id: "face_meaning",
            label: perspective
              ? "生徒がいま考えている進路を手がかりに深掘りする"
              : "「大学に行く意味」の一行を軸に深掘りする",
            preview: "班の本気度と企画の芯が深まるが、言語化は難しくなる。",
          },
          {
            id: "pick_daily",
            label: "恋愛や大学生活など親しみやすい質問も拾う",
            preview: "高校生と距離を縮めやすい話題を押さえられる。",
          },
        ],
      };
    }

    if (week === 6) {
      const lead =
        state.flags.surveyInsight === "daily"
          ? "アンケートで見えた日常の悩みを前に、統括が「東大の魅力もまっすぐ伝えたい」と熱く語る。意見が三つ巴に割れる中、今回の企画の軸をどう定める？"
          : state.flags.surveyInsight === "meaning"
            ? "「大学に行く意味がわからない」という声を受け止めつつ、先生の期待にも応えたい。統括と班員で意見を出し合い、企画のコンセプトを3つの方向へ絞った。"
            : state.flags.surveyInsight === "followup"
              ? "短いアンケートで掴んだ生徒の声をホワイトボードに並べた。先生の希望と生徒の本音が交差する中、今回の企画で一番届けたいコンセプトを決める。"
              : "十分なデータが揃いきらないままコンセプト会議へ。統括の初期案「いざ行こう、東大へ！」に班員から戸惑いも出る中、どの方向を今回の軸に据える？";
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "企画のコンセプト決定会議",
        body: perspective
          ? `先生の希望は「${perspective.teacher}」。一方で、${perspective.student}。統括と班員で話し合い、企画のコンセプトを3つの方向へ絞った。`
          : lead,
        sceneKey: "conceptStory",
        resultSceneKey: "conceptDoneTodai",
        choices: [
          {
            id: "concept_todai",
            label: perspective
              ? `${perspective.axes.todai}軸`
              : "東大の魅力をまっすぐ伝える軸",
            preview:
              "統括や先生の期待に応えやすい。興味が薄い層への工夫が要る。",
          },
          {
            id: "concept_daily",
            label: perspective
              ? `${perspective.axes.daily}軸`
              : "勉強や日常の悩みに寄り添う軸",
            preview: perspective
              ? "生徒が身近に感じる話ができる。先生が期待する大学の話も入れる工夫が要る。"
              : "部活や勉強で悩む生徒に届きやすい。大学の魅力は薄くなりやすい。",
          },
          {
            id: "concept_career",
            label: perspective
              ? `${perspective.axes.career}軸`
              : "進路の選択肢として示す折衷軸",
            preview:
              "学校の希望と生徒の本音を両立しやすい。狙いの絞り込みが鍵。",
          },
        ],
      };
    }

    if (week === 7) {
      const pool = contentPoolForSchool(state.schoolId);
      const lead = state.flags.juneAutoFallback
        ? "コンセプトが固まりきらないまま、統括の仮案「いざ行こう、東大へ！」で動き出すことになった。"
        : `コンセプトが固まり、いよいよ${school.name}の生徒に届ける内容を作成する。`;
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "メインコンテンツの作成",
        body: `${lead}${standardTourLead}まずは何を作り込むか、構成と担当を決めよう。`,
        sceneKey: "contentMakeStory",
        resultSceneKey: "contentMakeDone",
        choices: pool.map((ct) => contentChoiceFor(ct, true)),
      };
    }

    if (week === 8) {
      const pool = contentPoolForSchool(state.schoolId);
      const chosen = state.flags.selectedContents;

      if (chosen.length === 0) {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "メインコンテンツの作成",
          body: `先週は作成に着手できなかった分、今週から急ピッチで立ち上げ！${standardTourLead}${school.name}の生徒に届ける内容のうち、まず何を作り込むか決める。`,
          sceneKey: "contentMakeStory",
          resultSceneKey: "contentMakeDone",
          choices: pool.map((ct) => contentChoiceFor(ct, true)),
        };
      }

      if (chosen.includes("PD") && state.flags.pdSpeaker === null) {
        const companion: ContentType =
          state.schoolId === "hongo_ct" ? "CT" : "WS";
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "パネルディスカッションの登壇者選び",
          body: `統括とコン担で資料の狙いがずれていたので、まず役割とゴールをすり合わせた。${standardTourLead}${companion === "CT" ? "見学ルートを作り込む" : "2本目のワークショップを作る"}のと並行して、パネルディスカッションの登壇者を決める。`,
          sceneKey: "pdSpeakerStory",
          resultSceneKey: "pdSpeakerRookieDone",
          choices: [
            {
              id: "pd_rookie_pair",
              label: "フレッシュな新入生に登壇してもらう",
              preview:
                "高校生と歳が近く親近感が湧く。本番でのフォロー体制が大切になる。",
            },
            {
              id: "pd_senior_pair",
              label: "ベテラン上級生に登壇してもらう",
              preview:
                "アドリブや時間管理が安定しやすい。距離感を近づける工夫が要る。",
            },
          ],
        };
      }

      const remaining = pool.filter((ct) => !chosen.includes(ct));
      const nonPd = remaining.find((ct) => ct !== "PD") ?? remaining[0];
      const choices: V13StoryChoice[] = [
        {
          id: "second_pd_rookie",
          label: "PDをフレッシュな新入生中心で組む",
          preview: "高校生と歳が近く本音が届きやすい。事前リハでの伴走が鍵。",
        },
        {
          id: "second_pd_senior",
          label: "PDをベテラン上級生中心で組む",
          preview: "掛け合いや時間配分が安定する。内輪ノリに注意して進める。",
        },
        contentChoiceFor(nonPd, false),
      ];

      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "2本目のコンテンツ作成と役割分担",
        body: `${contentLabel(chosen[0])}の初稿が届いた。${chosen.includes("CT") ? "" : standardTourLead}統括とコン担で狙いがずれていたので、班長が間に入って資料の優先順位をそろえ、次に作り込む内容と役割分担を決める。`,
        sceneKey: "mediationStory",
        resultSceneKey: "pdSpeakerRookieDone",
        choices,
      };
    }

    if (week === 9) {
      if (state.flags.selectedContents.length === 0) {
        const primaryType: ContentType =
          state.schoolId === "hongo_ct" ? "CT" : "PT";
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "突貫で1本目の資料を形にする",
          body: `${standardTourLead}7月に入ってまだコンテンツ資料が1本も形になっていない！このままでは来週の練習会が成り立たない。急きょ班員と集まり、突貫で1本仕上げることにした。`,
          sceneKey: "contentMakeStory",
          resultSceneKey: "contentMakeRushPrimary",
          choices: [
            {
              id: "rush_primary",
              label: `${contentLabel(primaryType)}を突貫で形にする`,
              preview: "最低限の枠組みは揃うが、細かい敲きまでは手が回らない。",
            },
            {
              id: "rush_ws",
              label: "体験重視でワークショップ案を突貫で作る",
              preview: "参加型の形は作れるが、練習会での調整負担が大きくなる。",
            },
          ],
        };
      }

      const { selectedContents } = state.flags;
      const hasWorkshop = selectedContents.includes("WS");
      const timingIssue = hasWorkshop
        ? "予定の時間では終わりきらないワーク"
        : "説明やパートの切り替えに予定より時間がかかる箇所";
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "資料の敲きと時間配分の調整",
        body: `${selectedContents.map(contentLabel).join("・")}の資料を持ち寄って敲きを実施！後ろの席からは見えにくい小さな文字や、${timingIssue}など、改善点が次々見えてきた。`,
        sceneKey: "polishStory",
        resultSceneKey: "polishTextDone",
        choices: [
          {
            id: "polish_slides",
            label: "スライドの文字を大きくし内容を噛み砕く",
            preview:
              "教室の後ろまで見やすく、専門用語もスッと伝わる資料になる。",
          },
          {
            id: "polish_timing",
            label: hasWorkshop
              ? "ワークの時間配分と台本を整える"
              : "各パートの時間配分と台本を整える",
            preview:
              "本番のタイムオーバーを防ぎ、テンポよく進行できる構成になる。",
          },
        ],
      };
    }

    if (week === 10) {
      const travelCheck =
        state.schoolId === "mountain_visit" ||
        state.schoolId === "oshima_hybrid"
          ? "出張の手配は6月から進めてきた。7月頭に確定した出張メンバーと宿を改めて確認した。"
          : "";
      const tourCheck =
        state.schoolId === "hongo_ct"
          ? "キャンパス見学は定番ルートで行う予定なので、真夏の歩きやすさを試し歩きで確認した。"
          : "";
      const timingChoice: V13StoryChoice = {
        id: "w10_practice_timing",
        label: "時間を測りながら本番どおり通してみる",
        preview:
          "最初から最後まで止めずに通し、各パートにかかる時間を記録する。",
      };
      if (state.flags.selectedContents.length === 0) {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "資料白紙のまま練習会を迎える修羅場",
          body: `${travelCheck}${tourCheck}練習会の日が来たのに、共有フォルダに完成した資料が1本もない！班員と顔を青ざめさせながら、今あるメモをかき集めて突貫で骨組みだけ組み立てることになった。`,
          sceneKey: "provisionalPracticeStory",
          resultSceneKey: "practiceZeroFrameDone",
          choices: [
            {
              id: "w10_rush_outline",
              label: "進行表と要点スライドの骨組みだけ突貫で作る",
              preview: "最低限の形は整うが、細部の確認までは手が回らない。",
            },
            {
              id: "w10_rush_talk",
              label: "資料は簡素にして口頭トークの練習へ絞る",
              preview: "話す度胸はつくが、当日の資料の粗さが残りやすい。",
            },
          ],
        };
      }

      if (state.flags.selectedContents.length === 1) {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "未完成の仮資料で練習会に突入",
          body: `${travelCheck}${state.flags.selectedContents.includes("CT") ? "キャンパス見学のルートを試し歩きした。" : tourCheck}作ったのは${contentLabel(state.flags.selectedContents[0])}の1本だけで、2本目はまだ手つかず。日程は動かせないので、2本目の時間は仮の進行表で補い、揃った資料だけで練習する。`,
          sceneKey: "provisionalPracticeStory",
          resultSceneKey: "practiceProvStudentDone",
          choices: [
            {
              id: "w10_provisional_student",
              label: "高校生役を立てて通してみる",
              preview: "高校生役の班員に、気になったところで質問をしてもらう。",
            },
            {
              ...timingChoice,
              id: "w10_provisional_timing",
            },
          ],
        };
      }

      if (state.schoolId === "hongo_ct") {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "本郷キャンパス試し歩きと本番リハ",
          body: `${school.name}の当日を想定し、${state.flags.selectedContents.includes("CT") ? "班で組んだ見学ルート" : "定番の見学ルート"}を試し歩き！先頭が早歩きになりがちな点や、日陰ルート・トイレとベンチの位置まで本番どおりに確かめる。`,
          sceneKey: "practiceStory",
          resultSceneKey: "map",
          choices: [
            {
              id: "w10_practice_route",
              label: "トイレ・ベンチと日陰ルートを地図へ記録する",
              preview:
                "真夏の暑さや歩き疲れが出たとき、すぐ案内できる体制になる。",
            },
            timingChoice,
          ],
        };
      }

      if (state.schoolId === "mountain_visit") {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "山あいの会場を想定した練習会と出張の最終確認",
          body: `${travelCheck}${school.name}は山あいの会場で通信環境が読みにくいので、それも踏まえて本番どおりに練習する。`,
          sceneKey: "practiceStory",
          resultSceneKey: "practiceOfflineDone",
          choices: [
            {
              id: "w10_practice_offline",
              label: "山の中の不通に備え資料のオフライン版を用意",
              preview:
                "当日Wi-Fiもスマホも繋がらなくても慌てず発表を続けられる。",
            },
            timingChoice,
          ],
        };
      }

      if (state.schoolId === "oshima_hybrid") {
        return {
          actionId: "preparation",
          categoryLabel: "企画作成",
          title: "現地・オンライン同時リハと出張の最終確認",
          body: `${travelCheck}${school.name}は現地訪問と東京からのオンラインを繋ぐハイブリッド開催。班長は東京側に入り、現地に向かう班員との受け渡しを練習する。`,
          sceneKey: "practiceStory",
          resultSceneKey: "practiceHybridDone",
          choices: [
            {
              id: "w10_practice_hybrid",
              label: "現地とオンラインの掛け合いと音声を徹底確認",
              preview:
                "画面越しのオンライン組も置いてけぼりにせず盛り上げられる。",
            },
            timingChoice,
          ],
        };
      }

      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "オンライン画面共有と質問対応リハ",
        body: `${school.name}とのオンライン本番を想定し、Zoomの画面共有と進行を通しでリハーサル！探究意識の高い生徒からの鋭い質問にも落ち着いて返せるか確かめる。`,
        sceneKey: "practiceStory",
        resultSceneKey: "practiceOnlineDone",
        choices: [
          {
            id: "w10_practice_student",
            label: "画面共有しながら高校生役の質問に答えてみる",
            preview:
              "発表画面の切り替えと、質問を受けるときのマイク操作を練習する。",
          },
          timingChoice,
        ],
      };
    }

    if (week === 11) {
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title: "試験休み中の直前追い込み作業",
        body: "期末テストの試験休み中だが、企画の資料や手配に気がかりが残っている。学業と体調を削ってでも今ここで突貫補強するか、最小限の確認だけで止めるか。",
        sceneKey: "finalsForceStory",
        resultSceneKey: "examPanic",
        choices: [
          {
            id: "w11_force_slides",
            label: "徹夜気味で資料の抜け漏れを突貫補強する",
            preview:
              "企画準備は大きく進むが、期末勉強と体調に重い負担がかかる。",
          },
          {
            id: "w11_force_light",
            label: "連絡とファイル整理だけ短時間で済ませる",
            preview: "遅れを少し抑えつつ、学業へのダメージを最小限に留める。",
          },
        ],
      };
    }

    // Week 12: 本番直前の読み合わせ（1話に絞る！）
    if (state.flags.selectedContents.length === 0) {
      const { planTitle: title, sceneKey } = W12_ORAL_PREPARATION_CARD;
      return {
        actionId: "preparation",
        categoryLabel: "企画作成",
        title,
        body: `${school.name}の企画本番2日前の夜にオンラインで全員集合。読み合わせに使える資料が1本もないため、自己紹介から質疑までの進行順と、誰が何を口頭で伝えるかを声に出して確かめた。`,
        sceneKey,
        resultSceneKey: "readthroughOralDone",
        resolved: makeAutoResolved(
          "進行役と質問を受ける担当を決め、合図を声に出して確かめた。当日も班員で声を掛け合い、資料がない分を口頭で補おう。",
          "normal",
          { preparation: 5, bond: 3, condition: -8 },
          "readthroughOralDone",
        ),
      };
    }
    return {
      actionId: "preparation",
      categoryLabel: "企画作成",
      title: "本番直前の読み合わせと最終確認",
      body: `${school.name}の企画本番2日前の夜にオンラインで全員集合。当日の進行を声に出して確認する読み合わせを開いた。最後の仕上げとして、どこを重点的に詰める？`,
      sceneKey: "readthroughStory",
      resultSceneKey: "readthroughDone",
      choices: [
        {
          id: "w12_align_pages",
          label: "高校生への配布資料と進行台本を1ページずつ突き合わせる",
          preview: "設問番号や内容の食い違いを本番前に見つけて確実に潰せる。",
        },
        {
          id: "w12_local_backup",
          label: "全員の端末へローカル保存＆当日の進行キューを確認",
          preview: "当日の通信不調や進行の迷いに強く、現場の連携が盤石になる。",
        },
      ],
    };
  }

  if (actionId === "meeting") {
    if (week === 1) {
      const deltas: Partial<V13Metrics> = { bond: 10, condition: 14 };
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "上級生だけの居酒屋班会",
        body: "新入生が入る前に、上級生だけの班会で居酒屋へ！研究室明けの先輩も合流してリアルな研究生活の話を聞きながら、半年間の班への意気込みを楽しく語り合った。",
        sceneKey: "izakayaStory",
        resultSceneKey: "celebration",
        resolved: makeAutoResolved(
          "先輩との距離もグッと縮まり、班の結束が強まった！",
          "good",
          deltas,
          "celebration",
        ),
      };
    }
    if (week === 2) {
      const deltas: Partial<V13Metrics> = { bond: 10, condition: 16 };
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "韓国料理屋でサムギョプサル会",
        body: "今週のmtgは少し人数が少なめだったので、早めに切り上げて韓国料理屋へ！ジューシーなサムギョプサルを囲んで語り合ったら、メンバー同士の距離が縮まった。",
        sceneKey: "yakiniku",
        resultSceneKey: "celebration",
        resolved: makeAutoResolved(
          "美味しいご飯でリフレッシュでき、班の空気もあたたかくなった！",
          "good",
          deltas,
          "celebration",
        ),
      };
    }
    if (week === 3) {
      // Week 3: 他班メンバーとの雑談 → 地元裏情報（合同班会とは分離！）
      const deltas: Partial<V13Metrics> = {
        bond: 9,
        preparation: 5,
        condition: 12,
      };
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "他班の同期から思わぬ地元情報！",
        body: `部室で他班のメンバーと仲良くなって話していたら、「え、${school.name}って俺の地元の近くじゃん！部活ガチ勢が多くて、生徒はHPよりずっと等身大だよ」と地域の空気感まで教えてくれた。`,
        sceneKey: "clubLocalInfoDone",
        resultSceneKey: "rumorMap",
        resolved: makeAutoResolved(
          "HPには載っていないリアルな高校の雰囲気がわかり、今後の企画づくりに活かせそうだ！",
          "good",
          deltas,
          "rumorMap",
        ),
      };
    }
    if (week === 5) {
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "新入生歓迎とWikiの入り方相談",
        body: "試験休みが明けて新入生が本格合流！部室で楽しく話していると、1年生から「あの、団体のWikiの入り方がわからなくて……」と相談が飛んできた。どうサポートしよう？",
        sceneKey: "clubChatStory",
        resultSceneKey: "clubChatDone",
        choices: [
          {
            id: "wiki_screen_share",
            label: "隣で画面を見ながら一緒にログインする",
            preview: "わからないところを一緒に確認し、話しやすい関係をつくる。",
          },
          {
            id: "wiki_doc_guide",
            label: "入り方の手順ドキュメントを充実させて班に流す",
            preview: "その場にいない新入生も、あとから手順を見返せる。",
          },
        ],
      };
    }
    if (week === 6) {
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "統括と2人の帰り道",
        body: "mtgのあと片付けを済ませ、統括と2人で駒場東大前駅へ向かって歩く。一緒に企画を練り上げるうち、最近ちょっと統括のことが気になり始めた自分に気づいた。",
        sceneKey: "walkHomeStory",
        resultSceneKey: "romanceDinnerDone",
        choices: [
          {
            id: "invite_dinner",
            label: "「このあと2人でご飯に行かない？」と誘う",
            preview: "企画の話を離れて、統括とゆっくり2人で話す時間を作る。",
          },
          {
            id: "focus_project",
            label: "今は誘わず「また来週よろしく」と別れる",
            preview:
              "気持ちはいったん胸にしまい、班長として企画作成に集中する。",
          },
        ],
      };
    }
    if (week === 7) {
      const deltas: Partial<V13Metrics> = {
        bond: 10,
        preparation: 5,
        condition: 14,
      };
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "他班との合同班会",
        body: "他班との合同班会でボードゲームをして遊んだ。勝ったり負けたりで、気づけば初対面の班員とも笑い合っていた。おやつ休憩では、お互いの企画の進み具合も少し話した。",
        sceneKey: "jointMeetingStory",
        resultSceneKey: "jointMeetingDone",
        resolved: makeAutoResolved(
          "他班にも気軽に話せる仲間ができた。休憩中に聞いた企画の工夫も参考になりそうだ。",
          "good",
          deltas,
          "jointMeetingDone",
        ),
      };
    }
    if (week === 8) {
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "班の仲間と駒場でランチ",
        body: "空きコマが重なった班員と駒場でランチへ。おすすめの授業や学食の話をするうちに、普段の作業では見えなかった一面も知れた。",
        sceneKey: "teamLunchStory",
        resultSceneKey: "teamLunchDone",
        resolved: makeAutoResolved(
          "気軽に話せる相手が増え、次の班会も楽しみになった。",
          "good",
          { bond: 10, condition: 10 },
          "teamLunchDone",
        ),
      };
    }
    if (week === 9) {
      // Week 9: mtgに来ていない新入生へのフォロー（O2）
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "mtgに来ていない新入生へのフォロー",
        body: "入班時は「FairWindやりたい！」と話していた新入生が、ここ数週間まったくmtgに来ていない。負担にならないか迷いつつ、班長としてどう声をかけようか悩む。",
        sceneKey: "rookieDmStory",
        resultSceneKey: "rookieDmDone",
        choices: [
          {
            id: "send_dm",
            label: "「最近どう？無理のない範囲でね」とDMする",
            preview:
              "本音で話せて復帰のきっかけになる。少し気をつかって体力は減る。",
          },
          {
            id: "warm_watch",
            label: "全体連絡に「途中参加も歓迎」と添えて待つ",
            preview:
              "相手のペースを尊重できる。距離が縮まるまで少し時間がかかる。",
          },
        ],
      };
    }

    if (week === 10) {
      if (romance) {
        const practiced =
          state.flags.practiceDone || state.flags.provisionalPracticeDone;
        const deltas: Partial<V13Metrics> = { bond: 11, condition: 14 };
        return {
          actionId: "meeting",
          categoryLabel: "班・交流",
          title: "帰り道、統括との本音トーク",
          body: practiced
            ? "練習会の片付けを終え、統括と2人で駅へ歩いた。明日の段取りを話すつもりが、いつの間にか大学生活や将来のことまで夢中で語り合っていた。"
            : "班会の帰り、統括と2人で駅へ歩いた。企画の段取りを話すうちに、普段は聞けない大学生活や将来の話まで語り合った。",
          sceneKey: "romanceNightTalk",
          resultSceneKey: "romanceNightTalkDone",
          resolved: makeAutoResolved(
            "企画を離れた素直な本音を分かち合い、統括との距離がさらに縮まった。",
            "good",
            deltas,
            "romanceNightTalkDone",
          ),
        };
      }
      const deltas: Partial<V13Metrics> = { bond: 10, condition: 18 };
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "部室へ先輩からお菓子の差し入れ！",
        body: "本番が近づくなか班員が部室に集まっていると、先輩がふらっと立ち寄ってお菓子を差し入れてくれた！イスを囲んで笑い合い、本番への決起ミニ班会になった。",
        sceneKey: "snacksVisitStory",
        resultSceneKey: "snacksBreakDone",
        resolved: makeAutoResolved(
          "おいしいお菓子と先輩の励ましで空気が一気に明るくなり、あとひと踏ん張り頑張れそうだ！",
          "good",
          deltas,
          "snacksBreakDone",
        ),
      };
    }

    // Week 12: 本番直前の決起会（恋愛ONなら告白封印、OFFなら統括へ感謝R8）
    if (romance) {
      const deltas: Partial<V13Metrics> = { bond: 11, condition: 12 };
      return {
        actionId: "meeting",
        categoryLabel: "班・交流",
        title: "決起会の帰り道、想いを胸に健闘を誓う",
        body: "本番直前の決起会の帰り道、統括と2人で当日の段取りを話した。「今この気持ちを伝えて気まずくなったら企画に響くから、終わるまで封印しよう」と心に決め、笑顔で健闘を誓い合った。",
        sceneKey: "romanceSealStory",
        resultSceneKey: "romanceSealDone",
        resolved: makeAutoResolved(
          "恋愛の気持ちはいったん胸にしまい、今は最高の企画を届けようと笑顔で誓い合った。",
          "good",
          deltas,
          "romanceSealDone",
        ),
      };
    }
    const deltas: Partial<V13Metrics> = { bond: 11, condition: 14 };
    return {
      actionId: "meeting",
      categoryLabel: "班・交流",
      title: "本番直前の決起会で統括へ感謝を伝える",
      body: "本番直前の決起会で、ここまで企画を引っ張ってきた統括へ班長から感謝を伝えた。少し照れつつも嬉しそうな統括を見て、全員で「最後までやり切ろう！」と気合が入った。",
      sceneKey: "eveRallyStory",
      resultSceneKey: "celebration",
      resolved: makeAutoResolved(
        "班長と統括の信頼が班全体へ広がり、最高の一体感で本番を迎えられる！",
        "good",
        deltas,
        "celebration",
      ),
    };
  }

  if (actionId === "study") {
    if (week === 1) {
      const deltas: Partial<V13Metrics> = { study: 10, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "プログラミングの授業課題",
        body: "情報の授業。去年落としちゃったんだよね^^;必修は絶対取り切らないと進振り参加できないなか、苦手なプログラミングの課題もなんとか頑張った。。",
        sceneKey: "lecture",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          "序盤から単位と進振りに向けていいスタートを切れた！",
          "good",
          deltas,
          "studyDone",
        ),
      };
    }
    if (week === 2) {
      const deltas: Partial<V13Metrics> = { study: 10, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "二外の授業でペアワーク準備",
        body: "去年から学んでる中国語が面白くて、今年は中級の授業を取ってみた。先生が授業で紹介していた参考書を図書館で借りて読み込んで、ペアワークの準備を仕上げた。相手の学生ともスムーズに発表できて手応えあり！",
        sceneKey: "chinesePairStory",
        resultSceneKey: "chinesePairDone",
        resolved: makeAutoResolved(
          "授業の理解が深まり、試験前にも慌てずに済みそうだ。",
          "good",
          deltas,
          "chinesePairDone",
        ),
      };
    }
    if (week === 3) {
      const deltas: Partial<V13Metrics> = { study: 10, condition: -8 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "スポ身のサッカーと午後の授業",
        body: "選択で取ったスポ身のサッカーで汗を流したあと、眠気と戦いながら午後の授業にも出席した。レポートに使えそうな話はその日のうちにノートに整理した。",
        sceneKey: "sports",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          "午後の授業までしっかり出席し、レポートに向けた準備も進んだ。",
          "normal",
          deltas,
          "studyDone",
        ),
      };
    }
    if (week === 4) {
      // Week 4: 2000字レポート＆シケプリ共有
      const deltas: Partial<V13Metrics> = {
        study: state.flags.tutorBoost ? 14 : 11,
        condition: -12,
      };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "2000字レポートと部室のシケプリ勉強会",
        body:
          state.flags.examForceStyle === "solo_ai"
            ? "企画資料の合間を縫って、別科目の2000字レポートとシケプリ・過去問共有に取り組んだ！なんとか締切前に提出し、中間試験に向けて苦手な範囲を確認した。"
            : "明日提出の2000字レポートに必死で資料を読み込みつつ、部室で先輩や同期とシケプリ・過去問を共有！なんとかレポートを締切前に提出し、中間試験に向けて苦手な範囲を確認した。",
        sceneKey: "examPrep",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          state.flags.tutorBoost
            ? "家庭教師バイトで基礎を復習していたのも効いて、中間試験に向けて準備が整った！"
            : "一人では厳しかった範囲も整理できて、落ち着いて中間試験に臨めそうだ。",
          "good",
          deltas,
          "studyDone",
        ),
      };
    }
    if (week === 5) {
      const deltas: Partial<V13Metrics> = { study: 10, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "授業準備とレジュメづくり",
        body: "授業の発表に向けて図書館で文献を読み込み、論点をレジュメに整理した。発表後の質疑でも落ち着いて受け答えができ、手応えのある時間になった。やっぱり大仏はいいね。",
        sceneKey: "resumeStudyStory",
        resultSceneKey: "resumeStudyDone",
        resolved: makeAutoResolved(
          "授業の発表をしっかり乗り切り、扱ったテーマへの理解も深まった。",
          "good",
          deltas,
          "resumeStudyDone",
        ),
      };
    }
    if (week === 6) {
      const deltas: Partial<V13Metrics> = { study: 10, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "語学の小テスト対策",
        body: "語学の小テストが重なる週。最初だけ汚くなりがちな単語帳を最後までめくり直し、例文を声に出して覚えたおかげで満点に近い手応えを得た！",
        sceneKey: "langQuizStory",
        resultSceneKey: "langQuizDone",
        resolved: makeAutoResolved(
          "語学の小テストを着実に稼ぎ、平常点の貯金が増えた。",
          "good",
          deltas,
          "langQuizDone",
        ),
      };
    }
    if (week === 7) {
      const deltas: Partial<V13Metrics> = { study: 10, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "Sセメレポート提出ラッシュ",
        body: "授業のレポート課題が一気に重なり始める時期。早めに図書館へこもって参考文献を集め、図表まで整えて提出できた。7月の期末に向けて少し心に余裕が生まれた。",
        sceneKey: "reportRushStory",
        resultSceneKey: "reportRushDone",
        resolved: makeAutoResolved(
          "溜まりがちなレポートを期限前に片付け、期末前の負担を減らせた！",
          "good",
          deltas,
          "reportRushDone",
        ),
      };
    }
    if (week === 8) {
      const deltas: Partial<V13Metrics> = { study: 11, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "テストの過去問チェック",
        body: "進振りの点数も気になり始める時期。先輩からもらった過去問を広げて出題傾向をノートにまとめた。今のうちに苦手分野がわかって一安心だ。",
        sceneKey: "examPrep",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          "出題のツボを早めに押さえ、期末テストの見通しが立った！",
          "good",
          deltas,
          "studyDone",
        ),
      };
    }
    if (week === 9) {
      const deltas: Partial<V13Metrics> = { study: 11, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "シケプリ整理と課題消化",
        body: "7月に入り期末テストがいよいよ現実味を帯びてきた。部室で同期とシケプリを交換し、溜まっていた小課題を片付けて試験範囲の全体像をノートに整理した。",
        sceneKey: "examPrep",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          "シケプリとノートが揃い、7月後半の試験休みに向けて土台が固まった。",
          "good",
          deltas,
          "studyDone",
        ),
      };
    }
    if (week === 10) {
      const deltas: Partial<V13Metrics> = { study: 11, condition: -10 };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "期末直前の集中対策と過去問演習",
        body: "来週はいよいよ期末テストの試験休み。図書館の自習席にこもって過去問を解き直し、曖昧だった定理と論述の要点をノートへ一気にまとめ上げた。",
        sceneKey: "examPrep",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          "期末の出題パターンがはっきり見え、進振りに向けて心強い貯金ができた！",
          "good",
          deltas,
          "studyDone",
        ),
      };
    }
    if (week === 11) {
      // Week 11: 2000字レポート＆部室のシケプリ・過去問共有（S4）
      const prepared =
        state.metrics.study >= 45 ||
        state.logs.some(
          (entry) => entry.week === 10 && entry.categoryLabel === "勉強",
        );
      const deltas: Partial<V13Metrics> = {
        study: state.flags.tutorBoost ? 14 : 12,
        bond: 3,
        condition: -12,
      };
      return {
        actionId: "study",
        categoryLabel: "勉強",
        title: "2000字レポートと部室のシケプリ共有",
        body: prepared
          ? "前週までに過去問を解いておいたおかげで、焦らず総仕上げに入れた。部室で先輩や同期とシケプリを見比べ、残っていた苦手分野を確認した。"
          : "期末レポートと試験範囲の広さに途方に暮れていたところ、部室の先輩や同期がシケプリと過去問を共有してくれた！イスを並べて確認し合い、なんとか全科目を仕上げた。",
        sceneKey: "examPrep",
        resultSceneKey: "studyDone",
        resolved: makeAutoResolved(
          state.flags.tutorBoost
            ? "家庭教師バイトの基礎復習と仲間のシケプリが効き、期末テストに向けてしっかり準備が整った！"
            : prepared
              ? "過去問と最後の確認が効いて、落ち着いて期末テストに臨めそうだ。"
              : "一人では厳しかった範囲を仲間と乗り切り、期末テストと進振りへ手応えを掴んだ！",
          "good",
          deltas,
          "studyDone",
        ),
      };
    }
    return {
      actionId: "study",
      categoryLabel: "勉強",
      title: "夏休み締切の期末レポートに着手",
      body: "期末試験が終わり、机に積んだ講義ノートを整理した。夏休み締切の期末レポートに取りかかり、使えそうな文献と論点を書き出した。",
      sceneKey: "examPrep",
      resultSceneKey: "studyDone",
      resolved: makeAutoResolved(
        "期末レポートの書き出しができた。次に調べることもはっきりした。",
        "good",
        { study: 9, condition: -8 },
        "studyDone",
      ),
    };
  }

  if (week === 1) {
    const deltas: Partial<V13Metrics> = { condition: 22 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "空きコマに部室で同期と人生ゲーム",
      body: "空きコマに部室へ寄ると、文ニートの同期がのんびりしていた。こっちは情報再履なのに......。せっかくだから人生ゲームをすることになったんだけど、ゲームの世界では俺はプログラマーだってさ。",
      sceneKey: "boardGameStory",
      resultSceneKey: "soloRefreshDone",
      resolved: makeAutoResolved(
        "思いっきり笑ってストレス発散！体調がぐっと回復した。",
        "good",
        deltas,
        "soloRefreshDone",
      ),
    };
  }
  if (week === 2) {
    const deltas: Partial<V13Metrics> = { condition: 16, study: 2 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "家庭教師のバイトを始めてみた",
      body: "小学3年生の家庭教師。「先生大学生なの〜？」って聞かれたから、「一応東大だよ」って言っておいた。",
      sceneKey: "tutoringStory",
      resultSceneKey: "tutoringDone",
      resolved: makeAutoResolved(
        "気分転換になりつつ基礎も復習でき、今後の勉強相談にも活きそうだ。",
        "good",
        deltas,
        "tutoringDone",
      ),
    };
  }
  if (week === 3) {
    const deltas: Partial<V13Metrics> = { condition: 24 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "自転車で少し遠くの公園へ",
      body: "この前テレビで紹介されてたルルソールのパンを買ってみた。自転車で少し遠くの公園へ移動して、池のそばのベンチで水鳥を見ながらゆっくり食べた。",
      sceneKey: "bicycleParkStory",
      resultSceneKey: "soloRefreshDone",
      resolved: makeAutoResolved(
        "体も頭もすっきり軽くなり、試験休みに向けて万全だ。",
        "good",
        deltas,
        "soloRefreshDone",
      ),
    };
  }
  if (week === 4) {
    // Week 4: 渋谷のサーティワン
    const deltas: Partial<V13Metrics> = { condition: 22 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "渋谷のサーティワンでアイス大人買い",
      body: "勉強の合間に渋谷のサーティワンへ行ってアイスを大人買い！みんなで分ければお得だし、と思っていたら一人チョコミントを無限に買っている人がいてびっくり。チョコミントってそんなに食べるものじゃないでしょ。",
      sceneKey: "iceCream",
      resultSceneKey: "iceCreamDone",
      resolved: makeAutoResolved(
        "甘いアイスと笑い話で、試験週間の疲れが一気に和らいだ！",
        "good",
        deltas,
        "iceCreamDone",
      ),
    };
  }
  if (week === 5) {
    const deltas: Partial<V13Metrics> = { condition: 18 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "団体のWikiを読みふけってしまった",
      body: "企画の参考にしようとFairWind Wikiを開いたはずが、先輩たちの体験記や振り返りドキュメントが面白すぎて気づけば時間が溶けていた。思わぬ会場メモも見つかり得した気分。",
      sceneKey: "wikiReadStory",
      resultSceneKey: "wikiReadDone",
      resolved: makeAutoResolved(
        "気分転換になりつつ、先輩が残した現場メモまで見つけられた！",
        "good",
        deltas,
        "wikiReadDone",
      ),
    };
  }
  if (week === 6) {
    const deltas: Partial<V13Metrics> = { condition: 24 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "ボルダリングジムで挑戦",
      body: "雨が続くのでボルダリングジムへ。初心者向けの壁で、腕だけで登ろうとしたらすぐ疲れてしまった。足を置く順を考え直すと、最後の一手まで届いた。",
      sceneKey: "boulderingStory",
      resultSceneKey: "boulderingDone",
      resolved: makeAutoResolved(
        "しっかりリフレッシュして、来週からの作成に元気に臨めそうだ。",
        "good",
        deltas,
        "boulderingDone",
      ),
    };
  }
  if (week === 7) {
    const deltas: Partial<V13Metrics> = { condition: 20 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "部室でぬいぐるみと休憩",
      body: "最近部室にぬいぐるみが増えたなぁ〜と思ってよく見てみたら、いぬはしのお腹が破れてる（ ;  ; ）簡易の裁縫セットで修復しておいた。",
      sceneKey: "clubBreakStory",
      resultSceneKey: "clubBreakDone",
      resolved: makeAutoResolved(
        "ちくちく縫って元どおり！部室のぬいぐるみたちにも癒やされて、肩の力がすっと抜けた。",
        "good",
        deltas,
        "clubBreakDone",
      ),
    };
  }
  if (week === 8) {
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "駒場食堂の期間限定メニューを食べる",
      body: "空きコマに駒場食堂へ。限定300食の150円丼をゲットできてラッキー！次の授業のモチベーションも出てきたぞ！",
      sceneKey: "cafeteriaMenuStory",
      resultSceneKey: "cafeteriaMenuDone",
      resolved: makeAutoResolved(
        "お得でおいしい150円丼に大満足！午後の授業や準備に向けて元気をチャージできた。",
        "good",
        { condition: 22 },
        "cafeteriaMenuDone",
      ),
    };
  }
  if (week === 9) {
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "部室のイスでひと休み",
      body: "期末勉強の合間に部室のイスで15分だけ仮眠するつもりが、目を開けたら窓の外は夕焼け。先輩に「よく寝てたね」とお菓子を分けてもらい、部室を出た。",
      sceneKey: "clubChairStory",
      resultSceneKey: "napSunsetDone",
      resolved: makeAutoResolved(
        "思いがけず長く眠れて、疲れがすっと抜けた。",
        "good",
        { condition: 24 },
        "napSunsetDone",
      ),
    };
  }
  if (week === 10) {
    const deltas: Partial<V13Metrics> = { condition: 24 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "真夏の息抜き・カフェと駒場の並木道散歩",
      body: "期末と本番が迫る7月半ば、あえて半日だけ予定を空けて涼しいカフェで読書をしたあと、夕方の駒場の並木道をのんびり散歩した。風が心地よく、詰まっていた頭がすっと晴れる。",
      sceneKey: "komabaWalkStory",
      resultSceneKey: "soloRefreshDone",
      resolved: makeAutoResolved(
        "しっかりリフレッシュして体調が回復！来週の試験休みも元気に乗り切れそうだ。",
        "good",
        deltas,
        "soloRefreshDone",
      ),
    };
  }
  if (week === 11) {
    const deltas: Partial<V13Metrics> = { condition: 22 };
    return {
      actionId: "life",
      categoryLabel: "趣味・大学生活",
      title: "早寝と気分転換で体調を立て直す",
      body: "徹夜で頭が回らなくなる前に思い切って早寝を決め、夕暮れの駒場の並木道を少し遠回りして帰った。睡眠を取り戻したら、焦っていた気持ちも落ち着いて試験本番へ集中できそうだ。",
      sceneKey: "komabaWalkStory",
      resultSceneKey: "komabaWalkDone",
      resolved: makeAutoResolved(
        "睡眠と気分転換で体調がしっかり回復！落ち着いて期末テストへ臨める。",
        "good",
        deltas,
        "komabaWalkDone",
      ),
    };
  }
  const deltas: Partial<V13Metrics> = { condition: 26 };
  return {
    actionId: "life",
    categoryLabel: "趣味・大学生活",
    title: "常磐線で仙台へ大回りの旅",
    body: "期末試験を終えた週末、電車で大回りの旅へ！東京から常磐線に揺られて仙台まで足を延ばした。降りた駅で食べた新鮮な海鮮丼が最高に美味しく、日頃の疲れが一気に吹き飛んだ。",
    sceneKey: "sendaiTripStory",
    resultSceneKey: "sendaiTripDone",
    resolved: makeAutoResolved(
      "海沿いの車窓と美味しい海鮮で体力満タン！お土産話も増えた。",
      "good",
      deltas,
      "sendaiTripDone",
    ),
  };
}

function startEpisode(
  state: V13GameState,
  actionId: ActionCardId,
): V13GameState {
  const episode = buildEpisodeForAction(state, actionId);
  state.activeEpisode = episode;
  state.phase = "event_play";

  // 選択肢がないエピソードはその場で確定・反映する
  if (!episode.choices && episode.resolved) {
    const beforeMetrics: V13Metrics = { ...state.metrics };
    const afterMetrics = applyMetricDeltas(
      beforeMetrics,
      episode.resolved.deltas,
      state.week,
      state.flags.readthroughDone,
    );
    episode.resolved.beforeMetrics = beforeMetrics;
    episode.resolved.afterMetrics = afterMetrics;
    state.metrics = afterMetrics;
    if (state.week === 3 && actionId === "meeting") {
      state.flags.localInsiderInfo = true;
    }
    if (state.week === 2 && actionId === "life" && !episode.variantId) {
      state.flags.tutorBoost = true;
    }
    if (state.week === 5 && actionId === "life" && !episode.variantId) {
      state.flags.wikiRead = true;
    }
    if (state.week === 7 && actionId === "meeting") {
      state.flags.jointMeetingDone = true;
    }
    if (state.week === 12 && actionId === "life" && !episode.variantId) {
      state.flags.sendaiTripDone = true;
    }
    if (
      state.week === 10 &&
      actionId === "meeting" &&
      episode.sceneKey === "romanceNightTalk"
    ) {
      state.flags.romanceDeepened = true;
    }
    if (
      state.week === 12 &&
      actionId === "meeting" &&
      episode.sceneKey === "romanceSealStory"
    ) {
      state.flags.romanceSealed = true;
    }
    state.logs.push({
      id: `w${state.week}-${actionId}-${state.logs.length}`,
      week: state.week,
      calendarLabel: calendarLabelFor(state.week),
      categoryLabel: episode.categoryLabel,
      title: episode.title,
      body: `${episode.body} ${episode.resolved.outcomeBody}`,
      sceneKey: episode.resolved.resultSceneKey ?? episode.sceneKey,
      tone: episode.resolved.tone,
      deltas: episode.resolved.deltas,
    });
  }

  return state;
}

export function commitWeeklyActions(
  state: V13GameState,
  selectedActions: readonly ActionCardId[],
): V13GameState {
  if (state.phase !== "choose_actions") return state;
  const cards = getWeeklyActionCards(
    state.week,
    state.schoolId,
    state.flags,
    state.metrics.preparation,
    state.weeklyPlanVariants,
  );
  const validSet = new Set(cards.filter((c) => !c.disabled).map((c) => c.id));
  const uniqueSelected = Array.from(new Set(selectedActions)).filter((id) =>
    validSet.has(id),
  );
  const required = Math.min(state.weekActionLimit, validSet.size);
  if (uniqueSelected.length !== required || uniqueSelected.length === 0) {
    return state;
  }

  const next = cloneState(state);
  const [first, ...rest] = uniqueSelected;
  next.queuedActions = rest;
  next.weeklyMeetingRomance = isRomanceEligible(state);
  return startEpisode(next, first);
}

export function chooseEpisodeOption(
  state: V13GameState,
  choiceId: string,
): V13GameState {
  if (
    state.phase !== "event_play" ||
    !state.activeEpisode ||
    !state.activeEpisode.choices ||
    state.activeEpisode.resolved
  ) {
    return state;
  }

  const next = cloneState(state);
  const ep = next.activeEpisode!;
  const chosen = ep.choices!.find((c) => c.id === choiceId);
  if (!chosen) return state;

  let outcomeBody = "";
  let tone: Tone = "good";
  let deltas: Partial<V13Metrics> = {};
  let resultSceneKey: V13SceneKey = ep.resultSceneKey ?? ep.sceneKey;

  if (next.week === 1 && ep.actionId === "preparation") {
    next.flags.mayPrepCount += 1;
    if (choiceId === "deep_list") {
      next.flags.thoroughAnalysis = true;
      deltas = { preparation: 11, condition: -14 };
      outcomeBody =
        "公式HPと過去のコンセプトから学校の前提を整理し、先生への確認ポイントも明確になった。";
      tone = "good";
      resultSceneKey = "analysisDone";
    } else {
      deltas = { preparation: 10, bond: 4, condition: -12 };
      outcomeBody =
        "みんこうの口コミや地域の評判から、部活や課題のリアルな空気感がかなり掴めた！公式の条件は来週のZoom連絡でしっかり確かめよう。";
      tone = "good";
      resultSceneKey = "rumorMap";
    }
  } else if (next.week === 2 && ep.actionId === "preparation") {
    next.flags.mayPrepCount += 1;
    next.flags.zoomChecked = true;
    if (choiceId === "listen_teacher") {
      resultSceneKey = "zoomDone";
      next.flags.zoomStance = "teacher";
      deltas = { preparation: 11, condition: -14 };
      outcomeBody =
        "打ち合わせ後すぐに確認メールを送信！先生からも丁寧な返事が届き、会場や時間の前提をしっかり押さえられた。";
      tone = "good";
    } else {
      resultSceneKey = "zoomStudentDone";
      next.flags.zoomStance = "student";
      deltas = { preparation: 10, bond: 3, condition: -14 };
      outcomeBody =
        "「事前アンケートで生徒の本音も確かめたい」と合意を取り付けた。議事録にアンケートの方針を追記し、先生へ確認メールを送った。";
      tone = "good";
    }
  } else if (next.week === 3 && ep.actionId === "preparation") {
    next.flags.mayPrepCount += 1;
    next.flags.surveySent = true;
    if (choiceId === "structured") {
      resultSceneKey = "surveyStructuredDone";
      next.flags.surveyStyle = "structured";
      deltas = { preparation: 11, condition: -14 };
      outcomeBody =
        "選択式中心の答えやすいフォームが完成し、金曜朝の配布にも間に合った！試験休み明けに集まるデータが楽しみだ。";
      tone = "good";
    } else {
      resultSceneKey = "surveyFreeformDone";
      next.flags.surveyStyle = "freeform";
      deltas = { preparation: 7, condition: -14 };
      outcomeBody =
        "自由記述多めのフォームを送付完了。本音が出ることを祈る一方、「特になし」ばかりにならないか少しドキドキしている。";
      tone = "normal";
    }
  } else if (next.week === 4 && ep.actionId === "preparation") {
    next.flags.brokeExamBreak = true;
    if (choiceId === "solo_ai") {
      resultSceneKey = "examForceSoloDone";
      next.flags.examForceStyle = "solo_ai";
      deltas = { preparation: 9, study: -6, condition: -20 };
      outcomeBody = hasCompletedStudyThisWeek(next)
        ? "試験休み中に自分で企画資料も進めた！資料は上がったけれど、別の科目のレポートまでは手が回らずほぼAIに丸投げすることに。これ、単位くればいい方だなー。"
        : "試験休み中に自分で企画資料を進めた！資料は上がったけれど、自分のレポートはほぼ全部AIに丸投げすることに。これ、単位くればいい方だなー。";
      tone = "bad";
    } else {
      resultSceneKey = "examForceMtgDone";
      next.flags.examForceStyle = "empty_mtg";
      deltas = { preparation: 2, bond: 4, study: -4, condition: -12 };
      outcomeBody =
        "作成mtgを試験休み中に入れたけれど、みんな勉強したいから参加者が少ない！結局、顔を出してくれた同期と少し話しただけで解散した。勉強も企画作成も進まないのは悲しい。";
      tone = "bad";
    }
  } else if (next.week === 5 && ep.actionId === "preparation") {
    next.flags.junePrepCount += 1;
    if (choiceId === "imagine_forward") {
      resultSceneKey = "surveyHypothesisDone";
      next.flags.surveyInsight = "fallback";
      deltas = { preparation: 7, condition: -10 };
      outcomeBody = next.flags.mayAutoFallback
        ? "日程を優先し、今ある回答と班員の高校時代の経験から仮説を組み立てた。来週のコンセプト会議では丁寧に議論して補おう。"
        : "先生に生徒の普段の様子を聞き、班員の高校時代の経験もあわせて仮説を立てた。来週のコンセプト会議で、聞けなかった点を整理しよう。";
      tone = "normal";
    } else if (choiceId === "extra_survey") {
      resultSceneKey = "surveyFollowupSentDone";
      next.flags.surveyInsight = "followup";
      deltas = { preparation: 10, bond: 2, condition: -18 };
      outcomeBody = next.flags.mayAutoFallback
        ? "先生へお願いして短い追加アンケートを実施！日程はきつくなったが、生徒の本音にぐっと近づくデータが集まった。"
        : "先生に協力をお願いして簡易フォームを配布した。短い回収期間でも、生徒の普段の関心や進路の悩みがいくつか見えてきた！";
      tone = "good";
    } else if (choiceId === "focus_daily") {
      resultSceneKey = "surveyInsightDailyDone";
      next.flags.surveyInsight = "daily";
      deltas = { preparation: 10, bond: 3, condition: -12 };
      outcomeBody =
        "部活との両立や日々の勉強法に関する声をグラフに整理！等身大の悩みへ寄り添う強い根拠が揃った。";
      tone = "good";
    } else if (choiceId === "focus_meaning") {
      resultSceneKey = "surveyInsightCareerDone";
      next.flags.surveyInsight = "meaning";
      deltas = { preparation: 11, condition: -14 };
      outcomeBody =
        "日常の悩みから将来の進路観まで一枚の資料へまとめた。学校の期待と生徒の本音をつなぐ視点がはっきりしてきた。";
      tone = "good";
    } else if (choiceId === "face_meaning") {
      resultSceneKey = "surveyFreeformMeaningDone";
      next.flags.surveyInsight = "meaning";
      deltas = { preparation: 11, bond: 4, condition: -14 };
      outcomeBody =
        "「大学に行く意味」という一行を班で真正面から議論した。自分たちの言葉で将来を語る企画にしようと気持ちが一つになった。";
      tone = "good";
    } else {
      resultSceneKey = "surveyFreeformCampusDone";
      next.flags.surveyInsight = "daily";
      deltas = { preparation: 9, bond: 3, condition: -10 };
      outcomeBody =
        "恋愛やサークル、バイトへの素朴な質問も丁寧に拾い上げた。まず親しみやすさから距離を縮めるヒントが見えてきた。";
      tone = "good";
    }
  } else if (next.week === 5 && ep.actionId === "meeting") {
    if (choiceId === "wiki_screen_share") {
      deltas = { bond: 12, condition: 12 };
      outcomeBody =
        "隣で新入生と画面を見ながら、Wikiへのログイン手順を一緒に試した。ログインできたあとも会話が弾み、すっかり打ち解けた！";
      resultSceneKey = "clubChatDone";
    } else {
      deltas = { bond: 8, preparation: 6, condition: 8 };
      outcomeBody =
        "画像つきの手順書をまとめてSlackに共有。ほかの新入生からも「助かります！」と反応があり、今後の引き継ぎにも活きそうだ！";
      resultSceneKey = "wikiReadDone";
    }
  } else if (next.week === 6 && ep.actionId === "preparation") {
    next.flags.junePrepCount += 1;
    if (choiceId === "concept_todai") {
      resultSceneKey = "conceptDoneTodai";
      next.flags.conceptAxis = "todai";
      deltas = { preparation: 10, bond: 2, condition: -12 };
      outcomeBody =
        "「東大の魅力をまっすぐ伝える」軸で合意！統括の熱量も高まり、興味が薄い生徒にも届く見せ方を作成で工夫していく。";
      tone = "good";
    } else if (choiceId === "concept_daily") {
      resultSceneKey = "conceptDoneDaily";
      next.flags.conceptAxis = "daily";
      deltas = { preparation: 11, bond: 4, condition: -14 };
      outcomeBody =
        "「勉強や日常の悩みに寄り添う」軸に決定！高校を出たばかりの1年生の共感も集まり、班全体が腹落ちする方向になった。";
      tone = "good";
    } else {
      resultSceneKey = "conceptDoneCareer";
      next.flags.conceptAxis = "career";
      deltas = { preparation: 11, bond: 3, condition: -14 };
      outcomeBody =
        "「東大を進路の選択肢のひとつとして示す」折衷軸に決定！先生の期待と生徒の本音のどちらも外さない着地点が見つかった。";
      tone = "good";
    }
  } else if (next.week === 6 && ep.actionId === "meeting") {
    if (choiceId === "invite_dinner") {
      next.flags.romanceRoute = true;
      deltas = { bond: 10, condition: 16 };
      outcomeBody =
        "少し照れながら誘うと、統括は嬉しそうに「ちょうどお腹すいてた！」と笑った。大学生活の話で弾み、帰り道には心の距離がぐっと縮まっていた。";
      tone = "good";
      resultSceneKey = "romanceDinnerDone";
    } else {
      next.flags.romanceRoute = false;
      deltas = { bond: 7, preparation: 4, condition: 12 };
      outcomeBody =
        "「遅くまでお疲れさま、また来週！」と爽やかに見送った。班長と統括として息の合った信頼関係が築けていて、作成も心強く進められそうだ。";
      tone = "good";
      resultSceneKey = "walkHomeStationDone";
    }
  } else if (
    (next.week === 7 || next.week === 8) &&
    ep.actionId === "preparation"
  ) {
    if (next.week === 8 && next.flags.selectedContents.length > 0) {
      next.flags.mediationDone = true;
    }
    const addContent = (ct: ContentType) => {
      if (!next.flags.selectedContents.includes(ct)) {
        next.flags.selectedContents.push(ct);
        next.flags.contentDraftCount += 1;
      }
    };

    if (choiceId === "pick_CT") {
      addContent("CT");
      resultSceneKey = "contentMakeCT";
      deltas = { preparation: 11, condition: -14 };
      outcomeBody =
        "安田講堂をメインに閉じた赤門も紹介することにした。そういえば、CT担当の農学部の上級生が、弥生もルートに組み込んでくれないかとコン担に懇願していた。";
      tone = "good";
    } else if (choiceId === "pick_PT") {
      addContent("PT");
      resultSceneKey = "contentMakePT";
      deltas = { preparation: 11, condition: -14 };
      outcomeBody =
        "高校生の日常に近い例から話を始める構成に決めた。次のmtgまでに初稿を持ち寄る。";
      tone = "good";
    } else if (choiceId === "pick_PD") {
      addContent("PD");
      resultSceneKey = "contentMakePD";
      deltas = { preparation: 10, bond: 3, condition: -13 };
      outcomeBody =
        "作成mtgで「東大生の一日」を持ち寄ったら2限に出ていない人ばかりで大笑い！等身大の失敗談も交えたパネルディスカッション案ができた。";
      tone = "good";
    } else if (choiceId === "pick_WS") {
      addContent("WS");
      resultSceneKey = "contentMakeWS";
      deltas = { preparation: 11, bond: 2, condition: -15 };
      outcomeBody =
        "案出しに苦戦しつつも、高校生が自分の言葉で一歩を書き出せるワークショップ案が形になった！作業時間の調整が次の鍵だ。";
      tone = "good";
    } else if (choiceId === "pd_rookie_pair") {
      const companion: ContentType = next.schoolId === "hongo_ct" ? "CT" : "WS";
      addContent(companion);
      resultSceneKey = "pdSpeakerRookieDone";
      next.flags.pdSpeaker = "rookie";
      deltas = { preparation: 11, bond: 4, condition: -14 };
      outcomeBody = `フレッシュな新入生にPD登壇をお願いし、${contentLabel(companion)}も並走して初稿が完成！高校生と近い目線で温かく届けられそうだ。`;
      tone = "good";
    } else if (choiceId === "pd_senior_pair") {
      const companion: ContentType = next.schoolId === "hongo_ct" ? "CT" : "WS";
      addContent(companion);
      resultSceneKey = "pdSpeakerSeniorDone";
      next.flags.pdSpeaker = "senior";
      deltas = { preparation: 12, bond: 2, condition: -14 };
      outcomeBody = `経験豊富な上級生にPD登壇を任せ、${contentLabel(companion)}の初稿も同時進行で形にした！安定した掛け合いが期待できそうだ。`;
      tone = "good";
    } else if (choiceId === "second_pd_rookie") {
      addContent("PD");
      resultSceneKey = "pdSpeakerRookieDone";
      next.flags.pdSpeaker = "rookie";
      deltas = { preparation: 11, bond: 4, condition: -14 };
      outcomeBody =
        "2本目の柱として新入生中心のパネルディスカッションを立ち上げた！本番で緊張しないよう練習会でしっかり伴走しよう。";
      tone = "good";
    } else if (choiceId === "second_pd_senior") {
      addContent("PD");
      resultSceneKey = "pdSpeakerSeniorDone";
      next.flags.pdSpeaker = "senior";
      deltas = { preparation: 12, bond: 2, condition: -14 };
      outcomeBody =
        "2本目の柱としてベテラン上級生中心のパネルディスカッションを立ち上げた！時間管理もアドリブも頼もしい布陣になった。";
      tone = "good";
    }
  } else if (next.week === 9 && ep.actionId === "preparation") {
    if (choiceId === "rush_primary") {
      resultSceneKey = "contentMakeRushPrimary";
      const primaryType: ContentType =
        next.schoolId === "hongo_ct" ? "CT" : "PT";
      if (!next.flags.selectedContents.includes(primaryType)) {
        next.flags.selectedContents.push(primaryType);
        next.flags.contentDraftCount += 1;
      }
      deltas = { preparation: 10, condition: -18 };
      outcomeBody = `班員と必死に手を動かし、なんとか${contentLabel(primaryType)}の骨組みを1本形にした！細かい敲きは練習会で必死に詰めよう。`;
      tone = "normal";
    } else if (choiceId === "rush_ws") {
      resultSceneKey = "contentMakeRushWS";
      if (!next.flags.selectedContents.includes("WS")) {
        next.flags.selectedContents.push("WS");
        next.flags.contentDraftCount += 1;
      }
      deltas = { preparation: 9, bond: 3, condition: -18 };
      outcomeBody =
        "突貫でワークショップの骨組みを完成させた！体力は大きく削れたが、来週の練習会へ最低限のたたき台を持ち込めそうだ。";
      tone = "normal";
    } else if (choiceId === "polish_slides") {
      next.flags.polishTextDone = true;
      resultSceneKey = "polishTextDone";
      if (
        next.flags.selectedContents.includes("PD") &&
        next.flags.pdSpeaker === null
      ) {
        next.flags.pdSpeaker = "senior";
      }
      deltas = { preparation: 12, condition: -14 };
      outcomeBody =
        "何度も敲きを重ねて文字を大きくして情報を絞り、専門用語も高校生向けに噛み砕いた！広い教室の後ろからでもくっきり見える仕上がりだ。";
      tone = "good";
    } else {
      next.flags.polishTimeDone = true;
      resultSceneKey = "polishTimeDone";
      if (
        next.flags.selectedContents.includes("PD") &&
        next.flags.pdSpeaker === null
      ) {
        next.flags.pdSpeaker = "senior";
      }
      deltas = { preparation: 11, bond: 3, condition: -14 };
      outcomeBody = next.flags.selectedContents.includes("WS")
        ? "盛り込みすぎていたワークを削ぎ落とし、予定の時間内に収まるよう台本と進行表を調整！来週の練習会が楽しみだ。"
        : "説明を短くできる箇所とパートの切り替えを見直し、予定の時間内に収まるよう台本と進行表を整えた！";
      tone = "good";
    }
    next.flags.polishDone = Boolean(
      next.flags.polishTextDone || next.flags.polishTimeDone,
    );
  } else if (next.week === 9 && ep.actionId === "meeting") {
    if (choiceId === "send_dm") {
      next.flags.rookieFollowUp = true;
      deltas = { bond: 11, condition: -4 };
      outcomeBody =
        "「授業とバイトが忙しくて言い出しづらかったんです」と返信が来た！まずスライド1枚だけ一緒に作る約束をして、笑顔で戻ってきてくれた。";
      tone = "good";
      resultSceneKey = "rookieDmDone";
    } else {
      next.flags.rookieFollowUp = false;
      deltas = { bond: 6, condition: 10 };
      outcomeBody =
        "無理に呼び出さず全体連絡に「来られるときだけで大丈夫」と温かい一言を添えた。相手のペースを尊重でき、班の居心地も守れた。";
      tone = "normal";
      resultSceneKey = "rookieWaitDone";
    }
  } else if (next.week === 10 && ep.actionId === "preparation") {
    if (choiceId === "w10_rush_outline" || choiceId === "w10_rush_talk") {
      next.flags.practiceStyle = "rush";
      next.flags.contentDraftCount = Math.max(next.flags.contentDraftCount, 1);
      const fallbackType: ContentType =
        next.schoolId === "hongo_ct" ? "CT" : "PT";
      if (next.flags.selectedContents.length === 0) {
        next.flags.selectedContents.push(fallbackType);
      }
      if (choiceId === "w10_rush_outline") {
        deltas = { preparation: 9, condition: -18 };
        outcomeBody =
          "班員と必死にメモを繋ぎ、進行表と要点スライドの骨組みをなんとか形にした！細部の仕上げは残り2週間で挽回するしかない。";
        tone = "normal";
        resultSceneKey = "practiceZeroFrameDone";
      } else {
        deltas = { preparation: 7, bond: 3, condition: -16 };
        outcomeBody =
          "スライドは最小限に留め、自分の言葉で話す練習へ集中した。本番の度胸はついたが、資料の完成度にはまだ不安が残る。";
        tone = "normal";
        resultSceneKey = "practiceZeroOralDone";
      }
    } else if (
      choiceId === "w10_provisional_student" ||
      choiceId === "w10_provisional_timing"
    ) {
      next.flags.provisionalPracticeDone = true;
      if (choiceId === "w10_provisional_student") {
        resultSceneKey = "practiceProvStudentDone";
        next.flags.practiceStyle = "student_check";
        deltas = { preparation: 10, bond: 3, condition: -14 };
        outcomeBody =
          "説明が難しいところで、高校生役の班員が3分も沈黙してしまった。説明が難しすぎる箇所を洗い出せたおかげで、残りの仕上げ方針がはっきりした。";
        tone = "good";
      } else {
        resultSceneKey = "practiceProvTimingDone";
        next.flags.practiceStyle = "timing";
        deltas = { preparation: 11, condition: -14 };
        outcomeBody =
          "本番どおり通すと、各パートが少しずつ押して12分超過していることが判明した！本番で時間調整する巻きポイントを全員で共有でき、大きな収穫になった。";
        tone = "good";
      }
    } else {
      next.flags.practiceDone = true;
      if (choiceId === "w10_practice_route") {
        next.flags.practiceStyle = "route_check";
        deltas = { preparation: 12, bond: 3, condition: -14 };
        outcomeBody =
          "日陰の通路や教育学部棟のトイレ、休憩ベンチの位置まで地図へ書き込み完了！高校生の歩幅に合わせた安全なルートが仕上がった。";
        tone = "good";
        resultSceneKey = "map";
      } else if (choiceId === "w10_practice_offline") {
        resultSceneKey = "practiceOfflineDone";
        next.flags.practiceStyle = "local_dl";
        next.flags.localBackupDone = true;
        deltas = { preparation: 12, bond: 2, condition: -14 };
        outcomeBody =
          "山の中の会場で通信が切れても困らないよう、発表スライドと動画のオフライン版を全員へ配布！移動の集合場所も全員で確認した。";
        tone = "good";
      } else if (choiceId === "w10_practice_hybrid") {
        resultSceneKey = "practiceHybridDone";
        next.flags.practiceStyle = "hybrid_check";
        deltas = { preparation: 12, bond: 3, condition: -14 };
        outcomeBody =
          "現地と東京のオンライン担当を繋いで掛け合いを徹底確認！画面越しのツッコミも自然に決まり、当日の掛け合いが楽しみになった。";
        tone = "good";
      } else if (choiceId === "w10_practice_student") {
        resultSceneKey = "practiceOnlineDone";
        next.flags.practiceStyle = "student_check";
        deltas = { preparation: 12, bond: 3, condition: -14 };
        outcomeBody =
          "ウィンドウ共有の徹底とミュート対策を確認し、鋭い質問にも落ち着いて返せるまで練習できた！オンライン本番の安心感が段違いだ。";
        tone = "good";
      } else {
        resultSceneKey = "practiceTimingDone";
        next.flags.practiceStyle = "timing";
        deltas = { preparation: 12, bond: 2, condition: -14 };
        outcomeBody =
          "本番どおり通して計測すると、12分超過していることが判明した！巻きポイントと進行キューを全員で揃え、時間内に収める手応えを掴んだ。";
        tone = "good";
      }
    }
  } else if (next.week === 11 && ep.actionId === "preparation") {
    next.flags.brokeFinalExamBreak = true;
    if (choiceId === "w11_force_slides") {
      deltas = { preparation: 10, study: -7, condition: -20 };
      outcomeBody =
        "徹夜気味で企画資料の抜け漏れを突貫補強した！資料は進んだものの、期末ノートが頭に入らず試験本番が綱渡りになった……！";
      tone = "bad";
      resultSceneKey = "examPanic";
    } else {
      deltas = { preparation: 5, study: -3, condition: -10 };
      outcomeBody =
        "連絡とファイル整理だけ短時間で片付けた。試験休みを少し削った分は、残りの時間で集中して期末テストに備えよう。";
      tone = "good";
      resultSceneKey = "finalsForceShortDone";
    }
  } else if (next.week === 12 && ep.actionId === "preparation") {
    // 旧セーブで制作0本のまま資料確認の選択肢を開いていた場合も立て直す。
    if (next.flags.selectedContents.length === 0) {
      return startEpisode(next, "preparation");
    }
    next.flags.readthroughDone = true;
    if (choiceId === "w12_align_pages") {
      next.flags.noContradiction = true;
      resultSceneKey = "readthroughPagesDone";
      deltas = { preparation: 13, bond: 3, condition: -12 };
      outcomeBody =
        "配布資料と進行台本を1ページずつ突き合わせたら、説明の順序が食い違っている箇所を発見。すぐに修正できた！本番前の不安が一気に晴れた。";
      tone = "good";
    } else {
      next.flags.localBackupDone = true;
      resultSceneKey = "readthroughBackupDone";
      deltas = { preparation: 13, bond: 4, condition: -12 };
      outcomeBody =
        "発表スライドを全員の端末へローカル保存し、当日の合図と進行キューまで確認完了！どんなハプニングにも動じない布陣になった。";
      tone = "good";
    }
  }

  const beforeMetrics: V13Metrics = { ...next.metrics };
  const afterMetrics = applyMetricDeltas(
    beforeMetrics,
    deltas,
    next.week,
    next.flags.readthroughDone,
  );
  next.metrics = afterMetrics;
  ep.resultSceneKey = resultSceneKey;
  ep.resolved = {
    choiceLabel: chosen.label,
    outcomeBody,
    tone,
    deltas,
    beforeMetrics,
    afterMetrics,
    resultSceneKey,
  };
  next.logs.push({
    id: `w${next.week}-${ep.actionId}-${next.logs.length}`,
    week: next.week,
    calendarLabel: calendarLabelFor(next.week),
    categoryLabel: ep.categoryLabel,
    title: ep.title,
    body: `${chosen.label} → ${outcomeBody}`,
    sceneKey: resultSceneKey,
    tone,
    deltas,
  });

  return next;
}

export function advanceAfterEpisode(state: V13GameState): V13GameState {
  if (state.phase !== "event_play" || !state.activeEpisode?.resolved) {
    return state;
  }
  const next = cloneState(state);

  // 今週まだ残っている予定があれば次を再生
  if (next.queuedActions.length > 0) {
    const [nextAction, ...rest] = next.queuedActions;
    next.queuedActions = rest;
    return startEpisode(next, nextAction);
  }

  next.activeEpisode = null;

  // W4終了時は中間レポート・テスト判定へ
  if (next.week === 4) {
    next.phase = "midterm_ready";
    return next;
  }

  // W6→W7遷移時の月次フォールバック（コンセプト未決）
  if (next.week === 6 && next.flags.conceptAxis === null) {
    next.flags.juneAutoFallback = true;
    next.flags.conceptAxis = "todai";
    next.metrics = applyMetricDeltas(next.metrics, { bond: -4 }, next.week);
    next.logs.push({
      id: `w6-june-fallback`,
      week: 6,
      calendarLabel: calendarLabelFor(6),
      categoryLabel: "企画進行",
      title: "統括の独断仮案で制作期へ突入",
      body: "6月前半にコンセプトを決めきれず、統括の仮案「いざ行こう、東大へ！」で作成へ進むことになった。",
      sceneKey: "conceptStory",
      tone: "bad",
      deltas: { bond: -4 },
    });
  }

  // W11終了時は期末テストへ
  if (next.week === 11) {
    next.phase = "finals_ready";
    return next;
  }

  // 次週へ進む（W13は大一番カットインで風邪スキップなし）
  const nextWeek = Math.min(next.maxWeeks, next.week + 1);
  const triggerCold = nextWeek < 13 && next.metrics.condition <= COLD_THRESHOLD;
  const cutin = cutinMetaForWeek(nextWeek, triggerCold);

  next.week = nextWeek;
  next.pendingColdWeek = triggerCold;
  next.phase = "cutin";
  next.cutinTitle = cutin.title;
  next.cutinSubtitle = cutin.subtitle;
  next.cutinKind = cutin.kind;
  next.actionCountNote = null;
  return next;
}

export function resolveMidterm(state: V13GameState, face?: Face): V13GameState {
  if (state.phase !== "midterm_ready") return state;
  const next = cloneState(state);
  const wheelInfo = midtermWheelForStudy(next);

  let tone: Tone;
  if (next.variant === "climax" && face !== undefined) {
    tone = wheelInfo.wheel[face - 1];
  } else {
    if (next.metrics.study >= 32 && !next.flags.brokeExamBreak) {
      tone = "good";
    } else if (next.metrics.study >= 16) {
      tone = "normal";
    } else {
      tone = "bad";
    }
  }

  const details: Array<{ text: string; outcome: "good" | "bad" | "neutral" }> =
    [];

  if (tone === "bad") {
    if (next.metrics.study < 25) {
      details.push({
        text: "普段の勉強時間が足りず、試験範囲の応用問題で手が止まってしまった。",
        outcome: "bad",
      });
    } else {
      details.push({
        text: "予想外の難問が重なり、試験本番で実力を出し切れなかった。",
        outcome: "bad",
      });
    }
  }

  if (next.flags.brokeExamBreak) {
    const report = hasCompletedStudyThisWeek(next)
      ? "別の科目のレポート"
      : "レポート";
    details.push({
      text:
        next.flags.examForceStyle === "solo_ai"
          ? `試験休み中に企画資料を優先したため、${report}がAI丸投げ気味になりギリギリの綱渡りだった。`
          : "試験休み中にmtgを開いたものの参加者が少なく、勉強時間を削った割に進まなかった。",
      outcome: "bad",
    });
  } else if (hasCompletedStudyThisWeek(next)) {
    details.push({
      text:
        tone === "bad"
          ? "試験休みを守って直前に追い込んだおかげで、単位の全滅だけはなんとか免れた。"
          : "試験休みをしっかり守り、レポートと過去問対策に向き合えた。",
      outcome: tone === "bad" ? "neutral" : "good",
    });
  } else {
    details.push({
      text: restedWithColdThisWeek(next)
        ? "風邪で予定を見送り、試験前は体力を戻すための休養に充てた。"
        : "試験休みは守ったが、今週は対策に時間を取らないまま中間試験を迎えた。",
      outcome: "neutral",
    });
  }

  if (next.flags.tutorBoost) {
    details.push({
      text:
        tone === "bad"
          ? "家庭教師バイトで復習した基礎のおかげで、基本問題の部分点は拾えた。"
          : "家庭教師バイトで復習した基礎が、思わぬところで役に立った。",
      outcome: "good",
    });
  }

  const title =
    tone === "good"
      ? "中間試験＆レポート、好調な手応え！"
      : tone === "normal"
        ? "中間試験＆レポート、なんとか乗り切った"
        : "中間試験＆レポート、進振りに向けて赤信号……";

  const summary =
    tone === "good"
      ? "本番で落ち着いて実力を出せて、納得の出来で5月を締めくくれた！"
      : tone === "normal"
        ? "完璧とはいかないものの、取れるところはしっかり取って単位を死守。7月の期末に向けて気を引き締めよう。"
        : "試験場で冷や汗が止まらなかった。このままじゃ進振りがヤバい、7月の期末ではもっと点を取らなきゃ……！";

  const result: V13MidtermResult = {
    title,
    tone,
    face,
    summary,
    details,
  };

  next.midtermResult = result;
  next.logs.push({
    id: `w4-midterm`,
    week: 4,
    calendarLabel: calendarLabelFor(4),
    categoryLabel: "中間試験",
    title,
    body: summary,
    sceneKey: tone === "bad" ? "examPanic" : "examClear",
    tone,
  });
  next.phase = "midterm_result";
  return next;
}

export function advanceAfterMidterm(state: V13GameState): V13GameState {
  if (state.phase !== "midterm_result") return state;
  const next = cloneState(state);

  if (next.flags.mayPrepCount === 0) {
    next.flags.mayAutoFallback = true;
    next.logs.push({
      id: `w4-may-fallback`,
      week: 4,
      calendarLabel: calendarLabelFor(4),
      categoryLabel: "企画進行",
      title: "統括が5月の連絡とアンケートを代行",
      body: "対象校分析・先生とのZoom・事前アンケートの送付が未実施だったため、統括が最低限の連絡を取り、自由記述中心の仮アンケートを回してくれた。6月はデータ不足からの立て直しになる。",
      sceneKey: "surveyUncollectedStory",
      tone: "bad",
    });
  }

  const nextWeek = 5;
  const triggerCold = next.metrics.condition <= COLD_THRESHOLD;
  const cutin = cutinMetaForWeek(nextWeek, triggerCold);

  next.week = nextWeek;
  next.pendingColdWeek = triggerCold;
  next.phase = "cutin";
  next.cutinTitle = cutin.title;
  next.cutinSubtitle = cutin.subtitle;
  next.cutinKind = cutin.kind;
  next.actionCountNote = null;
  return next;
}

export const finishMayPhase = advanceAfterMidterm;

export function finalsWheelForStudy(state: V13GameState): MidtermWheelInfo {
  const { study } = state.metrics;
  const info = rankFromPoints(study);
  if (study < 30 || (state.flags.brokeFinalExamBreak && study < 45)) {
    return {
      wheel: makeWheel(5, 5, 0),
      readinessLabel: `勉強ランク ${info.rank}（対策不足）`,
      capNote:
        "勉強の積み上げや試験休みの確保が足りず、今は高評価の枠が並ばない状態です。",
    };
  }
  if (study < 50 || state.flags.brokeFinalExamBreak) {
    return {
      wheel: makeWheel(3, 5, 2),
      readinessLabel: `勉強ランク ${info.rank}`,
    };
  }
  if (study < 70) {
    return {
      wheel: makeWheel(2, 4, 4),
      readinessLabel: `勉強ランク ${info.rank}`,
    };
  }
  return {
    wheel: makeWheel(1, 3, 6),
    readinessLabel: `勉強ランク ${info.rank}（万全）`,
  };
}

export function resolveFinals(state: V13GameState, face?: Face): V13GameState {
  if (state.phase !== "finals_ready") return state;
  const next = cloneState(state);
  const wheelInfo = finalsWheelForStudy(next);

  let tone: Tone;
  if (next.variant === "climax" && face !== undefined) {
    tone = wheelInfo.wheel[face - 1];
  } else {
    if (next.metrics.study >= 58 && !next.flags.brokeFinalExamBreak) {
      tone = "good";
    } else if (next.metrics.study >= 32) {
      tone = "normal";
    } else {
      tone = "bad";
    }
  }

  const details: V13MidtermDetail[] = [];

  if (tone === "good") {
    details.push({
      text: "記述問題にも落ち着いて答えられ、狙っていた科目の点数も大きく伸びた。",
      outcome: "good",
    });
  } else if (tone === "bad") {
    details.push({
      text:
        next.metrics.study < 35
          ? "Sセメを通して勉強時間が足りず、記述問題で大きく失点してしまった。"
          : "山場科目の出題傾向が予想とズレてしまい、進振りの底点に向けて厳しい結果になった。",
      outcome: "bad",
    });
  } else {
    details.push({
      text: "得意科目でしっかり点数を稼ぎ、進振りの候補を残しつつSセメの単位を守り切った。",
      outcome: "neutral",
    });
  }

  if (next.flags.brokeFinalExamBreak) {
    details.push({
      text: "試験休み中に企画作業へ時間を割いたツケが回り、期末テスト直前の暗記がギリギリになった。",
      outcome: "bad",
    });
  } else if (hasCompletedStudyThisWeek(next)) {
    details.push({
      text:
        tone === "bad"
          ? "試験休みを守って部室のシケプリへ食らいついたおかげで、単位の全滅だけは回避できた。"
          : "試験休みをきっちり守り、部室で仲間とシケプリ・過去問を共有できたのが大きかった。",
      outcome: tone === "bad" ? "neutral" : "good",
    });
  } else {
    details.push({
      text: restedWithColdThisWeek(next)
        ? "風邪で勉強の予定を見送り、期末テストの直前は休養に充てた。"
        : "試験休みは守ったが、今週は対策に時間を取らないまま期末テストを迎えた。",
      outcome: "neutral",
    });
  }

  if (next.flags.tutorBoost) {
    details.push({
      text: "5月に始めた家庭教師バイトで基本に立ち返っていたのも、地味に答案を支えてくれた。",
      outcome: "good",
    });
  }

  const title =
    tone === "good"
      ? "期末テスト、納得の好成績！"
      : tone === "normal"
        ? "期末テスト、着実に単位を死守"
        : "期末テスト、単位の危機……";

  const summary =
    tone === "good"
      ? "Sセメのテストを堂々クリア！進振りに向けて心強い点数を確保できた。"
      : tone === "normal"
        ? "ヒヤッとする科目もあったが、取れるところを着実に拾ってSセメを突破。いよいよ企画本番へ集中だ。"
        : "進振りの点数が頭をよぎる苦しい結果に。「希望の学科に届くか……！」と冷や汗を拭いつつ、気持ちを企画本番へ切り替えた。";

  const sceneKey: V13SceneKey = tone === "bad" ? "finalsPanic" : "finalsClear";
  const result: V13MidtermResult = {
    title,
    tone,
    face,
    summary,
    details,
    sceneKey,
  };

  next.finalsResult = result;
  next.logs.push({
    id: `w11-finals`,
    week: 11,
    calendarLabel: calendarLabelFor(11),
    categoryLabel: "期末テスト",
    title,
    body: summary,
    sceneKey,
    tone,
  });
  next.phase = "finals_result";
  return next;
}

export function advanceAfterFinals(state: V13GameState): V13GameState {
  if (state.phase !== "finals_result") return state;
  const next = cloneState(state);

  const nextWeek = 12;
  const triggerCold = next.metrics.condition <= COLD_THRESHOLD;
  const cutin = cutinMetaForWeek(nextWeek, triggerCold);

  next.week = nextWeek;
  next.pendingColdWeek = triggerCold;
  next.phase = "cutin";
  next.cutinTitle = cutin.title;
  next.cutinSubtitle = cutin.subtitle;
  next.cutinKind = cutin.kind;
  next.actionCountNote = null;
  return next;
}

export function liveWheelForPrep(state: V13GameState): MidtermWheelInfo {
  const { preparation } = state.metrics;
  const info = rankFromPoints(preparation);
  const { contentDraftCount, practiceDone, readthroughDone } = state.flags;

  if (contentDraftCount < 2 || preparation < 50) {
    return {
      wheel: makeWheel(5, 5, 0),
      readinessLabel: `企画準備 ${info.rank}（未完成あり）`,
      capNote:
        "コンテンツ制作や準備が十分に揃っていないため、今は大成功の枠が並ばない状態です。",
    };
  }
  if (preparation < 70 || (!practiceDone && !readthroughDone)) {
    return {
      wheel: makeWheel(3, 5, 2),
      readinessLabel: `企画準備 ${info.rank}`,
    };
  }
  if (preparation < 85 || !practiceDone || !readthroughDone) {
    return {
      wheel: makeWheel(2, 4, 4),
      readinessLabel: `企画準備 ${info.rank}（充実）`,
    };
  }
  return {
    wheel: makeWheel(1, 3, 6),
    readinessLabel: `企画準備 ${info.rank}（万全）`,
  };
}

const LIVE_FORMAT_ART = {
  hongo_ct: "liveFormatTour",
  mountain_visit: "liveFormatTrip",
  oshima_hybrid: "liveFormatScene",
  online_ssh: "liveFormatOnline",
} satisfies Record<SchoolId, V13SceneKey>;

function liveContentDetail(
  type: ContentType,
  flags: V13Flags,
): V13MidtermDetail {
  switch (type) {
    case "PT": {
      const slides = flags.polishTextDone
        ? "プレゼンでは後ろの席までくっきり大きな文字が見えた。"
        : "プレゼンで細かい文字が見づらく、口頭で補った。";
      const timing = flags.polishTimeDone ? "時間配分がピタッと収まった。" : "";
      return {
        text: slides + timing,
        outcome: flags.polishTextDone ? "good" : "neutral",
      };
    }
    case "PD":
      if (flags.pdSpeaker === null) {
        return {
          text: "パネル討論は登壇者の分担が曖昧で、司会が回答をつないだ。",
          outcome: "bad",
        };
      }
      if (flags.pdSpeaker === "rookie") {
        return flags.practiceDone
          ? {
              text: "新入生が等身大の失敗談を語り、質問が途切れなかった。",
              outcome: "good",
            }
          : {
              text: "新入生が質問に詰まったが、司会が助け船を出した。",
              outcome: "neutral",
            };
      }
      return flags.polishTimeDone || flags.practiceStyle === "timing"
        ? {
            text: "上級生のパネル討論は掛け合いが弾み、時間内にまとまった。",
            outcome: "good",
          }
        : {
            text: "上級生のパネル討論は少し押したが、会場は拍手に包まれた。",
            outcome: "neutral",
          };
    case "WS":
      return flags.polishTimeDone || flags.practiceDone
        ? {
            text: "ワークショップでは、終了まで生徒の質問が続いた。",
            outcome: "good",
          }
        : {
            text: "ワークショップは時間が足りず、残りの説明を班員が補った。",
            outcome: "neutral",
          };
    case "CT":
      return flags.practiceDone
        ? {
            text: "見学では生徒の歩幅に合わせ、質問にもゆっくり答えられた。",
            outcome: "good",
          }
        : {
            text: "見学の写真撮影で少し押したが、笑顔で全員を見送れた。",
            outcome: "neutral",
          };
  }
}

function buildLiveScenes(state: V13GameState): V13LiveScene[] {
  const school = getSchoolOption(state.schoolId);
  const f = state.flags;
  const hasContents = f.selectedContents.length > 0;
  const setback =
    hasContents && state.metrics.preparation >= 50 ? "neutral" : "bad";
  const details: V13MidtermDetail[] = [];

  // 1. 高校形式固有のハイライト・ハプニング回収
  if (state.schoolId === "hongo_ct") {
    const tour = f.selectedContents.includes("CT")
      ? "班で作成したキャンパス見学ルートを回った。"
      : "本郷ツアーの定番ルートでキャンパスを見学した。";
    if (f.practiceDone) {
      details.push({
        text:
          tour +
          (f.practiceStyle === "route_check"
            ? "安田講堂前の蝉の大合唱に負けず声を張り、試し歩きで調べた日陰とベンチへスムーズに案内できた。"
            : "安田講堂前の蝉の大合唱に負けず声を張り、見学中の質問にもゆっくり答えられた。"),
        outcome: "good",
      });
    } else {
      details.push({
        text:
          tour +
          "安田講堂前では蝉に声をかき消されて少し慌てた。途中で日陰に移って案内を続けた。",
        outcome: setback,
      });
    }
  } else if (state.schoolId === "mountain_visit") {
    if (f.localBackupDone) {
      details.push({
        text: "山の中の会場でWi-Fiもスマホも不通に！だが事前に用意したローカル保存版へ即切り替え、滞りなく発表を届け切った。",
        outcome: "good",
      });
    } else {
      details.push({
        text: "山の中の会場でWi-Fiもスマホも不通になるハプニング！予備データがなく、口頭と黒板で必死に繋ぐ展開になった。",
        outcome: setback,
      });
    }
  } else if (state.schoolId === "oshima_hybrid") {
    if (f.practiceDone || f.localBackupDone) {
      details.push({
        text: "現地の出張組が画面越しに話を振ると、東京から参加した班長たちのツッコミに教室全体が笑いに包まれた！",
        outcome: "good",
      });
    } else {
      details.push({
        text: "現地と東京の音声の切り替えに手間取り、東京から参加した班長たちも話に入りづらい場面があった。出張組と合図を決め直して進行を続けた。",
        outcome: setback,
      });
    }
  } else {
    const workshop = f.selectedContents.includes("WS");
    const setup = workshop
      ? f.selectedContents.some((type) => type === "PT" || type === "PD")
        ? "発表や討論は教室のプロジェクタで投影し、ワークショップは生徒が各自の端末で参加した。"
        : "ワークショップは生徒が各自の端末で参加した。"
      : "高校の教室ではZoomをプロジェクタで投影した。";
    if (f.practiceDone || f.localBackupDone) {
      details.push({
        text: `開始前に高校側のZoom接続が不安定になったが、予備端末へ切り替えて無事にスタート。${setup}大学での学びや進路をめぐって、画面越しに質問が飛び交った！`,
        outcome: "good",
      });
    } else {
      details.push({
        text:
          setup +
          (workshop
            ? "ワークの途中で端末の充電が切れた生徒もいたが、隣の生徒に画面を見せてもらって進められた。"
            : "途中で教室からの音声が途切れ、再接続する間は先生に集めてもらった質問をチャットで拾ってつないだ。"),
        outcome: setback,
      });
    }
  }

  const contentDetails = f.selectedContents.map((type) =>
    liveContentDetail(type, f),
  );
  details.push(
    !hasContents
      ? {
          text:
            state.schoolId === "hongo_ct"
              ? "定番のキャンパス見学は実施した。班で作成したコンテンツがなく、それ以外の時間は自己紹介とその場で出た質問でつないだ。"
              : "用意したコンテンツがなく、自己紹介とその場で出た質問で時間をつないだ。",
          outcome: "bad",
        }
      : {
          text: contentDetails.map((detail) => detail.text).join(""),
          outcome: contentDetails.some((detail) => detail.outcome === "bad")
            ? "bad"
            : contentDetails.every((detail) => detail.outcome === "good")
              ? "good"
              : "neutral",
        },
  );

  // 3. 読み合わせ・資料整合性・巻きポイントの回収
  if (!hasContents) {
    details.push({
      text: preparedOralRoles(state)
        ? "直前に決めた担当で自己紹介と質疑を進めた。資料が揃わず、説明や時間配分の変更は本番中に声を掛け合って対応した。"
        : "通して確かめられる資料が揃わず、本番でも班員がその場で次の進行を確認することになった。",
      outcome: "bad",
    });
  } else if (f.noContradiction) {
    details.push({
      text: "読み合わせで配布資料と台本を1ページずつ突き合わせたおかげで、当日は案内に迷わず進行できた。",
      outcome: "good",
    });
  } else if (f.readthroughDone) {
    details.push({
      text: "本番直前の読み合わせで進行キューと巻きポイントを共有していたおかげで、8分押しの場面も綺麗に巻き切って着地できた。",
      outcome: "good",
    });
  } else if (f.provisionalPracticeDone) {
    details.push({
      text: "仮資料で練習したあとに読み合わせができず、本番中に配布資料と台本の食い違いを見つけた。班員同士で声を掛け合って案内をそろえた。",
      outcome: setback,
    });
  } else {
    details.push({
      text: "配布資料と台本の食い違いに本番中に気づき、進行役が口頭で案内を補った。",
      outcome: setback,
    });
  }

  // 4. 物語フック（仙台旅IB1 / 分析＋地元情報 / 仲裁＋新入生 / 出遅れフォールバック）
  const usedLocalTalk =
    f.sendaiTripDone || (f.thoroughAnalysis && f.localInsiderInfo);
  if (usedLocalTalk) {
    details.push({
      text: f.sendaiTripDone
        ? "冒頭のアイスブレイクで仙台大回り旅の海鮮話を振ったら、地元グルメの話で大盛り上がりして一瞬で打ち解けた。"
        : "丁寧な事前分析と他班の同期から聞いた地元情報が噛み合い、最初は緊張していた様子の生徒も帰り際に「話せてよかった」と笑った。",
      outcome: "good",
    });
  } else if (f.mediationDone && f.rookieFollowUp) {
    details.push({
      text: "統括とコン担の仲裁や新入生フォローで築いた連携が光り、体調を崩した生徒への対応も素早く穏やかに終えられた。",
      outcome: "good",
    });
  } else if (f.mayAutoFallback || f.juneAutoFallback) {
    details.push({
      text: `5〜6月に出遅れた分、${school.name}の前提と少し噛み合わない瞬間もあったが、最後は全員の熱量でやり切った。`,
      outcome: setback,
    });
  } else {
    details.push({
      text: "最初は緊張していた様子の生徒が、終了後に小さな声で「今日、話せてよかったです」と伝えてくれ、先生からも感謝された。",
      outcome: "good",
    });
  }

  return [
    {
      id: "format",
      kicker: "当日の運営",
      title: "高校と迎えた本番",
      sceneKey: LIVE_FORMAT_ART[state.schoolId],
      ...details[0],
    },
    {
      id: "content",
      kicker: "コンテンツ",
      title: "高校生に届けた内容",
      sceneKey: hasContents ? "liveContentScene" : "liveContentZero",
      ...details[1],
    },
    {
      id: "prep-check",
      kicker: "準備と確認",
      title:
        hasContents && f.readthroughDone
          ? "読み合わせの成果"
          : "資料と進行の確認",
      sceneKey: hasContents ? "livePrepCheckScene" : "livePrepCheckZero",
      ...details[2],
    },
    {
      id: "extra",
      kicker: "班と大学生活",
      title: "当日につながった経験",
      sceneKey: usedLocalTalk ? "liveExtraLocal" : "liveExtraScene",
      ...details[3],
    },
  ];
}

function seededIndex(seed: number, count: number): number {
  const roll = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
  return ((roll ^ (roll >>> 16)) >>> 0) % count;
}

type LiveSnapshot = Pick<V13LiveScene, "text" | "sceneKey"> & {
  outcome: "good" | "neutral";
};

export const LIVE_AUTOGRAPH_SNAPSHOT: LiveSnapshot = {
  text: "素敵な企画を届けられたみたい。高校生が「サインください！」って駆け寄ってきてくれたから、みんなで即席のサインをつくった。スター気分になれて嬉しかった。",
  sceneKey: "liveAutographScene",
  outcome: "good",
};

const LIVE_CALL_INTROS = {
  hongo_ct: {
    title: "コン担から返信がない……！鬼電だ！！",
    body: "本郷三丁目で待ち合わせの時間になった。コン担はまだ来ないし、おはようスレッドにもリアクションがついてない……！急いで鬼電だ！！",
  },
  mountain_visit: {
    title: "コン担がホテルの部屋から出てこない！",
    body: "前泊したホテルのロビーに出張組が集合。コン担だけが部屋から出てこない。出発の時間が迫っている。急いで鬼電だ！！",
  },
  online_ssh: {
    title: "時間になってもコン担がZoomに現れない！",
    body: "Zoomには先生と班員がそろったのに、冒頭の進行を担当するコン担が見当たらない。メッセージにも返事がない。急いで鬼電だ！！",
  },
  oshima_hybrid: {
    title: "東京側のコン担がZoomに現れない！",
    body: "東京からZoomに入ると、出張組はもう現地の教室にそろっていた。オンライン担当のコン担がまだ入室せず、連絡もつかない。急いで鬼電だ！！",
  },
} satisfies Record<SchoolId, { title: string; body: string }>;

export const LIVE_CALL_WHEEL: WheelLayout = [
  "good",
  "normal",
  "good",
  "bad",
  "normal",
  "good",
  "normal",
  "bad",
  "good",
  "normal",
];

const LIVE_CALL_OUTCOMES = {
  hongo_ct: {
    good: {
      title: "2コール目で即応答！「もう駅に着いてます！」",
      body: "「ごめんなさい、おはようスレッドだけ押し忘れてました！」とコン担が本郷三丁目の改札にダッシュで登場！会場設営も余裕で間に合い、班の緊張が一気に笑顔へ変わった。",
    },
    normal: {
      title: "鬼電5回目で自宅で飛び起きた！「今すぐ出ます！」",
      body: "受話器越しにドタバタ音。開会にはギリギリ滑り込みセーフ！汗だくで駆け込んだコン担を、班員みんなで笑いながら迎えた。",
    },
    bad: {
      title: "留守電……！班長が覚悟を決めて冒頭を代打！",
      body: "何度鳴らしても留守番電話。班長が冒頭の進行を引き受け、途中で合流したコン担へ見事にバトンタッチした。",
    },
  },
  mountain_visit: {
    good: {
      title: "ホテルのロビーへダッシュで合流！",
      body: "2コール目でつながった。「荷物をまとめてたところです！」ホテルのロビーにコン担が駆け込んできて、出張組そろって高校へ向かった。",
    },
    normal: {
      title: "部屋のドアをノック＆鬼電で飛び起きた！",
      body: "部屋のドアをノックしながら、何度も電話を鳴らしたところでようやくコン担が飛び起きた。荷物を抱えてロビーに駆け下り、出発に間に合った！",
    },
    bad: {
      title: "出ない……！フロントに確認して班長が代打",
      body: "電話がつながらず、ホテルのフロントに部屋の様子を確認してもらう間に、班長は出張組と高校へ向かった。コン担が合流するまで、班長が冒頭の進行を引き受けた。",
    },
  },
  online_ssh: {
    good: {
      title: "2コール目で即Zoom入室！",
      body: "「入室ボタンを押せてませんでした！」とコン担がすぐZoomに入ってきた。画面共有も確認でき、落ち着いて開始を迎えられた。",
    },
    normal: {
      title: "鬼電で飛び起き、FW Tシャツを羽織ってギリギリ入室！",
      body: "何度も電話してようやくコン担が起きた。寝ぐせを直す間もなくFW Tシャツを羽織り、開会ぎりぎりでZoomに入ってきた。",
    },
    bad: {
      title: "応答なし……！班長が画面共有を引き継いで代打",
      body: "コン担は電話に出ず、Zoomにも現れない。班長が画面共有を引き継ぎ、高校の先生に挨拶して冒頭を回した。",
    },
  },
  oshima_hybrid: {
    good: {
      title: "東京側のコン担が2コール目でZoomに合流！",
      body: "東京側のコン担がすぐZoomに入り直した。島の教室にいる出張組にも合図が届き、予定どおり全員そろって始められた。",
    },
    normal: {
      title: "鬼電で東京側のコン担が飛び起き、ギリギリZoomへ！",
      body: "島の教室では出張組がつないでくれている。鬼電でようやく起きたコン担が東京側からZoomに入り、開会に滑り込んだ。",
    },
    bad: {
      title: "東京側のコン担は応答なし……！班長がZoomで代打",
      body: "コン担はZoomにも電話にも現れない。東京にいる班長が画面共有と冒頭の進行を引き受け、現地の出張組に画面越しにバトンを渡した。",
    },
  },
} satisfies Record<
  SchoolId,
  Record<Tone, Pick<V13LiveCallResult, "title" | "body">>
>;

const LIVE_CALL_RESULT_ART = {
  good: "livePhoneCallGoodDone",
  normal: "livePhoneCallNormalDone",
  bad: "livePhoneCallBadDone",
} satisfies Record<Tone, V13SceneKey>;

function buildLiveDecision(teamName: string): V13LiveDecision {
  return {
    title: "高校生が「サインください！」と駆け寄ってきた！",
    body: "企画の終わりに、高校生がノートとペンを抱えてやってきた。「すごく楽しかったです！記念にサインください！」どんなサインを書こう？",
    sceneKey: LIVE_AUTOGRAPH_SNAPSHOT.sceneKey,
    choices: [
      {
        id: "sign_cursive",
        label: "✨ かっこいい即席の筆記体でキメる",
        outcomeBody: `「${teamName} ★」と即席の筆記体でサラサラッとキメた！「うわ、本物のサインみたい！」と大ウケし、班員たちも次々とオリジナルのサインを書き始めた。`,
        resultSceneKey: "liveAutographCursiveDone",
        tone: "good",
      },
      {
        id: "sign_kaisho",
        label: "✒ 硬派な楷書でていねいに書く",
        outcomeBody: `「${teamName} 班長」と硬派な楷書で一文字ずつていねいに書き、「応援してます！」と添えた。高校生はノートを抱えて「受験までお守りにします！」と笑った。`,
        resultSceneKey: "liveAutographKaishoDone",
        tone: "good",
      },
    ],
  };
}

function buildLiveSnapshot(state: V13GameState): V13LiveScene {
  const { schoolId, seed } = state;
  const candidates: LiveSnapshot[] = [];
  if (schoolId === "hongo_ct") {
    candidates.push({
      text: "キャンパス見学中、学食に寄って班のみんなとご飯を食べた。高校生が赤門ラーメンの辛さに驚いていた。",
      sceneKey: "liveAkamonRamenScene",
      outcome: "good",
    });
  }
  if (schoolId === "oshima_hybrid") {
    candidates.push({
      text: "東京でZoomを閉じると、雑談スレッドに出張組の写真が届いた。島まで行ってファストフードを囲んでるのは意外だけど、楽しそうでよかったね！",
      sceneKey: "liveFastFoodSlackScene",
      outcome: "good",
    });
  }
  if (schoolId === "oshima_hybrid" || schoolId === "online_ssh") {
    candidates.push({
      text: "最後にZoomで参加メンバーの記念写真を撮った。統括のイニシャルをポーズにしたら、本人だけ反転してた。",
      sceneKey: "livePhotoFlipScene",
      outcome: "good",
    });
  }

  if (candidates.length === 0) {
    candidates.push({
      text: "企画を終え、班員と一緒に会場を片付けた。「お疲れさま」と声を掛け合うと、ようやく本番をやり切った実感が湧いた。",
      sceneKey: "liveStageDone",
      outcome: "neutral",
    });
  }

  return {
    id: "snapshot",
    kicker: "企画当日",
    title: "当日のワンシーン",
    ...candidates[seededIndex(seed ^ 0xa17f0187, candidates.length)],
  };
}

function hasFullPreparation(f: V13Flags): boolean {
  // Count the eight preparation weeks outside the two drafting weeks and exam breaks.
  const completedWeeks =
    f.mayPrepCount +
    f.junePrepCount +
    Number(f.polishDone || f.polishTextDone || f.polishTimeDone) +
    Number(f.practiceDone || f.provisionalPracticeDone) +
    Number(f.readthroughDone);
  return (
    f.contentDraftCount >= 2 &&
    f.selectedContents.length >= 2 &&
    completedWeeks >= 7
  );
}

export function resolveLive(state: V13GameState, _face?: Face): V13GameState {
  if (state.phase !== "live_ready") return state;
  const next = cloneState(state);
  const school = getSchoolOption(next.schoolId);
  const scenes = buildLiveScenes(next);
  const badCount = scenes.filter((scene) => scene.outcome === "bad").length;
  const { preparation } = next.metrics;
  const { selectedContents, practiceDone, readthroughDone } = next.flags;
  const tone: Tone =
    badCount >= 3 || selectedContents.length === 0 || preparation < 35
      ? "bad"
      : badCount === 0 &&
          selectedContents.length >= 2 &&
          preparation >= 75 &&
          (practiceDone || readthroughDone)
        ? "good"
        : "normal";

  const title =
    tone === "good"
      ? `${school.name} 企画本番、大成功で閉幕！`
      : tone === "normal"
        ? `${school.name} 企画本番、力を合わせてやり切った！`
        : `${school.name} 企画本番、波乱を乗り越え完走`;

  const summary =
    tone === "good"
      ? "3か月の準備が実を結び、高校生から次々と質問が上がった。最後に先生から温かい感謝の言葉が届いた。"
      : tone === "normal"
        ? "用意した内容を、班員で声を掛け合いながら最後まで届けた。終了後には高校生から「話せてよかった」と声をかけてもらえた。"
        : "当日は予定どおりに運ばない場面が続いた。班員で手分けして進行を立て直し、最後まで企画を届けた。";

  const inPerson =
    next.schoolId === "hongo_ct" || next.schoolId === "mountain_visit";
  const canSign =
    inPerson &&
    (hasFullPreparation(next.flags) || (tone !== "bad" && badCount === 0));
  const decision = canSign ? buildLiveDecision(next.teamName) : undefined;
  scenes.push(buildLiveSnapshot(next));

  const result: V13LiveResult = {
    title,
    tone,
    summary,
    scenes,
    decision,
    phoneCall: {
      ...LIVE_CALL_INTROS[next.schoolId],
      sceneKey: "livePhoneCallScene",
    },
    details: scenes.map(({ text, outcome }) => ({ text, outcome })),
    sceneKey: "liveStageDone",
  };

  next.liveResult = result;
  next.logs.push({
    id: `w13-live`,
    week: 13,
    calendarLabel: calendarLabelFor(13),
    categoryLabel: "企画本番",
    title,
    body: summary,
    sceneKey: "liveStageDone",
    tone,
  });
  next.phase = "live_result";
  return next;
}

export function resolveLiveCall(state: V13GameState, face: Face): V13GameState {
  const { liveResult } = state;
  if (
    state.phase !== "live_result" ||
    !liveResult?.phoneCall ||
    liveResult.phoneCall.result
  ) {
    return state;
  }
  const tone = LIVE_CALL_WHEEL[face - 1];
  if (!tone) return state;
  const result = {
    ...LIVE_CALL_OUTCOMES[state.schoolId][tone],
    face,
    tone,
    sceneKey:
      tone === "good" && state.schoolId !== "hongo_ct"
        ? ("liveStageReady" as const)
        : LIVE_CALL_RESULT_ART[tone],
  };
  const next = cloneState(state);
  next.liveResult = {
    ...liveResult,
    phoneCall: { ...liveResult.phoneCall, result },
  };
  next.logs.push({
    id: "w13-live-call",
    week: 13,
    calendarLabel: calendarLabelFor(13),
    categoryLabel: "企画本番",
    title: result.title,
    body: result.body,
    sceneKey: result.sceneKey,
    tone,
  });
  return next;
}

export function resolveLiveDecision(
  state: V13GameState,
  choiceId: string,
): V13GameState {
  const liveResult = state.liveResult;
  if (state.phase !== "live_result" || !liveResult) return state;
  const decision = liveResult.decision;
  if (!decision || decision.resolvedChoiceId) {
    return state;
  }
  const choice = decision.choices.find(({ id }) => id === choiceId);
  if (!choice) return state;

  const next = cloneState(state);
  next.liveResult = {
    ...liveResult,
    decision: {
      ...decision,
      resolvedChoiceId: choice.id,
      resolvedBody: choice.outcomeBody,
      resolvedTone: choice.tone,
      resolvedSceneKey: choice.resultSceneKey,
    },
  };
  next.logs.push({
    id: "w13-live-decision",
    week: 13,
    calendarLabel: calendarLabelFor(13),
    categoryLabel: "企画本番",
    title: decision.title,
    body: `${choice.label} → ${choice.outcomeBody}`,
    sceneKey: choice.resultSceneKey ?? decision.sceneKey,
    tone: choice.tone,
  });
  return next;
}

const AFTERPARTY_BY_SCHOOL = {
  hongo_ct: {
    summary:
      "本郷周辺の和食居酒屋「ゆかり」で打ち上げ！同じFairWind Tシャツを着た班員がずらっと並び、定食を囲んで乾杯した。",
    sceneKey: "afterpartyYukariDone",
  },
  mountain_visit: {
    summary:
      "出張組のみんなで現地の夜ごはんを食べながら打ち上げ！今日の企画で印象に残った生徒の声を、食卓を囲んで語り合った。",
    sceneKey: "afterpartyDone",
  },
  online_ssh: {
    summary:
      "各自でオンライン参加を終えたあと、本郷周辺の和食居酒屋「ゆかり」へ集合して打ち上げ！画面越しに進めた本番を、ようやく同じ食卓で振り返った。",
    sceneKey: "afterpartyYukariDone",
  },
  oshima_hybrid: {
    summary:
      "本番のあと、班長たち東京組は本郷の和食居酒屋「ゆかり」に集まって乾杯。後日、帰ってきた出張組とも合流し、島の教室での出来事を聞きながらみんなで打ち上げた。",
    sceneKey: "afterpartyYukariDone",
  },
} satisfies Record<SchoolId, { summary: string; sceneKey: V13SceneKey }>;

export function advanceAfterLive(state: V13GameState): V13GameState {
  if (state.phase !== "live_result") return state;
  const next = cloneState(state);
  const { bond } = next.metrics;
  const f = next.flags;
  const tone: Tone = bond >= 60 ? "good" : bond >= 32 ? "normal" : "bad";
  const details: V13MidtermDetail[] = [];

  if (f.mediationDone || f.rookieFollowUp) {
    details.push({
      text:
        f.mediationDone && f.rookieFollowUp
          ? "打ち上げで統括とコン担、復帰してくれた新入生から「班長が間に入ってくれて本当に助かった」と感謝された！"
          : f.mediationDone
            ? "打ち上げで統括とコン担が肩を並べて笑い、「あのとき仲裁してくれてありがとう」と声をかけてくれた。"
            : "フォローして戻ってきてくれた新入生が「次の企画もまた一緒にやりたいです！」と目を輝かせていた。",
      outcome: "good",
    });
  } else if (f.juneAutoFallback) {
    details.push({
      text: "6月にすれ違った時期もあったけれど、打ち上げで本音を笑い合えたことで班のわだかまりがすっと溶けた。",
      outcome: "neutral",
    });
  } else {
    details.push({
      text: "本番の失敗談も笑い話に変えながら、「次の企画はこうしよう！」と前向きな振り返りで盛り上がった。",
      outcome: tone === "bad" ? "neutral" : "good",
    });
  }

  if (tone === "bad") {
    details.push({
      text: "班会へ割く時間が少なかった分、もう少しみんなで遊びに行く機会を作ればよかったと少し名残惜しく感じた。",
      outcome: "bad",
    });
  } else {
    details.push({
      text: "大変な3か月を一緒に走り抜けた仲間と乾杯し、「この班で班長をやれて本当によかった」と心から思えた。",
      outcome: "good",
    });
  }

  const title = "企画当日のメンバーで打ち上げ";
  const { summary, sceneKey } = AFTERPARTY_BY_SCHOOL[next.schoolId];

  next.afterpartyResult = {
    title,
    tone,
    summary,
    details,
    sceneKey,
  };
  next.logs.push({
    id: "w13-afterparty",
    week: 13,
    calendarLabel: calendarLabelFor(13),
    categoryLabel: "打ち上げ",
    title,
    body: summary,
    sceneKey,
    tone,
  });
  next.phase = "afterparty_result";
  return next;
}

export function advanceAfterAfterparty(state: V13GameState): V13GameState {
  if (state.phase !== "afterparty_result") return state;
  const next = cloneState(state);
  const title = "FairWind全体で夏合宿";
  const summary =
    "夏休みに入り、FairWindのみんなで貸切バスに乗って千葉・山梨方面へ！観光施設を巡り、宿泊施設を半分貸し切って宴会とBBQで大盛り上がり。翌日も観光を楽しんでバスで帰京した。";
  const tone: Tone =
    next.flags.jointMeetingDone || next.metrics.bond >= 60 ? "good" : "normal";
  const sceneKey = "summerCampAllDone";
  const details: V13MidtermDetail[] = [
    next.flags.jointMeetingDone
      ? {
          text: "合同班会で知り合った他班のメンバーと再会し、互いの本番の思い出を笑いながら語り明かした。",
          outcome: "good",
        }
      : {
          text: "BBQで同じテーブルになった他班のメンバーと、次に会ったら話してみたい授業や企画の話題が増えた。",
          outcome: "neutral",
        },
  ];
  next.campResult = { title, tone, summary, details, sceneKey };
  next.logs.push({
    id: "w13-camp",
    week: 13,
    calendarLabel: calendarLabelFor(13),
    categoryLabel: "夏合宿",
    title,
    body: summary,
    sceneKey,
    tone,
  });
  next.phase = "camp_result";
  return next;
}

const CAMP_NIGHT_WALK =
  "宴会とBBQのあと、涼しい夜風に当たりながら統括と二人で散歩した。宿へ戻る途中、少し立ち止まった。";

export function advanceAfterCamp(state: V13GameState): V13GameState {
  if (state.phase !== "camp_result") return state;
  if (!isRomanceEligible(state)) return buildFinalSummary(state);

  const next = cloneState(state);
  next.romanceChoice = {
    title: "夏合宿の夜の散歩",
    body:
      CAMP_NIGHT_WALK +
      "企画が終わるまで胸にしまっていたこの気持ちを、今伝えようか。",
    sceneKey: "romanceChoiceStory",
    choices: [
      { id: "confess", label: "想いを伝える" },
      { id: "keep", label: "今は伝えず、また会う約束をする" },
    ],
  };
  next.phase = "romance_choice";
  return next;
}

export function resolveRomanceChoice(
  state: V13GameState,
  choice: V13RomanceChoiceId,
): V13GameState {
  if (state.phase !== "romance_choice") return state;
  if (!state.romanceChoice?.choices.some(({ id }) => id === choice)) {
    return state;
  }

  const next = cloneState(state);
  const confessed = choice === "confess";
  const mutual =
    confessed &&
    next.metrics.bond >= 55 &&
    (next.flags.romanceDeepened || next.flags.romanceSealed);
  const title = confessed
    ? "夏合宿の夜の散歩で伝えた気持ち"
    : "夏合宿の夜の散歩で交わした約束";
  const body =
    CAMP_NIGHT_WALK +
    (mutual
      ? "企画が終わるまで胸にしまっていた想いを伝えると、「私もずっと話したかった」と照れながら返してくれた。"
      : confessed
        ? "まっすぐ想いを伝えると、統括は照れながら「まずはまたゆっくりご飯行こう」と笑ってくれた。"
        : "春から一緒に走ってきたことを話し、「夏休み中にまたゆっくりご飯に行こう」と約束して、それぞれの部屋に戻った。");
  const tone: Tone = mutual ? "good" : "normal";
  const sceneKey = "romanceEnding";
  delete next.romanceChoice;
  next.romanceEpilogue = { title, body, tone, sceneKey };
  next.logs.push({
    id: "w13-romance",
    week: 13,
    calendarLabel: calendarLabelFor(13),
    categoryLabel: "恋愛の後日譚",
    title,
    body,
    sceneKey,
    tone,
  });
  next.phase = "romance_result";
  return next;
}

export function advanceAfterRomance(state: V13GameState): V13GameState {
  if (state.phase !== "romance_result") return state;
  return buildFinalSummary(state);
}

type CausalPair = [weekLabel: string, cause: string, effect: string];

const LIVE_FORMAT_EFFECTS = {
  hongo_ct: [
    "生徒を日陰や休憩場所へ迷わず案内できた",
    "蝉に声をかき消され、日陰へ移って案内を続けた",
  ],
  mountain_visit: [
    "会場で通信が切れても保存版で発表を続けられた",
    "会場で通信が切れ、口頭と黒板で発表をつないだ",
  ],
  oshima_hybrid: [
    "現地と東京の掛け合いが教室の笑いにつながった",
    "音声の切り替えに手間取り、遠隔の班員が話に入りづらかった",
  ],
  online_ssh: [
    "接続不調にも予備端末へ切り替えて進行できた",
    "ワーク中に端末の充電が切れ、生徒同士で画面を見せ合った",
  ],
} satisfies Record<SchoolId, [string, string]>;

function formatPair(
  state: V13GameState,
  outcome: V13LiveScene["outcome"],
): CausalPair {
  const { flags: f, schoolId } = state;
  const [success, setback] = LIVE_FORMAT_EFFECTS[schoolId];
  if (outcome === "good") {
    if (
      f.localBackupDone &&
      (schoolId === "mountain_visit" || !f.practiceDone)
    ) {
      return [
        f.practiceStyle === "local_dl" ? "W10・7月" : "W12・7月",
        "通信が切れても使えるよう発表資料を端末に保存した",
        success,
      ];
    }
    const practiceCause =
      f.practiceStyle === "route_check"
        ? "見学ルートを歩いて日陰と休憩場所を調べた"
        : f.practiceStyle === "hybrid_check"
          ? "現地と東京をつないで掛け合いを練習した"
          : f.practiceStyle === "student_check"
            ? "オンラインの画面共有やミュート対策を確認した"
            : "本番の進行を想定して練習会を行った";
    const practiceEffect =
      schoolId === "hongo_ct" && f.practiceStyle !== "route_check"
        ? "見学中の質問にもゆっくり答えられた"
        : success;
    return ["W10・7月", practiceCause, practiceEffect];
  }
  if (schoolId === "hongo_ct") {
    return ["W10・7月", "見学当日を想定した練習会ができなかった", setback];
  }
  const missed =
    schoolId === "mountain_visit"
      ? "通信が切れたときに使える予備資料を用意できなかった"
      : "本番想定の練習も予備資料の用意もできなかった";
  const effect =
    schoolId === "online_ssh" && !f.selectedContents.includes("WS")
      ? "教室の音声が途切れ、チャットの質問でつないだ"
      : setback;
  return ["W10〜12・7月", missed, effect];
}

function contentPair(
  f: V13Flags,
  outcome: V13LiveScene["outcome"],
): CausalPair {
  if (f.selectedContents.length === 0) {
    return [
      "W7〜10",
      "高校生に届けるコンテンツを班で作成できなかった",
      "自己紹介とその場で出た質問で時間をつないだ",
    ];
  }
  // Use the same content verdicts as the live scene to choose a specific example.
  const type =
    f.selectedContents.find(
      (content) => liveContentDetail(content, f).outcome === outcome,
    ) ?? f.selectedContents[0];
  switch (type) {
    case "PT":
      return f.polishTextDone
        ? [
            "W9・7月",
            "発表スライドの文字を大きくして見やすくした",
            "後ろの席の生徒まで文字をはっきり読めた",
          ]
        : [
            "W9〜10・7月",
            "発表資料の文字の大きさを調整しなかった",
            "細かな文字が見えづらく、話し手が口頭で補った",
          ];
    case "WS":
      if (f.polishTimeDone) {
        return [
          "W9・7月",
          "ワークを絞って本番の時間枠に収めた",
          "ワークショップの終了まで生徒の質問が続いた",
        ];
      }
      return f.practiceDone
        ? [
            "W10・7月",
            "ワークを用意し、本番を想定して練習会を行った",
            "ワークショップの終了まで生徒の質問が続いた",
          ]
        : [
            "W9〜10・7月",
            "ワークの時間調整も本番想定の練習もできなかった",
            "ワークの時間が足りず、残りの説明を班員が補った",
          ];
    case "CT":
      return f.practiceDone
        ? [
            "W10・7月",
            "キャンパス見学を用意し、本番を想定して練習した",
            "生徒の歩幅に合わせて歩き、質問にも答えられた",
          ]
        : [
            "W10・7月",
            "キャンパス見学の本番想定の練習ができなかった",
            "写真撮影で少し時間が押したが、全員を見送れた",
          ];
    case "PD":
      if (f.pdSpeaker === null) {
        return [
          "W7〜9",
          "パネル討論の登壇者を決めきれなかった",
          "回答の分担が曖昧で、司会がその場をつないだ",
        ];
      }
      if (f.pdSpeaker === "rookie") {
        return f.practiceDone
          ? [
              "W8〜10",
              "新入生を登壇者に選び、本番を想定して練習した",
              "等身大の失敗談が届き、生徒の質問が続いた",
            ]
          : [
              "W8〜10",
              "新入生を登壇者に選び、本番想定の練習はできなかった",
              "新入生が質問に詰まり、司会が助け船を出した",
            ];
      }
      if (f.polishTimeDone || f.practiceStyle === "timing") {
        return [
          f.polishTimeDone ? "W9・7月" : "W10・7月",
          "上級生が登壇する討論の時間配分を調整した",
          "上級生の掛け合いが弾み、討論が時間内に収まった",
        ];
      }
      return [
        "W8〜10",
        "上級生を登壇者に選び、時間配分は調整しなかった",
        "討論は少し時間を超えたが、会場から拍手が起きた",
      ];
  }
}

function prepCheckPair(state: V13GameState): CausalPair {
  const f = state.flags;
  if (f.selectedContents.length === 0) {
    if (preparedOralRoles(state)) {
      return [
        "W12・7月",
        "資料が揃わず、自己紹介と質疑の担当を口頭で確認した",
        "担当どおりに進めつつ、予定の変更にはその場で対応した",
      ];
    }
    return [
      "W12・7月",
      "通しで確かめられるところまで資料が揃わなかった",
      "本番中にその場で次の進行を確かめることになった",
    ];
  }
  if (f.noContradiction) {
    return [
      "W12・7月",
      "配布資料と台本を1ページずつ照合した",
      "資料に沿って迷わず生徒を案内できた",
    ];
  }
  if (f.readthroughDone) {
    return [
      "W12・7月",
      "読み合わせで進行の合図と短縮できる箇所を確認した",
      "8分の遅れを取り戻して企画を終えられた",
    ];
  }
  if (f.provisionalPracticeDone) {
    return [
      "W10〜12・7月",
      "仮資料で練習し、その後は読み合わせができなかった",
      "本番中に配布資料と台本の食い違いを調整した",
    ];
  }
  return [
    "W12・7月",
    "直前の読み合わせで資料と台本を確認できなかった",
    "本番中に配布資料と台本の食い違いを調整した",
  ];
}

function extraPair(f: V13Flags): CausalPair | null {
  // Match the priority of the live extra scene when several experiences are available.
  if (f.sendaiTripDone) {
    return [
      "W12・7月",
      "試験明けに仙台まで足を延ばし、旅の話題を得た",
      "地元グルメの話で盛り上がり、生徒と打ち解けた",
    ];
  }
  if (f.thoroughAnalysis && f.localInsiderInfo) {
    return [
      "W1〜3・5月",
      "対象校を丁寧に調べ、他班の同期から地元の話を聞いた",
      "緊張していた生徒が帰り際に笑顔で声をかけてくれた",
    ];
  }
  if (f.mediationDone && f.rookieFollowUp) {
    return [
      "W8〜9",
      "統括とコン担の間に入り、新入生にも個別に連絡した",
      "体調を崩した生徒に班で連携して対応できた",
    ];
  }
  if (f.mayAutoFallback || f.juneAutoFallback) {
    return [
      f.mayAutoFallback ? "W1〜3・5月" : "W5〜6・6月",
      f.mayAutoFallback
        ? "対象校分析・Zoom・事前アンケートを統括の代行までに進められなかった"
        : "企画の軸が決まらず統括の仮案で進めた",
      "高校側の前提と進行が少し噛み合わない場面があった",
    ];
  }
  return null;
}

export function buildCausalLinks(state: V13GameState): V13CausalLink[] {
  const { flags, liveResult, romanceEpilogue } = state;
  if (!liveResult) return [];

  const links = liveResult.scenes.flatMap(
    ({ id, outcome }): V13CausalLink[] => {
      let pair: CausalPair | null;
      switch (id) {
        case "format":
          pair = formatPair(state, outcome);
          break;
        case "content":
          pair = contentPair(flags, outcome);
          break;
        case "prep-check":
          pair = prepCheckPair(state);
          break;
        case "extra":
          pair = extraPair(flags);
          break;
        default:
          return [];
      }
      if (!pair) return [];
      const [weekLabel, cause, effect] = pair;
      return [
        {
          id,
          weekLabel,
          cause,
          effect,
          tone: outcome === "neutral" ? "normal" : outcome,
        },
      ];
    },
  );

  if (flags.romanceRoute && romanceEpilogue) {
    links.push({
      id: "romance",
      weekLabel: "W6・6月",
      cause: "班会の帰りに統括を二人での食事に誘った",
      effect:
        romanceEpilogue.tone === "good"
          ? "夏合宿の夜の散歩で統括とお互いの気持ちを伝え合った"
          : "夏合宿の夜の散歩でまた二人で会う約束ができた",
      tone: romanceEpilogue.tone,
    });
  } else if (
    state.afterpartyResult &&
    flags.mediationDone !== flags.rookieFollowUp
  ) {
    links.push(
      flags.mediationDone
        ? {
            id: "afterparty",
            weekLabel: "W8・6月",
            cause: "統括とコン担の間に入り、資料の狙いをすり合わせた",
            effect: "打ち上げで間に入ってくれたことに感謝された",
            tone: "good",
          }
        : {
            id: "afterparty",
            weekLabel: "W9・7月",
            cause: "班会に来ていなかった新入生に個別で連絡した",
            effect: "打ち上げで新入生が次も一緒にやりたいと話した",
            tone: "good",
          },
    );
  }
  return links;
}

function buildAftermath(state: V13GameState): {
  body: string;
  sceneKey: V13SceneKey;
} {
  if (hasFullPreparation(state.flags)) {
    return {
      body: "後日、企画の評判を聞いた高校の地元新聞社から取材の連絡が来た！先生が事後アンケートに届いた生徒の声を伝えてくれたらしい。班のみんなに知らせると「準備で工夫したことも話そう」と返信が相次いだ。",
      sceneKey: "epilogueSurvey",
    };
  }
  if (state.schoolId === "mountain_visit") {
    return seededIndex(state.seed, 2) === 0
      ? {
          body: "出張帰りの新幹線で、回収した事後アンケートを班員と読み返した。「明日からやってみます」という声を読み上げると、隣の班員も笑顔になった。ほかの回答も車窓を眺めながら順番に読み合い、会場で見た生徒の顔を思い返した。",
          sceneKey: "epilogueShinkansen",
        }
      : {
          body: "夜行バスが渋滞して12時間もバスの中にいた。めっちゃ疲れたけど無事に帰ってこられてよかった。",
          sceneKey: "epilogueNightBus",
        };
  }
  if (state.flags.wikiRead) {
    return {
      body: "企画の振り返りをWikiに書いた。前に先輩たちの体験記を読み込んでいたので、見出しや書式で迷わず、するすると手が進む。来年の班長が準備中に読み返せるよう、当日助かった工夫や引き継いでおきたいことをまとめた。",
      sceneKey: "epilogueWiki",
    };
  }
  return seededIndex(state.seed, 2) === 0
    ? {
        body: "高校の先生にお願いしていた事後アンケートが届いた。「大学で勉強するってどんな感じか、やっと想像できました」。準備中に何度も考え直した説明が伝わっていたと知り、うれしくて班のスレッドにその一文を送った。",
        sceneKey: "epilogueSurvey",
      }
    : {
        body: "統括がまとめた実施報告書を、班長として確認した。当日の進行や生徒の反応を読み返し、次の班にも役立ちそうな工夫を追記してほしいと頼んだ。統括が直した最終版は高校へ届けられた。",
        sceneKey: "epilogueReport",
      };
}

function buildFinalSummary(state: V13GameState): V13GameState {
  const next = cloneState(state);
  const f = next.flags;

  const prepRank = rankFromPoints(next.metrics.preparation).rank;
  const studyRank = rankFromPoints(next.metrics.study).rank;
  const bondRank = rankFromPoints(next.metrics.bond).rank;
  const liveTone = next.liveResult?.tone ?? "normal";
  const totalScore =
    next.metrics.preparation + next.metrics.study + next.metrics.bond;

  let overallTitle = "等身大で駆け抜けた班長";
  let overallNote = "企画・学業・仲間のバランスを取りながら13週間を完走！";
  if (
    liveTone === "good" &&
    totalScore >= 195 &&
    Math.min(next.metrics.preparation, next.metrics.study, next.metrics.bond) >=
      55 &&
    next.liveResult?.scenes.every((scene) => scene.outcome !== "bad")
  ) {
    overallTitle = "語り継がれる名班長";
    overallNote = "準備・学業・結束のすべてを高水準でまとめ上げた堂々の完走！";
  } else if (liveTone === "good" && next.metrics.preparation >= 75) {
    overallTitle = "現場を導いた頼れる班長";
    overallNote = "徹底した準備とチームワークで高校生の心を動かした！";
  } else if (next.metrics.bond >= 65) {
    overallTitle = "仲間を支えた温かい班長";
    overallNote = "班員の声に寄り添い、誰もが居心地のよい班を築き上げた！";
  } else if (next.metrics.study >= 65 && f.selectedContents.length === 0) {
    overallTitle = "勉強一筋！でも、それでよかったの……？";
    overallNote =
      "進振り対策と学業はバッチリ守り切ったけれど、企画のコンテンツは未制作のまま本番を迎えてしまった……！";
  } else if (next.metrics.study >= 65) {
    overallTitle = "文武両道を貫いた堅実な班長";
    overallNote = "進振りも企画も投げ出さず、限られた時間を賢く配分した！";
  } else if (liveTone === "bad" || f.caughtCold) {
    overallTitle = "修羅場を越えた粘りの班長";
    overallNote = "数々のピンチと体調の波を乗り越え、最後まで走り抜いた！";
  }

  const { body: aftermathBody, sceneKey: aftermathSceneKey } =
    buildAftermath(next);

  const highlights: V13MidtermDetail[] = [];

  if (f.practiceDone && f.readthroughDone) {
    highlights.push({
      text: "第10週の練習会と第12週の読み合わせをやり切ったことが、本番のトラブル回避と時間管理の決め手になった。",
      outcome: "good",
    });
  } else if (!f.readthroughDone) {
    highlights.push({
      text:
        f.selectedContents.length > 0
          ? "第12週に読み合わせができず、本番で配布資料と台本の食い違いをその場で調整した。"
          : "読み合わせに使える資料が揃わず、本番中に班員同士で担当と進行を確認した。",
      outcome:
        next.liveResult?.scenes.find(({ id }) => id === "prep-check")
          ?.outcome ?? "neutral",
    });
  }

  if (f.localBackupDone && next.schoolId === "mountain_visit") {
    highlights.push({
      text: "山の中の通信不通に備えたローカル保存が、本番のピンチを見事に救った。",
      outcome: "good",
    });
  } else if (f.sendaiTripDone) {
    highlights.push({
      text: "試験明けの仙台大回り旅の思い出が、本番アイスブレイクの地元グルメ話題で一気に効いた！",
      outcome: "good",
    });
  } else if (f.thoroughAnalysis && f.localInsiderInfo) {
    highlights.push({
      text: "5月の事前分析と他班の同期から聞いた地元情報が噛み合い、高校生の等身大の悩みに届く企画になった。",
      outcome: "good",
    });
  }

  if (f.mediationDone || f.rookieFollowUp) {
    highlights.push({
      text: "統括とコン担の仲裁や新入生フォローが班の結束を固め、本番の連携と打ち上げの笑顔に繋がった。",
      outcome: "good",
    });
  }

  if (f.brokeExamBreak || f.brokeFinalExamBreak) {
    highlights.push({
      text: "試験休み中の企画強行が学業と体調に響き、テスト判定で冷や汗をかく展開になった。",
      outcome: "bad",
    });
  } else if (next.finalsResult?.tone === "good") {
    highlights.push({
      text: "2回の試験休みをしっかり守り抜き、期末テストと進振りでも納得の点数を確保できた。",
      outcome: "good",
    });
  }

  if (next.romanceEpilogue) {
    highlights.push({
      text: "6月の帰り道から芽生えた統括との距離が、企画をやり切ったあとの夏合宿まで温かく繋がった。",
      outcome: "good",
    });
  }

  if (f.caughtCold) {
    highlights.push({
      text: "体調を削りすぎて風邪で1週間休養した経験から、休む勇気の大切さを身をもって学んだ。",
      outcome: "neutral",
    });
  }

  if (highlights.length === 0) {
    highlights.push({
      text: `企画準備${prepRank}・勉強${studyRank}・班員の仲${bondRank}の配分で、自分らしい13週間を走り抜けた。`,
      outcome: "neutral",
    });
  }

  const finalSummary: V13FinalSummary = {
    overallTitle,
    overallNote,
    aftermathBody,
    shinkansenNote: null,
    highlights: highlights.slice(0, 4),
    causalLinks: buildCausalLinks(next),
  };

  next.finalSummary = finalSummary;
  next.aftermathSceneKey = aftermathSceneKey;
  next.phase = "final_summary";
  return next;
}

export function getActionCategoryLabel(id: ActionCardId): string {
  return ACTION_CATEGORY_LABELS[id];
}
