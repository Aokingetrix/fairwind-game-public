export type GlossaryCategory = "fairwind" | "utokyo";

export type GlossaryEntry = {
  term: string;
  category: GlossaryCategory;
  description: string;
};

export type GlossarySegment =
  | { kind: "text"; text: string }
  | { kind: "term"; text: string; entry: GlossaryEntry };

export const glossaryCategoryLabels: Record<GlossaryCategory, string> = {
  fairwind: "FairWind用語",
  utokyo: "東大用語",
};

// 仮解説データ。正式な表現へ差し替えやすいよう用語単位で管理する。
export const glossaryEntries: readonly GlossaryEntry[] = [
  // FairWind用語
  {
    term: "統括",
    category: "fairwind",
    description:
      "企画全体の進行を取りまとめる役。班長は、企画以外の交流も含めて班の活動全体をまとめます。",
  },
  {
    term: "パ長",
    category: "fairwind",
    description:
      "「パーティ長」の略称。班会や打ち上げのお店選び・予約などを担当する役職です。",
  },
  {
    term: "読み合わせ",
    category: "fairwind",
    description:
      "本番直前に、当日の台本や流れを全員で声に出して確認する最終打ち合わせです。",
  },
  {
    term: "班会",
    category: "fairwind",
    description:
      "企画準備を離れて、班のメンバー同士でご飯や遊びに出かけて仲を深める会です。",
  },
  {
    term: "夏合宿",
    category: "fairwind",
    description:
      "夏休みに団体メンバーみんなで行く合宿イベント。普段話せないメンバーとも親睦を深めます。",
  },
  {
    term: "部室",
    category: "fairwind",
    description:
      "駒場キャンパスなどにある FairWind の活動拠点・たまり場。準備や勉強、雑談の場として使われます。",
  },
  {
    term: "合同班会",
    category: "fairwind",
    description:
      "普段は別の企画を担当している他班のメンバーと一緒にご飯や遊びに行く交流イベントです。",
  },
  {
    term: "試験休み",
    category: "fairwind",
    description:
      "大学の定期試験に合わせて企画準備や通常mtgを原則お休みする期間。学業優先の大切な節目です。",
  },
  {
    term: "敲き",
    category: "fairwind",
    description:
      "スライドやワークシートの案を班員や先輩に見せて、意見をもらいながら磨き上げるブラッシュアップ作業です。",
  },
  {
    term: "コン担",
    category: "fairwind",
    description:
      "「コンテンツ担当」の略。PD・PT・WS・CTなど各コンテンツの制作リーダーを指します。",
  },
  {
    term: "Wiki",
    category: "fairwind",
    description:
      "過去の企画報告書やノウハウ、メンバーの体験談が蓄積されている団体内の記録サイト。Markdown形式で書くことが多いです。",
  },
  {
    term: "PD",
    category: "fairwind",
    description:
      "「パネルディスカッション」の略。複数の東大生が登壇し、テーマに沿って本音や受験・大学生活の体験を語り合う定番コンテンツです。",
  },
  {
    term: "PT",
    category: "fairwind",
    description:
      "「プレゼンテーション」の略。東大生がスライドを使って、勉強法・大学生活・進路の考え方などをわかりやすく伝えるコンテンツです。",
  },
  {
    term: "WS",
    category: "fairwind",
    description:
      "「ワークショップ」の略。高校生がワークシートやグループ対話を通して自分の考えを整理する、参加型のコンテンツです。",
  },
  {
    term: "CT",
    category: "fairwind",
    description:
      "「キャンパスツアー（キャンパス見学）」の略。高校生と一緒に本郷キャンパスなどを歩きながら、建物や東大生の日常を紹介するコンテンツです。",
  },
  {
    term: "対象校分析",
    category: "fairwind",
    description:
      "企画を担当する高校の校風・部活・進学傾向などを、HPや過去の記録から事前に調べる最初の準備工程です。",
  },
  {
    term: "練習会",
    category: "fairwind",
    description:
      "企画本番の前に、完成したスライドや台本を使って班員同士で高校生役・登壇者役を演じながら通し確認をするリハーサルです。",
  },
  {
    term: "試し歩き",
    category: "fairwind",
    description:
      "本郷キャンパス見学（CT）の前に、実際のルートを歩いて所要時間や日陰・トイレ・ベンチの位置を確かめる下見です。",
  },
  {
    term: "mtg",
    category: "fairwind",
    description:
      "「ミーティング」の略。班のメンバーが集まり、企画の方針決めや進捗確認、資料づくりを行う定例・作業会です。",
  },
  {
    term: "みんこう",
    category: "fairwind",
    description:
      "高校の口コミ・偏差値・校風などがまとめられた情報サイト「みんなの高校情報」の略称。対象校分析の参考にすることがあります。",
  },
  {
    term: "いぬはし",
    category: "fairwind",
    description:
      "FairWindの部室にいる、メンバーに親しまれているぬいぐるみです。",
  },
  {
    term: "参加要項",
    category: "fairwind",
    description:
      "企画の行程・持ち物・集合時間・担当割などをまとめた事前配布資料です。",
  },
  {
    term: "おはようスレッド",
    category: "fairwind",
    description:
      "企画当日の朝、参加メンバーが起床・出発確認のリアクションを付けるSlackスレッドです。",
  },
  {
    term: "雑談スレッド",
    category: "fairwind",
    description:
      "企画や班のSlack内で、移動中の写真やちょっとした近況を共有する雑談用スレッドです。",
  },
  {
    term: "ゆかり",
    category: "fairwind",
    description:
      "本郷周辺にある定番の和食居酒屋さん。打ち上げでよく使われ、同じTシャツ姿で集まることもあります。",
  },
  {
    term: "異常徒歩ch",
    category: "fairwind",
    description:
      "山手線や地下鉄など、電車の沿線を端から端まで歩いて楽しむFairWindの界隈です。",
  },
  // 東大用語
  {
    term: "進振り",
    category: "utokyo",
    description:
      "正式名称は「進学選択」。東大の1・2年次の成績（点数）によって3年次以降の専門学部・学科が決まる制度です。",
  },
  {
    term: "赤門",
    category: "utokyo",
    description:
      "東京大学本郷キャンパスの象徴的な朱塗りの門。キャンパス見学でも定番のスポットです。",
  },
  {
    term: "安田講堂",
    category: "utokyo",
    description:
      "本郷キャンパス中央にある東大を象徴する大講堂。銀杏並木の正面にそびえ立ちます。",
  },
  {
    term: "三四郎池",
    category: "utokyo",
    description:
      "本郷キャンパス内にある、夏目漱石の小説『三四郎』に由来する池です。",
  },
  {
    term: "弥生キャンパス",
    category: "utokyo",
    description: "農学部などがあり、本郷キャンパスに隣接するキャンパスです。",
  },
  {
    term: "教育学部棟",
    category: "utokyo",
    description:
      "本郷キャンパスの赤門近くにある教育学部の建物。見学ルート上の目印にもなります。",
  },
  {
    term: "絶起",
    category: "utokyo",
    description:
      "「絶望的な寝坊」の略。約束や授業の時間を大幅に過ぎて起きてしまうことです。",
  },
  {
    term: "スポ身",
    category: "utokyo",
    description:
      "「身体運動・健康科学実習」の略称。主に1年生が受ける必修の体育授業で、2年次以降は選択です。",
  },
  {
    term: "UTOL",
    category: "utokyo",
    description:
      "東大の学習管理システム。授業資料の配布や課題の提出締切が確認でき、未提出は赤く表示されます。",
  },
  {
    term: "優上",
    category: "utokyo",
    description:
      "東大の成績評価の最高ランク。成績は上から「優上・優・良・可・不可」の順です。",
  },
  {
    term: "不可",
    category: "utokyo",
    description:
      "単位を落としてしまう不合格評価。必修科目で取ると再履修が必要になります。",
  },
  {
    term: "共通テスト",
    category: "utokyo",
    description:
      "大学入学共通テスト。FairWind の企画でも受験体験や勉強法の話でよく話題になります。",
  },
  {
    term: "シケプリ",
    category: "utokyo",
    description:
      "「試験対策プリント」の略。過去の授業ノートや過去問の解説を学生同士で共有する、東大の試験対策の定番文化です。",
  },
  {
    term: "二外",
    category: "utokyo",
    description:
      "「第二外国語」の略。中国語やフランス語などを主に1年次の必修で学び、2年次以降は中級を選択することもあります。",
  },
  {
    term: "英語一列",
    category: "utokyo",
    description:
      "東大1年生が履修する必修の英語リーディング系授業。クラス単位で進み、発表や小テストが課されることもあります。",
  },
  {
    term: "駒場食堂",
    category: "utokyo",
    description:
      "駒場キャンパスにある生協の学食（通称「駒食」）。空きコマや授業の合間のランチ定番スポットで、期間限定メニューも人気です。",
  },
  {
    term: "駒場東大前",
    category: "utokyo",
    description:
      "京王井の頭線の駅で、東大駒場キャンパスの最寄り駅。改札を出てすぐキャンパスに入れる近さが特徴です。",
  },
  {
    term: "駒場キャンパス",
    category: "utokyo",
    description:
      "東大の1・2年生（教養学部）が主に通う目黒区のキャンパス。FairWind の部室もこのエリアにあります。",
  },
  {
    term: "駒場",
    category: "utokyo",
    description:
      "東大の1・2年生（教養学部）が主に通う目黒区のキャンパス周辺のこと。FairWind の部室や学食、馴染みの飲食店が集まります。",
  },
  {
    term: "本郷キャンパス",
    category: "utokyo",
    description:
      "東大の3・4年生や大学院が多く通う文京区のキャンパス。赤門や安田講堂があり、対面ツアー企画の舞台になります。",
  },
  {
    term: "本郷",
    category: "utokyo",
    description:
      "東大の本郷キャンパス周辺のこと。赤門や安田講堂があり、本郷対面ツアー企画の舞台になります。",
  },
  {
    term: "ムスカン",
    category: "utokyo",
    description:
      "駒場キャンパス近くにある人気のインドカレー店。大きなナンやビリヤニが評判で、班員や同期とのランチでも定番です。",
  },
  {
    term: "ルルソール",
    category: "utokyo",
    description:
      "駒場東大前エリアにある人気のパン屋さん。授業の合間や休日のご褒美に立ち寄る学生も多いお店です。",
  },
  {
    term: "空きコマ",
    category: "utokyo",
    description:
      "大学の時間割の中で、授業と授業のあいだに空いている時限のこと。部室で課題や作業をしたり、友達とご飯を食べたりして過ごします。",
  },
  {
    term: "再履",
    category: "utokyo",
    description:
      "「再履修」の略。単位を落とした必修科目などを翌年にもう一度受け直すことです。",
  },
  {
    term: "井の頭線",
    category: "utokyo",
    description:
      "渋谷と吉祥寺を結ぶ京王電鉄の路線。駒場東大前駅を通るため、駒場に通う学生の生活に欠かせない電車です。",
  },
  {
    term: "大回り",
    category: "utokyo",
    description:
      "遠回りのルートで電車旅をすること。JRの運賃特例を利用する「大回り乗車」を指すこともあります。",
  },
  {
    term: "Sセメ",
    category: "utokyo",
    description:
      "Sセメスター（4〜7月）の略。東大の春夏学期にあたる期間で、2年生のSセメ期末までが進振りの対象になります。",
  },
  {
    term: "150円丼",
    category: "utokyo",
    description:
      "駒場食堂で数量限定で提供される激安の丼メニュー。売り切れ前に狙う学生に大人気です。",
  },
  {
    term: "赤門ラーメン",
    category: "utokyo",
    description: "本郷キャンパスの中央食堂の名物ラーメンです。",
  },
  {
    term: "鬼電",
    category: "utokyo",
    description:
      "連絡がつかない相手を起こしたり急ぎで確認したりするために、連続で電話をかけ続けることです。",
  },
  {
    term: "大鬼",
    category: "utokyo",
    description:
      "授業の単位の取りやすさを学生が評する「鬼仏度」で、いちばん厳しい評価です。",
  },
  {
    term: "大仏",
    category: "utokyo",
    description:
      "学生による授業評価「鬼仏度」で、単位がいちばん取りやすいとされる授業や先生のことです。",
  },
  {
    term: "文ニート",
    category: "utokyo",
    description:
      "1年次に必要な単位を取り切り、2年のSセメはほとんど授業を取らずに過ごす文科二類生を指す俗称です。",
  },
  {
    term: "閉じた赤門",
    category: "utokyo",
    description:
      "耐震性の問題で閉門した本郷キャンパスの赤門。門の外からその姿を眺められます。",
  },
];

function escapeRegExp(source: string): string {
  return source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildGlossaryMatcher(entries: readonly GlossaryEntry[]) {
  const uniqueByTerm = new Map<string, GlossaryEntry>();
  for (const entry of entries) {
    if (entry.term.length > 0 && !uniqueByTerm.has(entry.term)) {
      uniqueByTerm.set(entry.term, entry);
    }
  }
  const sortedTerms = [...uniqueByTerm.keys()].sort(
    (a, b) => b.length - a.length,
  );
  const alternatives = sortedTerms.map((term) => {
    const escapedTerm = escapeRegExp(term);
    return /^[A-Za-z0-9]+$/.test(term)
      ? `(?<![A-Za-z0-9])${escapedTerm}(?![A-Za-z0-9])`
      : escapedTerm;
  });
  const pattern =
    alternatives.length > 0
      ? new RegExp(`(${alternatives.join("|")})`, "g")
      : null;
  return { byTerm: uniqueByTerm, pattern };
}

const defaultMatcher = buildGlossaryMatcher(glossaryEntries);

export function findGlossaryEntry(term: string): GlossaryEntry | undefined {
  return defaultMatcher.byTerm.get(term);
}

export function segmentGlossaryText(
  text: string,
  entries: readonly GlossaryEntry[] = glossaryEntries,
): GlossarySegment[] {
  if (!text) return [];
  const { byTerm, pattern } =
    entries === glossaryEntries
      ? defaultMatcher
      : buildGlossaryMatcher(entries);
  if (!pattern) {
    return [{ kind: "text", text }];
  }

  pattern.lastIndex = 0;
  const segments: GlossarySegment[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    const matchedText = match[0];
    const start = match.index;
    if (start > cursor) {
      segments.push({ kind: "text", text: text.slice(cursor, start) });
    }
    const entry = byTerm.get(matchedText);
    if (entry) {
      segments.push({ kind: "term", text: matchedText, entry });
    } else {
      segments.push({ kind: "text", text: matchedText });
    }
    cursor = start + matchedText.length;
  }

  if (cursor < text.length) {
    segments.push({ kind: "text", text: text.slice(cursor) });
  }

  return segments;
}
