import type {
  ActionCardId,
  SchoolId,
  SchoolOption,
  V13ActionCard,
  V13Flags,
  V13Metrics,
  V13SceneKey,
  V13Variant,
  V13VariantMeta,
  V13WeeklyPlanVariants,
} from "./v13Types";

export const V13_VARIANTS: readonly V13VariantMeta[] = [
  {
    id: "novel",
    shortLabel: "方式1：ノベル型",
    label: "ノベル型",
    summary:
      "ルーレットなし。毎週2つの予定を選び、選択と積み上げで結果が決まります。",
  },
  {
    id: "energy",
    shortLabel: "方式2：行動回数ルーレット",
    label: "今週の行動回数ルーレット型",
    summary:
      "週のはじめにルーレットで今週の行動回数（1〜3回）を決めます。体調が良いほど3回行動が出やすくなります。",
  },
  {
    id: "climax",
    shortLabel: "方式3：大一番ルーレット",
    label: "大一番のみルーレット型",
    summary:
      "普段は毎週2つの予定を選び、中間・期末試験だけルーレットを回します。企画本番はこれまでの準備と選択で決まります。",
  },
] as const;

export const SCHOOL_OPTIONS: readonly SchoolOption[] = [
  {
    id: "hongo_ct",
    name: "あおば高校",
    projectName: "あおば本郷ツアー",
    formatLabel: "ツアー",
    areaLabel: "関東圏の公立進学校",
    studentAtmosphere: "夏休みに東京大学の本郷キャンパスへ見学に来る予定",
    recruitingNote:
      "本郷キャンパスのツアーと教室での企画を組み合わせた半日プログラムの依頼です。",
  },
  {
    id: "oshima_hybrid",
    name: "潮風高校",
    projectName: "潮風ハイブリッド",
    formatLabel: "ハイブリッド",
    areaLabel: "鹿児島の離島にある公立高校",
    studentAtmosphere: "一部のメンバーが現地へ赴き、東京からオンラインでも繋ぐ",
    recruitingNote:
      "現地訪問とオンライン参加を合わせたハイブリッド企画の依頼です。",
  },
  {
    id: "mountain_visit",
    name: "やまびこ高校",
    projectName: "やまびこ出張",
    formatLabel: "出張",
    areaLabel: "地方の山あいにあるコース制高校",
    studentAtmosphere: "医学部や地元国公立への進学実績が多い",
    recruitingNote:
      "夏休みに泊まりがけで高校へ出張し、進路や学びについて話す企画の依頼です。",
  },
  {
    id: "online_ssh",
    name: "みらい探究高校",
    projectName: "みらい探究オンライン",
    formatLabel: "オンライン",
    areaLabel: "SSH指定の探究重視校",
    studentAtmosphere: "探究活動や総合型選抜での進学が多い",
    recruitingNote:
      "Zoomを使ったオンライン形式で、生徒と対話しながら進める企画の依頼です。",
  },
] as const;

export const WEEK_CALENDAR_LABELS: readonly string[] = [
  "5月 第1週",
  "5月 第2週",
  "5月 第3週",
  "5月 第4週",
  "6月 第1週",
  "6月 第2週",
  "6月 第3週",
  "6月 第4週",
  "7月 第1週",
  "7月 第2週",
  "7月 第3週",
  "7月 第4週",
  "8月 第1週",
] as const;

export function getVariantMeta(id: V13Variant): V13VariantMeta {
  return V13_VARIANTS.find((v) => v.id === id) ?? V13_VARIANTS[0];
}

export function getSchoolOption(id: SchoolId): SchoolOption {
  return SCHOOL_OPTIONS.find((s) => s.id === id) ?? SCHOOL_OPTIONS[0];
}

export function isRomanceEligible(state: {
  flags?: Partial<V13Flags>;
  metrics?: Pick<V13Metrics, "preparation">;
}): boolean {
  const { flags, metrics } = state;
  return Boolean(
    flags?.romanceRoute &&
    flags.selectedContents?.length &&
    !(flags.mayAutoFallback && flags.juneAutoFallback) &&
    (metrics === undefined || metrics.preparation >= 30),
  );
}

export const W12_ORAL_PREPARATION_CARD = {
  id: "preparation",
  categoryLabel: "企画作成",
  planTitle: "資料のないまま本番の進行と役割を確認",
  planSummary:
    "読み合わせ用の資料がないため、当日の進行順と、誰が何を口頭で伝えるかを整理する。",
  sceneKey: "readthroughOralStory",
} satisfies V13ActionCard;

export function getWeeklyActionCards(
  week: number,
  schoolId: SchoolId,
  flags?: Partial<V13Flags>,
  preparation?: number,
  weeklyPlanVariants?: V13WeeklyPlanVariants,
): V13ActionCard[] {
  const romance = isRomanceEligible({
    flags,
    metrics: preparation === undefined ? undefined : { preparation },
  });
  return getBaseWeeklyActionCards(week, schoolId, flags, romance).map(
    (card) => {
      const variant = getWeeklyPlanVariant(
        week,
        card.id,
        weeklyPlanVariants,
        romance,
      );
      return variant
        ? {
            ...card,
            planTitle: variant.title,
            planSummary: variant.planSummary,
            sceneKey: variant.sceneKey,
          }
        : card;
    },
  );
}

function getBaseWeeklyActionCards(
  week: number,
  schoolId: SchoolId,
  flags: Partial<V13Flags> | undefined,
  romance: boolean,
): V13ActionCard[] {
  const school = getSchoolOption(schoolId);

  if (week === 1) {
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: `${school.name}のHPと過去資料を調べる`,
        planSummary:
          "高校の進学実績や年間行事予定、ドライブの過去ログを班で手分けして確認する。",
        sceneKey: "analysisStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "上級生だけの居酒屋班会",
        planSummary:
          "新入生が入る前に上級生で集まり、研究室の先輩の話も聞きながら半年間の班を語り合う。",
        sceneKey: "izakayaStory",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "プログラミングの授業課題",
        planSummary:
          "授業で出たプログラミング課題に腰を据えて取り組み、基礎を固める。",
        sceneKey: "lecture",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "空きコマに部室で同期と人生ゲーム",
        planSummary:
          "同じく空きコマだった同期と部室でのんびり人生ゲームを遊んでリフレッシュする。",
        sceneKey: "boardGameStory",
      },
    ];
  }

  if (week === 2) {
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: `${school.name}の先生とZoom打ち合わせ`,
        planSummary:
          schoolId === "online_ssh"
            ? "担当の先生と画面を繋ぎ、生徒の進路や通信環境・時間枠の制約を聞く。"
            : "担当の先生と画面を繋ぎ、生徒の普段の様子や企画時間・会場の条件を聞く。",
        sceneKey: "zoomStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "韓国料理屋でサムギョプサル会",
        planSummary:
          "mtgのあとに集まったメンバーで韓国焼肉へ行き、美味しいお肉を囲んで仲を深める。",
        sceneKey: "yakiniku",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "二外の授業でペアワーク準備",
        planSummary:
          "中国語の中級授業に向けて、参考書を読み込んでペアワークを準備する。",
        sceneKey: "chinesePairStory",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "家庭教師のバイトを始めてみた",
        planSummary: "小学3年生に勉強を教える家庭教師のバイトを始める。",
        sceneKey: "tutoringStory",
      },
    ];
  }

  if (week === 3) {
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: "事前アンケートの質問を作って送る",
        planSummary:
          "企画の方向性を探るため、高校生の普段の関心や進路の悩みを聞くフォームを作って先生に送る。",
        sceneKey: "surveyStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "他班の同期と部室で雑談",
        planSummary:
          "別の企画を進めている他班のメンバーと仲良くなって話してみる。",
        sceneKey: "clubLocalInfoDone",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "スポ身のサッカーと午後の授業",
        planSummary:
          "選択の体育と午後の授業に出席し、レポートの土台も整えておく。",
        sceneKey: "sports",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "自転車で少し遠くの公園へ",
        planSummary: "自転車で少し足を延ばし、公園のベンチで昼ごはんを食べる。",
        sceneKey: "bicycleParkStory",
      },
    ];
  }

  if (week === 4) {
    // Week 4: 試験休み①
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: "試験休み中だけど企画を進める",
        planSummary:
          "本来は試験休みだが、今のうちに企画の準備を少し進めておくか考える。",
        sceneKey: "examForceStory",
        badge: "試験休み中",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "試験休みのため班会はお休み",
        planSummary: "試験期間中は原則お休み。班会の予定は入っていません。",
        sceneKey: "examBreakMeetingCard",
        disabled: true,
        disabledReason: "試験休みのためお休み",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "明日提出の2000字レポートと試験勉強",
        planSummary:
          "試験休みの本命。レポートと過去問・シケプリに集中して中間試験を乗り切る。",
        sceneKey: "examPrep",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "渋谷のサーティワンでアイス大人買い",
        planSummary:
          "勉強の合間に渋谷へ寄り、みんなで分け合うアイスを買って体調を整える。",
        sceneKey: "iceCream",
      },
    ];
  }

  if (week === 5) {
    const surveyMissing = flags?.surveySent === false && !flags.mayAutoFallback;
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: surveyMissing
          ? "事前アンケート未送付からの立て直し"
          : "事前アンケートの集計と読み込み",
        planSummary: surveyMissing
          ? "統括と相談し、先生への聞き取りか簡易フォームで生徒の関心を探る。"
          : "高校生の関心や悩みをまとめ、コンセプトを考える手がかりを探す。",
        sceneKey:
          flags?.mayAutoFallback || surveyMissing
            ? "surveyUncollectedStory"
            : "surveyAnalysisStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "新入生歓迎とWikiの入り方相談",
        planSummary:
          "合流したばかりの新入生と部室で話しながら、困っていることをサポートする。",
        sceneKey: "clubChatStory",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "授業準備とレジュメづくり",
        planSummary: "授業の発表に向けて文献を読み込み、レジュメを仕上げる。",
        sceneKey: "resumeStudyStory",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "団体のWikiを読みふけってしまった",
        planSummary:
          "企画の参考を探すつもりが、先輩たちの体験記や振り返り記録が面白くて止まらない。",
        sceneKey: "wikiReadStory",
      },
    ];
  }

  if (week === 6) {
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: "企画のコンセプト決定会議",
        planSummary:
          "集めた情報と統括の想いを持ち寄り、今回の企画で一番届けたい軸を3つの方向から決める。",
        sceneKey: "conceptStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "mtgのあと、統括と駅まで一緒に帰る",
        planSummary:
          "班会議のあと片付けを終えて統括と2人で帰り道へ。最近よく話すようになったけれど……。",
        sceneKey: "walkHomeStory",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "語学の小テスト対策",
        planSummary: "語学の小テストに備え、単語と文法をまとめて復習する。",
        sceneKey: "langQuizStory",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "ボルダリングジムで挑戦",
        planSummary:
          "雨の続く午後、ボルダリングジムで初心者向けの壁に挑戦する。",
        sceneKey: "boulderingStory",
      },
    ];
  }

  if (week === 7) {
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: "メインコンテンツを決めて作成",
        planSummary:
          schoolId === "hongo_ct"
            ? "キャンパス見学は定番枠。見学ルートを作り込むか、室内企画から準備するか決める。"
            : "コンセプトを形にする最初の柱を選び、担当を振り分けて初稿を立ち上げる。",
        sceneKey: "contentMakeStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "他班のメンバーと合同班会で遊ぶ",
        planSummary:
          "普段は別の高校を担当している他班と遊ぶ。休憩中には企画のことも少し話す。",
        sceneKey: "jointMeetingStory",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "Sセメレポートと課題の消化",
        planSummary:
          "6月後半から増え始めた授業レポートに早めに取り組み、期末前の山を減らしておく。",
        sceneKey: "reportRushStory",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "部室でぬいぐるみと休憩",
        planSummary:
          "空きコマに部室でくつろいでいたら、ぬいぐるみの異変に気づいた。",
        sceneKey: "clubBreakStory",
      },
    ];
  }

  if (week === 8) {
    const startingLate = flags?.selectedContents?.length === 0;
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: startingLate
          ? "メインコンテンツの作成"
          : "2本目のコンテンツ作成と役割分担",
        planSummary: startingLate
          ? schoolId === "hongo_ct"
            ? "定番のキャンパス見学を含む企画で、まず何を作り込むか決める。"
            : "まずは高校生に届ける内容と、作成の担当を決める。"
          : "統括とコン担で資料の狙いをそろえ、2本目と担当を決める。",
        sceneKey: startingLate ? "contentMakeStory" : "mediationStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "班の仲間と駒場でランチ",
        planSummary:
          "空きコマに学食で集まり、おすすめの授業や学食メニューの話をする。",
        sceneKey: "teamLunchStory",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "テストの過去問チェック",
        planSummary:
          "期末テストがじわじわ近づく中、過去問に目を通して出題傾向を掴む。",
        sceneKey: "examPrep",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "駒場食堂の期間限定メニューを食べる",
        planSummary:
          "空きコマに駒場食堂へ寄り、限定300食の150円丼を狙ってみる。",
        sceneKey: "cafeteriaMenuStory",
      },
    ];
  }

  if (week === 9) {
    const startingLate = flags?.selectedContents?.length === 0;
    const hasWorkshop = flags?.selectedContents?.includes("WS");
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: startingLate
          ? "突貫で1本目の資料を形にする"
          : "資料の敲きと時間配分の調整",
        planSummary: startingLate
          ? "班員と集まり、練習会までに最初のコンテンツの骨組みを作る。"
          : hasWorkshop
            ? "班員同士で資料を見せ合い、文字の見やすさやワークの時間配分を確かめる。"
            : "班員同士で資料を見せ合い、文字の見やすさと各パートの時間配分を確かめる。",
        sceneKey: startingLate ? "contentMakeStory" : "polishStory",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "最近来ていない新入生へ連絡する",
        planSummary:
          "入班時は意欲的だった新入生が最近mtgに来ていない。負担にならないか迷いつつ向き合う。",
        sceneKey: "rookieDmStory",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "シケプリ整理と期末前課題の消化",
        planSummary:
          "部室の同期とシケプリを交換し、7月後半の期末テストに向けた準備を固める。",
        sceneKey: "examPrep",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "部室のイスでひと休み",
        planSummary: "期末勉強の合間に、部室のイスで少しだけ仮眠する。",
        sceneKey: "clubChairStory",
      },
    ];
  }

  if (week === 10) {
    const contentCount = flags ? (flags.selectedContents?.length ?? 0) : 2;
    const prepCard: V13ActionCard =
      contentCount === 0
        ? {
            id: "preparation",
            categoryLabel: "企画作成",
            planTitle: "突貫で資料の骨組みを組む練習会",
            planSummary:
              "完成した資料がまだ1本もない修羅場！最低限の骨組みを急いで組み立てる。",
            sceneKey: "provisionalPracticeStory",
          }
        : contentCount === 1
          ? {
              id: "preparation",
              categoryLabel: "企画作成",
              planTitle: "未完成の仮資料で練習会に挑む",
              planSummary:
                "作成途中の資料を持ち寄り、高校生役を立てたり時間を測ったりしながら通し練習をする。",
              sceneKey: "provisionalPracticeStory",
            }
          : {
              id: "preparation",
              categoryLabel: "企画作成",
              planTitle:
                schoolId === "hongo_ct"
                  ? "本郷キャンパス試し歩きと練習会"
                  : schoolId === "mountain_visit"
                    ? "山あいの会場を想定した練習会と出張の最終確認"
                    : schoolId === "oshima_hybrid"
                      ? "現地・オンライン同時リハと出張の最終確認"
                      : "オンライン画面共有と質問対応リハ",
              planSummary:
                schoolId === "hongo_ct"
                  ? "真夏の試し歩きで日陰ルート・トイレとベンチの位置、時間配分を確かめる。"
                  : schoolId === "mountain_visit"
                    ? "山の中の通信環境を想定して練習し、7月頭に確定した出張メンバーと宿を最終確認する。"
                    : schoolId === "oshima_hybrid"
                      ? "現地組と東京のオンライン組で進行を練習し、7月頭に確定した出張メンバーと宿を最終確認する。"
                      : "Zoomの画面共有や高校生役への受け答えを通しで練習する。",
              sceneKey: "practiceStory",
            };

    const meetingCard: V13ActionCard = romance
      ? {
          id: "meeting",
          categoryLabel: "班・交流",
          planTitle: "班の集まりの帰りに統括と本音トーク",
          planSummary:
            "帰り道、統括と2人で企画以外の大学生活や将来の話まで語り合う。",
          sceneKey: "romanceNightTalk",
        }
      : {
          id: "meeting",
          categoryLabel: "班・交流",
          planTitle: "部室で先輩のお菓子差し入れ＆決起会",
          planSummary:
            "先輩の差し入れを部室で囲み、笑い合いながら本番に向けて気合を入れる。",
          sceneKey: "snacksVisitStory",
        };

    return [
      prepCard,
      meetingCard,
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "期末直前の集中対策と過去問演習",
        planSummary:
          "来週の試験休みに備え、図書館で過去問と論述ノートを仕上げる。",
        sceneKey: "examPrep",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "真夏の息抜き・カフェと駒場の並木道散歩",
        planSummary:
          "半日だけ予定を空けて涼しいカフェと駒場の並木道散歩でリフレッシュする。",
        sceneKey: "komabaWalkStory",
      },
    ];
  }

  if (week === 11) {
    // Week 11: 試験休み②（期末テスト）
    return [
      {
        id: "preparation",
        categoryLabel: "企画作成",
        planTitle: "試験休み中だけど直前追い込み作業",
        planSummary:
          "期末テストの試験休み中だが、資料の抜け漏れを突貫補強するか迷う。",
        sceneKey: "finalsForceStory",
        badge: "試験休み中",
      },
      {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "試験休みのため班会はお休み",
        planSummary: "期末テストの試験休み中のため、班会の予定はお休みです。",
        sceneKey: "examBreakMeetingCard",
        disabled: true,
        disabledReason: "試験休み中",
      },
      {
        id: "study",
        categoryLabel: "勉強",
        planTitle: "2000字レポートとシケプリ・過去問共有",
        planSummary:
          "部室で先輩や同期とシケプリ・過去問を共有し、期末テストと進振りに備える。",
        sceneKey: "examPrep",
      },
      {
        id: "life",
        categoryLabel: "趣味・大学生活",
        planTitle: "早寝と気分転換で体調を立て直す",
        planSummary:
          "徹夜を避けてしっかり眠り、駒場の木陰を歩いて試験本番へ頭を整える。",
        sceneKey: "komabaWalkStory",
      },
    ];
  }

  // Week 12: 7月 第4週（読み合わせ・最終確認）
  const w12MeetingCard: V13ActionCard = romance
    ? {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "決起会の帰り道、統括と健闘を誓い合う",
        planSummary:
          "想いを伝えるのは企画が終わるまで胸にしまい、笑顔で本番の健闘を誓う。",
        sceneKey: "romanceSealStory",
      }
    : {
        id: "meeting",
        categoryLabel: "班・交流",
        planTitle: "本番直前の決起会で統括へ感謝を伝える",
        planSummary:
          "企画を引っ張り抜いた統括へ班長から感謝を伝え、全員で本番への気合を入れる。",
        sceneKey: "eveRallyStory",
      };

  return [
    flags?.selectedContents?.length === 0
      ? W12_ORAL_PREPARATION_CARD
      : {
          id: "preparation",
          categoryLabel: "企画作成",
          planTitle: "本番直前の読み合わせと最終確認",
          planSummary:
            "本番2日前の夜にオンラインで全員集合。進行を声に出して通し、資料や予備ファイルを確認する。",
          sceneKey: "readthroughStory",
        },
    w12MeetingCard,
    {
      id: "study",
      categoryLabel: "勉強",
      planTitle: "夏休み締切の期末レポートに着手",
      planSummary: "試験を終え、夏休みに締切を迎える期末レポートに取りかかる。",
      sceneKey: "examPrep",
    },
    {
      id: "life",
      categoryLabel: "趣味・大学生活",
      planTitle: "常磐線で仙台へ大回りの旅",
      planSummary: "期末試験を終え、常磐線で仙台へ。車窓と地元の海鮮を楽しむ。",
      sceneKey: "sendaiTripStory",
    },
  ];
}

export const ACTION_CATEGORY_LABELS: Record<ActionCardId, string> = {
  preparation: "企画作成",
  study: "勉強",
  meeting: "班・交流",
  life: "趣味・大学生活",
};

interface WeeklyPlanVariant {
  source: string;
  id: string;
  title: string;
  planSummary: string;
  body: string;
  outcomeBody: string;
  sceneKey: V13SceneKey;
  resultSceneKey: V13SceneKey;
  deltas: Partial<V13Metrics>;
}

interface WeeklyPlanPool {
  week: number;
  action: Exclude<ActionCardId, "preparation">;
  alternatives: readonly WeeklyPlanVariant[];
}

// 各枠の既定エピソードに、仕分け採用案やストーリー原稿の題材を追加する。
// draft-meeting / draft-study の末尾は下書きの班会 / 各自勉強の回数。
export const WEEKLY_PLAN_POOLS: readonly WeeklyPlanPool[] = [
  {
    week: 1,
    action: "study",
    alternatives: [
      {
        source: "draft-study-1",
        id: "programming-lecture",
        title: "授業の解説を頼りに課題を解く",
        planSummary: "講義中に先生が示した方針を課題で試す。",
        body: "大鬼の先生の授業で難しかったけれど、課題の考え方を説明していたところだけは食らいついた。ノートに残した方針から順に試してみると、思っていたよりすんなり解けてひと安心。",
        outcomeBody: "授業の説明を見直し、課題を提出できた。",
        sceneKey: "lecture",
        resultSceneKey: "studyDone",
        deltas: { study: 10, condition: -10 },
      },
    ],
  },
  {
    week: 1,
    action: "life",
    alternatives: [
      {
        source: "S8",
        id: "spring-run",
        title: "気分転換にお散歩",
        planSummary: "異常徒歩chに影響されて、井の頭線沿いを歩いてみる。",
        body: "最近のFWでは「異常徒歩ch」ってのがあるのよ。山手線に始まり、メトロやら都営やらの沿線を踏破する界隈のことを指すのさ。今日は井の頭線沿いを歩いてみたよ。",
        outcomeBody: "沿線をたっぷり歩いて、いい気分転換になった。",
        sceneKey: "inokashiraWalkStory",
        resultSceneKey: "inokashiraWalkDone",
        deltas: { condition: 22 },
      },
    ],
  },
  {
    week: 2,
    action: "meeting",
    alternatives: [
      {
        source: "draft-meeting-2",
        id: "karaoke",
        title: "班員とカラオケ",
        planSummary: "班員とカラオケに行く。",
        body: "ルームに入った瞬間、誰から歌うか顔を見合わせる班員。最初にマイクを取ったパ長が「怪獣の花唄」を入れると、次の曲もすぐに決まった。",
        outcomeBody:
          "誰から歌うか迷っていた班員も、順番にマイクを取って楽しめた。",
        sceneKey: "karaoke",
        resultSceneKey: "karaokeDone",
        deltas: { bond: 10, condition: 14 },
      },
    ],
  },
  {
    week: 3,
    action: "study",
    alternatives: [
      {
        source: "draft-study-3",
        id: "soccer-passes",
        title: "スポ身でパスの練習",
        planSummary: "チームの仲間に教わりながらサッカーのパスを練習する。",
        body: "最初はパスがうまくつながらなかった。サッカー部の友達にボールの蹴り方を教えてもらい、チームでもう一度パスを回してみた。文武両道ってすごいなぁ〜。",
        outcomeBody: "パスがつながるようになり、授業の練習を終えた。",
        sceneKey: "sports",
        resultSceneKey: "studyDone",
        deltas: { study: 10, condition: -8 },
      },
    ],
  },
  {
    week: 5,
    action: "meeting",
    alternatives: [
      {
        source: "draft-meeting-1",
        id: "welcome-yakiniku",
        title: "新入生とムスカンへ",
        planSummary: "新入生も誘ってムスカンへカレーを食べに行く。",
        body: "新入生も一緒にムスカンへ。カレーを楽しむ新入生を横目にビリヤニを食べる逆張りの同期がいた。",
        outcomeBody: "美味しいカレーを囲んで、新入生ともすっかり打ち解けた。",
        sceneKey: "muskanCurryStory",
        resultSceneKey: "muskanCurryDone",
        deltas: { bond: 10, condition: 14 },
      },
    ],
  },
  {
    week: 5,
    action: "life",
    alternatives: [
      {
        source: "S13",
        id: "home-slack",
        title: "帰省先のリビングで資料確認",
        planSummary: "帰省先でSlackに届いたアンケート案や議事録を確認する。",
        body: "補講期間に帰省してリビングでくつろいでいたら、Slackに連絡が届いた。アンケート案と議事録を開いて返事をし、パソコンを閉じた。気づいたら今日3度目の昼寝をしていた。",
        outcomeBody: "気になっていた確認を済ませ、家でゆっくり過ごせた。",
        sceneKey: "homeSlackStory",
        resultSceneKey: "homeSlackDone",
        deltas: { condition: 24 },
      },
    ],
  },
  {
    week: 6,
    action: "study",
    alternatives: [
      {
        source: "S14",
        id: "train-presentation",
        title: "通学電車で中国語中級の発表練習",
        planSummary:
          "中国語中級の発表当番に向けて、最初の一言を通学中に繰り返す。",
        body: "中国語中級の発表当番に向けて、通学電車で出だしを頭の中で練習していたら、いつの間にか小声でつぶやいていた。向かいの人が顔を上げて赤面したものの、肝心の一言はすっかり覚えられた。",
        outcomeBody: "中国語中級の発表当番を落ち着いてクリアできた！",
        sceneKey: "commutePracticeStory",
        resultSceneKey: "commutePracticeDone",
        deltas: { study: 10, condition: -10 },
      },
    ],
  },
  {
    week: 7,
    action: "study",
    alternatives: [
      {
        source: "S3",
        id: "overnight-report",
        title: "明日提出の2000字レポート",
        planSummary: "翌日締切の2000字レポートに取りかかる。",
        body: "明日が締切の2000字レポートに取りかかった。AIに相談しながら論点を整理して書き直し、気づけば窓の外が明るくなっていた。",
        outcomeBody: "締切には間に合った。次はもう少し早く取りかかろう。",
        sceneKey: "examPrep",
        resultSceneKey: "studyDone",
        deltas: { study: 10, condition: -10 },
      },
    ],
  },
  {
    week: 8,
    action: "meeting",
    alternatives: [
      {
        source: "O3",
        id: "rookie-slide",
        title: "新入生とスライドを一枚作る",
        planSummary: "手伝いたい新入生と一緒にスライドを一枚作る。",
        body: "「何でも手伝います」と言う新入生と、見本のスライドを一枚作った。見出しの置き方を一緒に考えるうち、新入生からも読みやすくする工夫が出た。",
        outcomeBody: "一枚を仕上げた新入生が、次の作業にも手を挙げてくれた。",
        sceneKey: "rookieSlideStory",
        resultSceneKey: "rookieSlideDone",
        deltas: { bond: 10, condition: 10 },
      },
      {
        source: "draft-meeting-3",
        id: "kamakura-drive",
        title: "班員と鎌倉へドライブ",
        planSummary: "班員と車で鎌倉へ行く。",
        body: "雨が心配だったけれど、鎌倉に着くころには晴れた。窓を開け、海風を感じながら湘南をドライブした。",
        outcomeBody: "海沿いを走って、班員と気持ちよく一日を過ごせた。",
        sceneKey: "drive",
        resultSceneKey: "driveDone",
        deltas: { bond: 10, condition: 14 },
      },
    ],
  },
  {
    week: 10,
    action: "meeting",
    alternatives: [
      {
        source: "O4",
        id: "slack-reminder",
        title: "反応の少ないSlack連絡をリマインド",
        planSummary: "確認が必要な連絡だけ、班員に個別にリマインドする。",
        body: "Slackに資料確認を頼んで二日、リアクションは二つだけ。急ぎのページに絞り、確認をお願いしたい班員へ個別メンションを送った。",
        outcomeBody: "急ぎの箇所から返事が届き、確認を進められた。",
        sceneKey: "slackRemindStory",
        resultSceneKey: "slackRemindDone",
        deltas: { bond: 10, condition: 18 },
      },
    ],
  },
  {
    week: 12,
    action: "life",
    alternatives: [
      {
        source: "S5",
        id: "post-exam-sleep",
        title: "試験明けに昼まで二度寝",
        planSummary: "試験明けの朝は、目が覚めてももう一度眠る。",
        body: "期末試験が終わって最初の朝、いつもの時間に目が覚めた。今日はもう試験がないと思い出し、二度寝したら昼までぐっすりだった。",
        outcomeBody: "昼まで眠って、試験続きで溜まっていた疲れが抜けた。",
        sceneKey: "sleepInStory",
        resultSceneKey: "sleepInDone",
        deltas: { condition: 26 },
      },
      {
        source: "story-revision",
        id: "sync-camp-trip",
        title: "同期と旅行",
        planSummary:
          "試験明けに同期たちとキャンプへ！みんなそれぞれの課題を背負っている様子。",
        body: "試験明けに同期たちとキャンプに来たけど、なんかみんなへとへとだ。PC開いて締切間近のレポートを書いてる人、企画の参加要項を作っている人、テストの徹夜明けで爆睡している人。こりゃ日程を間違った〜。でも満天の星空は最高だったよね！！",
        outcomeBody:
          "日程はハードだったけど、みんなで笑いながら見上げた満天の星空で心がすっかり軽くなった！",
        sceneKey: "syncCampStory",
        resultSceneKey: "syncCampDone",
        deltas: { condition: 26 },
      },
    ],
  },
  // 既存の枠の抽選順を保つため、新しい枠を末尾に追加する。
  {
    week: 2,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#1",
        id: "food-parttime",
        title: "飲食のバイトを始めてみた",
        planSummary: "通学路で見かけて気になってた飲食バイトに入る。",
        body: "飲食のバイトに入ったらマニュアルが一切なく、全部先輩が口で教えてくれるスタイル！一度聞いたら覚えないといけないのがきつすぎる。",
        outcomeBody:
          "忙しさに目が回りつつ初シフトを乗り切った。わかりやすい引き継ぎって大事だなぁ。",
        sceneKey: "foodParttimeStory",
        resultSceneKey: "foodParttimeDone",
        deltas: { condition: 16, preparation: 2 },
      },
      {
        source: "pool-2026-12-26:#2",
        id: "temple-incense",
        title: "お寺で線香を売るバイトに挑戦",
        planSummary: "寮の掲示板で見つけた早朝のお寺バイトに行く。",
        body: "変わったバイトでもしてみようかなと、寮で募集されていたお寺で線香を売るバイトへ！朝早いけれど家から近くて通勤時間を節約できるし、境内の澄んだ空気の中で黙々と手を動かすのは心地よかった。",
        outcomeBody:
          "お財布も生活リズムもいい感じ！朝の澄んだ空気で体まで軽くなった。",
        sceneKey: "templeIncenseStory",
        resultSceneKey: "templeIncenseDone",
        deltas: { condition: 20 },
      },
    ],
  },
  {
    week: 4,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#4",
        id: "mystery-solving",
        title: "渋谷・下北沢で謎解きに挑戦",
        planSummary:
          "試験勉強の合間に、気になっていた渋谷・下北沢の謎解きへ行く。",
        body: "中間試験の合間に息抜きで渋谷・下北沢の謎解きへ行ってみた！暗号や仕掛けに「あ、そういうことか！」とひらめく瞬間が気持ちよくて、気づけば勉強のモヤモヤもすっかり吹き飛んでいた。",
        outcomeBody:
          "見事クリアして頭がすっきり！いい気分転換になって体調も回復した。",
        sceneKey: "mysterySolveStory",
        resultSceneKey: "mysterySolveDone",
        deltas: { condition: 22 },
      },
      {
        source: "pool-2026-12-26:#5",
        id: "shibuya-cinema",
        title: "渋谷のミニシアターで映画鑑賞",
        planSummary: "勉強を早めに切り上げて、渋谷のミニシアターへ出かける。",
        body: "試験勉強を早めに切り上げて、渋谷のミニシアターへ。ポップコーンを片手に2時間どっぷり物語の世界へ浸ったら、頭の中の焦りがすっとほどけて心地よい余韻が残った。",
        outcomeBody:
          "いい映画に出会えて大満足！気分が切り替わり、また頑張れそうだ。",
        sceneKey: "cinemaStory",
        resultSceneKey: "cinemaDone",
        deltas: { condition: 22 },
      },
    ],
  },
  {
    week: 6,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#6",
        id: "boardgame-cafe",
        title: "ボードゲームカフェで遊ぶ",
        planSummary: "雨の続く午後、ボードゲームカフェへ足を運んでみる。",
        body: "雨が続く午後、ボードゲームカフェへ。棚いっぱいの箱から店員さんおすすめのゲームを次々遊んでみたら、駆け引きや大逆転に笑いが止まらず、あっという間に夕方になっていた。",
        outcomeBody:
          "雨の憂うつも吹き飛ぶほど笑い転げて、心も体もすっかりリフレッシュ！",
        sceneKey: "boardgameCafeStory",
        resultSceneKey: "boardgameCafeDone",
        deltas: { condition: 24 },
      },
    ],
  },
  {
    week: 7,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#7",
        id: "wiki-markdown",
        title: "Wikiの書き方を調べてみる",
        planSummary:
          "よくわからなかった団体のWikiの書き方を、空き時間に調べてみる。",
        body: "Wikiの書き方がわからず他の人のフォーマットをコピペしてみたけれど、記号の意味が謎のまま。AIに聞いてみたら「Markdownっていうんだ、よくわからないなぁ」と思いつつ、見出しと箇条書きは打てるようになった。",
        outcomeBody:
          "ちょっとした苦手意識が減ってスッキリ！企画メモの整理にも使えそうだ。",
        sceneKey: "markdownStory",
        resultSceneKey: "markdownDone",
        deltas: { condition: 18, preparation: 2 },
      },
    ],
  },
  {
    week: 8,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#8",
        id: "ramen-hunt",
        title: "下北沢のラーメン屋を開拓",
        planSummary:
          "空きコマにずっと気になっていたラーメン屋へ足を運んでみる。",
        body: "空きコマに、ずっと気になっていた駒場・下北沢エリアのラーメン屋を開拓！少し並んだ先に出てきた熱々の一杯が体に染みわたり、「次は班員も連れてこよう」と地図にピンを立てた。",
        outcomeBody:
          "お腹も心も満たされて元気満タン！午後の授業や作業も乗り切れそうだ。",
        sceneKey: "ramenStory",
        resultSceneKey: "ramenDone",
        deltas: { condition: 22 },
      },
    ],
  },
  {
    week: 9,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#9",
        id: "komaba-library-read",
        title: "駒場図書館で好きな本を読む",
        planSummary: "勉強の合間に、授業とは関係のない本を手に取って席に座る。",
        body: "期末前の合間に駒場図書館へ寄り、ずっと気になっていた小説を手に取った。静かな窓際の席でページをめくっていたら、気づけば2時間あっという間。忙しさから離れて心が落ち着いた。",
        outcomeBody: "静かな読書時間で頭がすっと整い、疲れがやわらいだ。",
        sceneKey: "libraryReadStory",
        resultSceneKey: "libraryReadDone",
        deltas: { condition: 24 },
      },
    ],
  },
  {
    week: 10,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#10",
        id: "local-sento",
        title: "家の近くの銭湯・サウナへ",
        planSummary: "予定を早めに切り上げて、家の近くの銭湯とサウナへ行く。",
        body: "期末と本番が迫る7月半ば、思い切って家の近くの銭湯へ！熱い湯とサウナで汗を流し、水風呂のあとに脱衣所で冷たい牛乳をぐいっと飲んだら、凝り固まっていた肩がすっと軽くなった。",
        outcomeBody:
          "心も体もととのって体調が大きく回復！来週の試験休みも乗り切れそうだ。",
        sceneKey: "sentoStory",
        resultSceneKey: "sentoDone",
        deltas: { condition: 24 },
      },
    ],
  },
  {
    week: 11,
    action: "life",
    alternatives: [
      {
        source: "pool-2026-12-26:#12",
        id: "home-cooking-rest",
        title: "自炊をして早めに寝る",
        planSummary: "コンビニ飯続きをやめて、スーパーで食材を買って自炊する。",
        body: "試験期間はどうしてもコンビニ飯が増えがち。今日は思い切ってスーパーで野菜を買い込み、温かいスープとご飯を自炊した。しっかり食べて早めに布団に入ったら、頭も体も落ち着いてきた。",
        outcomeBody:
          "温かいご飯と早寝で体調が回復！万全のコンディションで期末へ臨めそうだ。",
        sceneKey: "homeCookStory",
        resultSceneKey: "homeCookDone",
        deltas: { condition: 22 },
      },
    ],
  },
  {
    week: 2,
    action: "study",
    alternatives: [
      {
        source: "pool-2026-12-26:#13",
        id: "senior-course-preview",
        title: "後期課程の先生の先取り授業",
        planSummary:
          "進振り先を少し意識して、本郷の後期課程の先生の講義を聞きに行く。",
        body: "2Sから進振り先をイメージしておこうと、後期課程の先生が担当する先取り授業に出てみた！専門用語が多くてついていくのに必死だけれど、研究の最前線の話が面白くてノートを取る手が止まらない。",
        outcomeBody:
          "専門の空気をひと足先に体感でき、進振りに向けたモチベーションが上がった！",
        sceneKey: "seniorLectureStory",
        resultSceneKey: "seniorLectureDone",
        deltas: { study: 10, condition: -10 },
      },
    ],
  },
  {
    week: 5,
    action: "study",
    alternatives: [
      {
        source: "pool-2026-12-26:#15",
        id: "recommended-book",
        title: "授業で紹介された本を借りて読む",
        planSummary:
          "講義中に先生が名前を挙げていた本を、駒場図書館で探してみる。",
        body: "先生が授業中にさらっと紹介していた本が気になり、駒場図書館で借りて読んでみた。講義スライドだけではピンとこなかった背景がすっとつながり、次回の授業がちょっと楽しみになった。",
        outcomeBody: "背景まで腑に落ちて授業の理解が一段深まった！",
        sceneKey: "refBookStory",
        resultSceneKey: "refBookDone",
        deltas: { study: 10, condition: -10 },
      },
    ],
  },
  {
    week: 8,
    action: "study",
    alternatives: [
      {
        source: "pool-2026-12-26:#16",
        id: "karaoke-study",
        title: "カラオケでテスト勉強会",
        planSummary:
          "家が遠い人にも配慮して、同期とカラオケボックスでテスト勉強会を開く。",
        body: "家が遠い人に配慮して、同期とカラオケボックスでテスト勉強会をすることに。最初の1時間は真面目にノートを広げていたのに、ついデンモクに手が伸びてソフトクリーム片手に大熱唱してしまった！",
        outcomeBody:
          "勉強はそこそこだったけれど、思いっきり歌ってストレス発散！ここから切り替えよう。",
        sceneKey: "karaokeStudyStory",
        resultSceneKey: "karaokeStudyDone",
        deltas: { study: 6, condition: 8 },
      },
    ],
  },
  {
    week: 10,
    action: "study",
    alternatives: [
      {
        source: "pool-2026-12-26:#18",
        id: "shikeprint-exchange",
        title: "自作のシケプリを持ち寄る勉強会",
        planSummary:
          "自分の担当範囲をまとめたシケプリを持って、同期の勉強会へ行く。",
        body: "自分の担当範囲をまとめたシケプリを同期に渡したら「わかりやすい！」と大評判に。お礼にと、みんながそれぞれの得意科目を丁寧に教えてくれて、一人では詰まっていた範囲が一気に解けるようになった！",
        outcomeBody:
          "得意を持ち寄って弱点を潰せ、期末テストに向けて万全の手応え！",
        sceneKey: "shikeprintStory",
        resultSceneKey: "shikeprintDone",
        deltas: { study: 11, bond: 2, condition: -10 },
      },
    ],
  },
  {
    week: 11,
    action: "study",
    alternatives: [
      {
        source: "pool-2026-12-26:#19",
        id: "utol-clear",
        title: "UTOLの未提出課題に取り組む",
        planSummary:
          "期末テストの勉強と並行して、溜まっているUTOLの課題を開く。",
        body: "期末テストの勉強と並行して、UTOLに並んでいた未提出の小課題とレポートを一気に片付けることに！赤い表示が一つずつ消えていくたびに視界が開け、全科目の提出を完了できた。",
        outcomeBody:
          "未提出欄が真っ白になり、落ち着いて期末テストに臨めそうだ！",
        sceneKey: "utolClearStory",
        resultSceneKey: "utolClearDone",
        deltas: { study: 12, condition: -12 },
      },
    ],
  },
  {
    week: 12,
    action: "study",
    alternatives: [
      {
        source: "pool-2026-12-26:#20",
        id: "quiet-library-report",
        title: "試験明けの図書館でレポートを書く",
        planSummary:
          "期末試験が終わり、少し静かになった図書館の自習席へ向かう。",
        body: "期末試験が終わって少し静かになった図書館の自習席へ。涼しい館内で参考文献を並べて一気に書き進めたら、夏休み後半まで引きずりがちな期末レポートにきっちり区切りをつけられた！",
        outcomeBody:
          "レポートを早々に書き終え、安心して企画本番と夏休みに集中できる！",
        sceneKey: "quietReportStory",
        resultSceneKey: "quietReportDone",
        deltas: { study: 9, condition: -8 },
      },
    ],
  },
  {
    week: 1,
    action: "meeting",
    alternatives: [
      {
        source: "pool-2026-12-26:#21",
        id: "rental-space-party",
        title: "レンタルスペースで上級生パーティ",
        planSummary:
          "新入生合流の前に、レンタルスペースを借りて上級生で集まる。",
        body: "新入生が入る前にレンタルスペースを借りて上級生パーティ！料理ガチ勢の後輩がスパイスから南インドカレーを作ってくれて、ドンキの紙コップで乾杯。焼き物NGの貼り紙にヒヤッとしつつも最高に盛り上がった。",
        outcomeBody:
          "美味しいカレーと笑い声で班の距離が一気に縮まり、いいスタートが切れた！",
        sceneKey: "rentalPartyStory",
        resultSceneKey: "rentalPartyDone",
        deltas: { bond: 10, condition: 14 },
      },
    ],
  },
  {
    week: 7,
    action: "meeting",
    alternatives: [
      {
        source: "pool-2026-12-26:#23",
        id: "cemetery-tour",
        title: "他班との合同班会で霊園ツアー",
        planSummary:
          "他班のメンバーと一緒に、有名な歴史人物が眠る霊園を歩いてみる。",
        body: "他班との合同班会で、ちょっと変わり種の霊園ツアーへ！有名な文豪や偉人のお墓を地図片手に巡りながら「この人、歴史の教科書で見た！」と大盛り上がり。休憩のカフェではお互いの企画の悩みも語り合った。",
        outcomeBody:
          "ユニークな合同班会で他班とも一気に打ち解け、企画のヒントももらえた！",
        sceneKey: "cemeteryTourStory",
        resultSceneKey: "cemeteryTourDone",
        deltas: { bond: 10, preparation: 5, condition: 14 },
      },
    ],
  },
];

export function drawWeeklyPlanVariants(
  seed: number,
  schoolId: SchoolId,
): V13WeeklyPlanVariants {
  let randomState = seed >>> 0;
  for (const character of schoolId) {
    randomState = Math.imul(randomState ^ character.charCodeAt(0), 16777619);
  }
  const variants: Record<number, Partial<Record<ActionCardId, string>>> = {};
  for (const { week, action, alternatives } of WEEKLY_PLAN_POOLS) {
    // Mulberry32。各枠の先頭は既存エピソードで、IDがあるときだけ差し替える。
    randomState = (randomState + 0x6d2b79f5) | 0;
    let mixed = Math.imul(randomState ^ (randomState >>> 15), randomState | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    const random = ((mixed ^ (mixed >>> 14)) >>> 0) / 0x100000000;
    const alternative =
      alternatives[Math.floor(random * (alternatives.length + 1)) - 1];
    if (alternative) {
      (variants[week] ??= {})[action] = alternative.id;
    }
  }
  return variants;
}

export function getWeeklyPlanVariant(
  week: number,
  action: ActionCardId,
  variants: V13WeeklyPlanVariants | undefined,
  romance: boolean,
): WeeklyPlanVariant | undefined {
  if (romance && action === "meeting" && (week === 10 || week === 12)) {
    return undefined;
  }
  const savedId = variants?.[week]?.[action];
  if (!savedId) return undefined;
  // 旧セーブで抽選済みの旅行枠も、未開始なら現在のエピソードを開く。
  const id =
    week === 12 && action === "life" && savedId === "travel-net-cafe"
      ? "sync-camp-trip"
      : savedId;
  return WEEKLY_PLAN_POOLS.find(
    (pool) => pool.week === week && pool.action === action,
  )?.alternatives.find((alternative) => alternative.id === id);
}
