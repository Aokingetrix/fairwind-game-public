import { storySceneSVG, type StorySceneKey } from "./rouletteArt";
import type { Tone } from "../game/rouletteStories";
import { poolSceneBuilders, v13PoolSceneKeys } from "./v13PoolArt";

export const v13ExtraSceneKeys = [
  "analysisStory",
  "analysisDone",
  "rumorMap",
  "zoomStory",
  "zoomDone",
  "surveyStory",
  "surveyDone",
  "boardGameStory",
  "celebration",
  "iceCream",
  "iceCreamDone",
  "studyDone",
  "examForceStory",
  "examClear",
  "examPanic",
  "coldRest",
  "surveyAnalysisStory",
  "conceptStory",
  "conceptDone",
  "walkHomeStory",
  "romanceDinnerDone",
  "clubChatStory",
  "wikiReadStory",
  "wikiReadDone",
  "contentMakeStory",
  "contentMakeDone",
  "jointMeetingStory",
  "jointMeetingDone",
  "clubChairStory",
  "mediationStory",
  "mediationDone",
  "sendaiTripStory",
  "sendaiTripDone",
  "polishStory",
  "polishDone",
  "rookieDmStory",
  "rookieDmDone",
  "practiceStory",
  "practiceDone",
  "provisionalPracticeStory",
  "snacksBreakDone",
  "romanceNightTalk",
  "finalsClear",
  "finalsPanic",
  "readthroughStory",
  "readthroughDone",
  "netCafeStory",
  "romanceSealDone",
  "liveStageReady",
  "liveStageDone",
  "summerCampDone",
  "romanceEnding",
  "epilogueDigest",
  "rookieWaitDone",
  "polishTextDone",
  "polishTimeDone",
  "komabaWalkStory",
  "komabaWalkDone",
  "sleepInDone",
  "liveFormatScene",
  "liveContentScene",
  "livePrepCheckScene",
  "liveExtraScene",
  "afterpartyDone",
  "summerCampAllDone",
  "clubLocalInfoDone",
  "bicycleParkStory",
  "boulderingStory",
  "cafeteriaMenuStory",
  "napSunsetDone",
  "runningStory",
  "commutePracticeStory",
  "homeSlackStory",
  "muskanCurryStory",
  "liveFormatTour",
  "liveFormatTrip",
  "liveFormatOnline",
  "liveContentZero",
  "livePrepCheckZero",
  "liveExtraLocal",
  "epilogueSurvey",
  "epilogueReport",
  "epilogueWiki",
  "epilogueShinkansen",
  "contentMakeCT",
  "contentMakePT",
  "contentMakePD",
  "contentMakeWS",
  "contentMakeRush",
  "pdSpeakerStory",
  "pdSpeakerDone",
  "practiceZeroFrameDone",
  "practiceZeroOralDone",
  "practiceProvisionalDone",
  "readthroughPagesDone",
  "readthroughBackupDone",
  "readthroughOralDone",
  "izakayaStory",
  "inokashiraWalkStory",
  "chinesePairStory",
  "tutoringStory",
  "zoomStudentDone",
  "surveyAnalysisDone",
  "surveyUncollectedStory",
  "resumeStudyStory",
  "muskanCurryDone",
  "langQuizStory",
  "commutePracticeDone",
  "walkHomeStationDone",
  "conceptDoneTodai",
  "conceptDoneDaily",
  "conceptDoneCareer",
  "reportRushStory",
  "teamLunchStory",
  "rookieSlideStory",
  "slackRemindStory",
  "examForceSoloDone",
  "examForceMtgDone",
  "examBreakMeetingCard",
  "finalsForceStory",
  "soloRefreshDone",
  "surveyStructuredDone",
  "surveyFreeformDone",
  "surveyInsightDailyDone",
  "surveyInsightCareerDone",
  "surveyFreeformMeaningDone",
  "surveyFreeformCampusDone",
  "surveyHypothesisDone",
  "surveyFollowupSentDone",
  "pdSpeakerRookieDone",
  "pdSpeakerSeniorDone",
  "contentMakeRushPrimary",
  "contentMakeRushWS",
  "practiceProvStudentDone",
  "practiceProvTimingDone",
  "practiceHybridDone",
  "practiceOfflineDone",
  "practiceOnlineDone",
  "practiceTimingDone",
  "chinesePairDone",
  "tutoringDone",
  "clubChatDone",
  "resumeStudyDone",
  "langQuizDone",
  "boulderingDone",
  "reportRushDone",
  "clubBreakStory",
  "clubBreakDone",
  "teamLunchDone",
  "cafeteriaMenuDone",
  "snacksVisitStory",
  "romanceNightTalkDone",
  "finalsForceShortDone",
  "readthroughOralStory",
  "eveRallyStory",
  "romanceSealStory",
  "inokashiraWalkDone",
  "karaokeDone",
  "homeSlackDone",
  "rookieSlideDone",
  "driveDone",
  "slackRemindDone",
  "sleepInStory",
  "netCafeDone",
  "syncCampStory",
  "syncCampDone",
  "liveAutographScene",
  "liveAutographCursiveDone",
  "liveAutographKaishoDone",
  "livePhotoFlipScene",
  "liveAkamonRamenScene",
  "livePhoneCallScene",
  "livePhoneCallGoodDone",
  "livePhoneCallNormalDone",
  "livePhoneCallBadDone",
  "liveFastFoodSlackScene",
  "afterpartyYukariDone",
  "epilogueNightBus",
  "romanceChoiceStory",
  ...v13PoolSceneKeys,
] as const;

export type V13ExtraSceneKey = (typeof v13ExtraSceneKeys)[number];
export type V13SceneKey = StorySceneKey | V13ExtraSceneKey;

function analysisStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6ec" stroke="#b9d0ba" stroke-width="2"/>
    <rect x="296" y="16" width="146" height="106" rx="8" fill="#efe2c4" stroke="#b99a67" stroke-width="2"/>
    <g class="sticky-note sticky-1">
      <rect x="308" y="28" width="56" height="36" rx="3" fill="#ffe694" stroke="#c8a23c" stroke-width="1.5" transform="rotate(-4 336 46)"/>
      <text x="336" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6b4f0f">部活は?</text>
      <path d="M316 54h36" stroke="#b38d2e" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="sticky-note sticky-2">
      <rect x="374" y="26" width="56" height="36" rx="3" fill="#c9e8ec" stroke="#5e9ca6" stroke-width="1.5" transform="rotate(4 402 44)"/>
      <text x="402" y="44" text-anchor="middle" font-size="9.5" font-weight="800" fill="#23545e">進路希望</text>
      <path d="M382 52h36" stroke="#5a94a0" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="sticky-note sticky-3">
      <rect x="336" y="74" width="76" height="38" rx="3" fill="#fad6ca" stroke="#c47e67" stroke-width="1.5" transform="rotate(-2 374 93)"/>
      <text x="374" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3a25">過去報告書</text>
      <path d="M348 101h52" stroke="#b8715a" stroke-width="2" stroke-linecap="round"/>
    </g>
    <rect x="14" y="132" width="432" height="32" rx="6" fill="#d9c29c" stroke="#997b4f" stroke-width="2"/>
    <g transform="translate(26, 26)">
      <g class="head-bob">
        <circle cx="44" cy="40" r="24" fill="#f6d3b4" stroke="#29404b" stroke-width="2.4"/>
        <path d="M20 42 q-4-28 24-28 q26 0 24 28 q-10-12-20-10 q-10 10-28 10z" fill="#2b4852" stroke="#29404b" stroke-width="2.2"/>
        <circle cx="36" cy="43" r="2.6" fill="#29404b"/>
        <circle cx="53" cy="43" r="2.6" fill="#29404b"/>
        <path d="M40 53 q4 3 9 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="30" cy="49" rx="4" ry="2.2" fill="#e9988566"/>
        <ellipse cx="58" cy="49" rx="4" ry="2.2" fill="#e9988566"/>
      </g>
      <path d="M18 70 q26-10 52 0 l8 42 H10 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.4"/>
      <path d="M33 76 l11 8 11-8" fill="none" stroke="#fffdf7" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(116, 36)">
      <rect x="6" y="4" width="154" height="92" rx="8" fill="#283c48" stroke="#1b2b34" stroke-width="2.4"/>
      <rect x="14" y="12" width="138" height="76" rx="4" fill="#fffdf7"/>
      <rect x="14" y="12" width="138" height="18" rx="3" fill="#245746"/>
      <text x="83" y="25" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">対象校 公式HP</text>
      <line class="data-line data-line-1" x1="24" y1="42" x2="112" y2="42" stroke="#476e5e" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="24" y1="54" x2="136" y2="54" stroke="#85a697" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="24" y1="66" x2="124" y2="66" stroke="#85a697" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="24" y1="78" x2="96" y2="78" stroke="#d97a4a" stroke-width="3" stroke-linecap="round"/>
      <path d="M-8 96 H174 L164 108 H2 Z" fill="#90a5b2" stroke="#283c48" stroke-width="2"/>
    </g>
    <g class="scan-glass">
      <circle cx="210" cy="95" r="21" fill="#c7eee255" stroke="#1e4d3d" stroke-width="4"/>
      <circle cx="203" cy="88" r="5" fill="#ffffffaa"/>
      <line x1="225" y1="110" x2="243" y2="128" stroke="#7d5232" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    <g class="pop-badge">
      <rect x="314" y="136" width="122" height="24" rx="12" fill="#245746"/>
      <text x="375" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">確認リスト作成中…</text>
    </g>
  </svg>`;
}

function analysisDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f5ec" stroke="#9ec7ac" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="48,30 52,40 62,44 52,48 48,58 44,48 34,44 44,40"/>
    </g>
    <g class="sparkle sparkle-2" fill="#3a9e75">
      <polygon points="418,28 421,36 429,39 421,42 418,50 415,42 407,39 415,36"/>
    </g>
    <g class="sparkle sparkle-3" fill="#f0b93c">
      <polygon points="404,132 407,139 414,142 407,145 404,152 401,145 394,142 401,139"/>
    </g>
    <g transform="translate(86, 18)">
      <rect x="0" y="0" width="222" height="142" rx="9" fill="#fffdf7" stroke="#3c6655" stroke-width="2.6"/>
      <rect x="0" y="0" width="222" height="28" rx="7" fill="#245746"/>
      <text x="111" y="19" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">対象校 事前分析レポート</text>
      <g class="check-pop check-1">
        <circle cx="28" cy="52" r="10" fill="#2e855e"/>
        <path d="M23 52 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <text x="48" y="56" font-size="11.5" font-weight="800" fill="#1d352e">学校方針・行事予定を整理</text>
      <line class="data-line data-line-1" x1="48" y1="64" x2="196" y2="64" stroke="#cbe2d2" stroke-width="4" stroke-linecap="round"/>
      <g class="check-pop check-2">
        <circle cx="28" cy="86" r="10" fill="#2e855e"/>
        <path d="M23 86 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <text x="48" y="90" font-size="11.5" font-weight="800" fill="#1d352e">過去報告書の成功点抽出</text>
      <line class="data-line data-line-2" x1="48" y1="98" x2="186" y2="98" stroke="#cbe2d2" stroke-width="4" stroke-linecap="round"/>
      <g class="check-pop check-3">
        <circle cx="28" cy="120" r="10" fill="#2e855e"/>
        <path d="M23 120 l3.5 3.5 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <text x="48" y="124" font-size="11.5" font-weight="800" fill="#1d352e">先生への確認リスト確定！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="360" cy="88" r="44" fill="#fffdf7" stroke="#c83e37" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="360" cy="88" r="36" fill="#fef0ec" stroke="#c83e37" stroke-width="2"/>
      <text x="360" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#c83e37">整理完了</text>
      <text x="360" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#9c2c26">CHECK OK!</text>
    </g>
  </svg>`;
}

function rumorMapSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf3f8" stroke="#9ec0d4" stroke-width="2"/>
    <path d="M44 36 L160 26 L300 36 L416 26 L416 146 L300 156 L160 146 L44 156 Z" fill="#fffdf6" stroke="#63879c" stroke-width="2.4"/>
    <path d="M160 26 V146 M300 36 V156" stroke="#cedde6" stroke-width="1.8" stroke-dasharray="5 4"/>
    <path class="data-line data-line-1" d="M84 128 Q166 90 232 96 T372 78" fill="none" stroke="#4b9d93" stroke-width="4.5" stroke-linecap="round"/>
    <circle class="radar-ring" cx="232" cy="96" r="24" fill="none" stroke="#2e855e" stroke-width="2.6"/>
    <circle class="radar-ring radar-ring-2" cx="232" cy="96" r="24" fill="none" stroke="#3b7bb8" stroke-width="2.2"/>
    <rect x="198" y="80" width="68" height="30" rx="6" fill="#245746" stroke="#fffdf7" stroke-width="2"/>
    <text x="232" y="99" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">対象エリア</text>
    <g class="chat-bubble">
      <rect x="46" y="18" width="124" height="36" rx="14" fill="#fffdf7" stroke="#e07a52" stroke-width="2.4"/>
      <polygon points="104,54 118,54 112,64" fill="#fffdf7" stroke="#e07a52" stroke-width="2"/>
      <text x="108" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="#a8431f">「部活が熱い！」</text>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="288" y="16" width="134" height="36" rx="14" fill="#e5f5ec" stroke="#2b7a57" stroke-width="2.4"/>
      <polygon points="326,52 340,52 330,62" fill="#e5f5ec" stroke="#2b7a57" stroke-width="2"/>
      <text x="355" y="38" text-anchor="middle" font-size="12" font-weight="900" fill="#184d36">「等身大の悩み」</text>
    </g>
    <g class="chat-bubble chat-3">
      <rect x="280" y="114" width="142" height="36" rx="14" fill="#fff4d6" stroke="#c89228" stroke-width="2.4"/>
      <text x="351" y="136" text-anchor="middle" font-size="12" font-weight="900" fill="#7c520a">「リアルな空気感」</text>
    </g>
    <g class="pop-badge">
      <rect x="60" y="122" width="120" height="26" rx="13" fill="#2563a8"/>
      <text x="120" y="139" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">リアルな声 GET!</text>
    </g>
  </svg>`;
}

function zoomStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf3f8" stroke="#a6c1d4" stroke-width="2"/>
    <rect x="18" y="138" width="424" height="26" rx="6" fill="#d8c3a3" stroke="#9b7e54" stroke-width="2"/>
    <g transform="translate(88, 16)">
      <rect x="0" y="0" width="236" height="124" rx="10" fill="#243544" stroke="#18242f" stroke-width="2.5"/>
      <rect x="10" y="10" width="216" height="104" rx="5" fill="#182834"/>
      <rect x="16" y="16" width="100" height="92" rx="4" fill="#e9f2f7"/>
      <rect x="120" y="16" width="100" height="92" rx="4" fill="#eaf5ee"/>
      <g class="head-bob">
        <circle cx="66" cy="52" r="17" fill="#f5d2b3" stroke="#29404b" stroke-width="2"/>
        <path d="M49 52 q0-18 17-18 t17 18 q-8-7-17-6 t-17 6z" fill="#515a66" stroke="#29404b" stroke-width="1.8"/>
        <rect x="55" y="51" width="9" height="6" rx="2" fill="none" stroke="#29404b" stroke-width="1.6"/>
        <rect x="68" y="51" width="9" height="6" rx="2" fill="none" stroke="#29404b" stroke-width="1.6"/>
        <path d="M62 61 q4 3 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <path d="M44 74 q22-8 44 0 l6 34 H38 z" fill="#46688a" stroke="#29404b" stroke-width="2"/>
      <rect x="20" y="90" width="48" height="14" rx="3" fill="rgba(24,40,52,0.78)"/>
      <text x="44" y="100" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">担当の先生</text>
      <g class="peer-sway">
        <circle cx="170" cy="52" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M153 52 q0-18 17-18 t17 18 q-8-7-17-6 t-17 6z" fill="#2b4852" stroke="#29404b" stroke-width="1.8"/>
        <circle cx="164" cy="54" r="2.1" fill="#29404b"/>
        <circle cx="176" cy="54" r="2.1" fill="#29404b"/>
        <path d="M166 61 q4 3 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <path d="M148 74 q22-8 44 0 l6 34 H142 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      <rect x="124" y="90" width="44" height="14" rx="3" fill="rgba(24,40,52,0.78)"/>
      <text x="146" y="100" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">班長</text>
      <circle class="v13-blink" cx="24" cy="24" r="4" fill="#34b37e"/>
    </g>
    <g transform="translate(340, 32)">
      <rect x="0" y="0" width="96" height="106" rx="7" fill="#fffdf7" stroke="#5c7b6e" stroke-width="2.2"/>
      <rect x="0" y="0" width="96" height="22" rx="6" fill="#245746"/>
      <text x="48" y="15" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Zoomメモ</text>
      <line class="data-line data-line-1" x1="12" y1="38" x2="82" y2="38" stroke="#476e5e" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="12" y1="54" x2="76" y2="54" stroke="#85a697" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="12" y1="70" x2="84" y2="70" stroke="#85a697" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="12" y1="86" x2="64" y2="86" stroke="#d97a4a" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <g class="chat-bubble">
      <rect x="18" y="24" width="84" height="32" rx="12" fill="#fffdf7" stroke="#3b7bb8" stroke-width="2"/>
      <text x="60" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d3557">条件を確認!</text>
    </g>
  </svg>`;
}

function zoomDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e7f5ee" stroke="#99c6ab" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="56,34 60,43 69,47 60,51 56,60 52,51 43,47 52,43"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="410,36 413,44 421,47 413,50 410,58 407,50 399,47 407,44"/>
    </g>
    <g transform="translate(82, 24)">
      <rect x="0" y="0" width="186" height="128" rx="9" fill="#fffdf7" stroke="#366253" stroke-width="2.4"/>
      <rect x="0" y="0" width="186" height="26" rx="7" fill="#1d3557"/>
      <text x="93" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">打ち合わせ議事録</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="48" r="9" fill="#2e855e"/>
        <path d="M20 48 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="42" y="52" font-size="11" font-weight="800" fill="#1d352e">日程・会場条件を確定</text>
      <g class="check-pop check-2">
        <circle cx="24" cy="78" r="9" fill="#2e855e"/>
        <path d="M20 78 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="42" y="82" font-size="11" font-weight="800" fill="#1d352e">先生との方針すり合わせ</text>
      <g class="check-pop check-3">
        <circle cx="24" cy="108" r="9" fill="#2e855e"/>
        <path d="M20 108 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="42" y="112" font-size="11" font-weight="800" fill="#1d352e">確認メール送信済み</text>
    </g>
    <g transform="translate(296, 44)">
      <g class="chat-bubble">
        <rect x="0" y="0" width="114" height="74" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.6"/>
        <path d="M4 6 L57 44 L110 6" fill="none" stroke="#2563a8" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="98" cy="10" r="14" fill="#2e855e"/>
        <path d="M92 10 l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="290" y="130" width="128" height="26" rx="13" fill="#245746"/>
      <text x="354" y="147" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">認識合わせ完了!</text>
    </g>
  </svg>`;
}

function surveyStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f3f6ec" stroke="#b6c6ad" stroke-width="2"/>
    <g transform="translate(94, 14)">
      <rect x="0" y="0" width="212" height="148" rx="10" fill="#fffdf7" stroke="#4d6e5d" stroke-width="2.4"/>
      <rect x="0" y="0" width="212" height="28" rx="8" fill="#5e4b96"/>
      <text x="106" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">事前アンケート（フォーム作成）</text>
      <circle cx="24" cy="48" r="6" fill="#5e4b96" stroke="#5e4b96" stroke-width="2"/>
      <line class="data-line data-line-1" x1="38" y1="48" x2="176" y2="48" stroke="#3b564a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="70" r="6" fill="#fff" stroke="#7d8f86" stroke-width="2"/>
      <line class="data-line data-line-2" x1="38" y1="70" x2="156" y2="70" stroke="#7d9589" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="24" cy="92" r="6" fill="#fff" stroke="#7d8f86" stroke-width="2"/>
      <line class="data-line data-line-3" x1="38" y1="92" x2="164" y2="92" stroke="#7d9589" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="18" y="108" width="176" height="28" rx="5" fill="#f4f8f3" stroke="#b9ccb8" stroke-width="1.6"/>
      <line class="data-line data-line-4" x1="28" y1="122" x2="136" y2="122" stroke="#99ab9f" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="sticky-note sticky-1">
      <rect x="24" y="34" width="56" height="44" rx="4" fill="#ffe694" stroke="#c8a23c" stroke-width="1.6" transform="rotate(-5 52 56)"/>
      <text x="52" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6b4f0f">5分で</text>
      <text x="52" y="67" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6b4f0f">回答?</text>
    </g>
    <g class="sticky-note sticky-2">
      <rect x="326" y="30" width="106" height="48" rx="6" fill="#e2f2ea" stroke="#4b9d93" stroke-width="1.8" transform="rotate(3 379 54)"/>
      <text x="379" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#184d36">選択式メイン</text>
      <text x="379" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#356654">vs 自由記述多め</text>
    </g>
    <g class="pop-badge">
      <rect x="324" y="108" width="112" height="26" rx="13" fill="#245746"/>
      <text x="380" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">設問を設計中…</text>
    </g>
  </svg>`;
}

function surveyDoneSVG(tone: Tone): string {
  const accent = tone === "good" ? "#245746" : "#b87412";
  const stamp = tone === "good" ? "送付完了!" : "回答待ち…";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${tone === "good" ? "#eaf6ee" : "#fbf6e8"}" stroke="${tone === "good" ? "#9dc8ac" : "#d8bc78"}" stroke-width="2"/>
    <g transform="translate(52, 24)">
      <rect x="0" y="0" width="180" height="128" rx="9" fill="#fffdf7" stroke="#536e61" stroke-width="2.2"/>
      <text x="90" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#245746">生徒アンケート集計イメージ</text>
      <rect class="check-pop check-1" x="20" y="40" width="128" height="16" rx="4" fill="#4b9d93"/>
      <rect class="check-pop check-2" x="20" y="66" width="96" height="16" rx="4" fill="#678cb9"/>
      <rect class="check-pop check-3" x="20" y="92" width="142" height="16" rx="4" fill="#e8a24e"/>
    </g>
    <g transform="translate(268, 36)">
      <g class="chat-bubble">
        <polygon points="0,42 124,6 88,78 58,52 104,20 44,46" fill="#2563a8" stroke="#183d6b" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="58,52 64,74 78,60" fill="#7aa6d8" stroke="#183d6b" stroke-width="1.8"/>
      </g>
    </g>
    <g class="stamp-slam">
      <rect x="278" y="122" width="136" height="30" rx="15" fill="${accent}"/>
      <text x="346" y="141" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff">${stamp}</text>
    </g>
  </svg>`;
}

function boardGameStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf5e6" stroke="#dec293" stroke-width="2"/>
    <path d="M18 18 Q230 34 442 18" fill="none" stroke="#9e7f55" stroke-width="1.6"/>
    <polygon points="56,21 76,23 65,36" fill="#e87a5d"/>
    <polygon points="132,26 152,27 142,40" fill="#f2c14e"/>
    <polygon points="220,28 240,28 230,41" fill="#4b9d93"/>
    <polygon points="308,27 328,26 318,40" fill="#678cb9"/>
    <polygon points="384,23 404,21 394,36" fill="#e87a5d"/>
    <g transform="translate(56, 34)">
      <g class="peer-sway">
        <circle cx="34" cy="28" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 28 q0-20 18-20 t18 20 q-10-8-18-6 t-18 6z" fill="#604231" stroke="#29404b" stroke-width="2"/>
        <path d="M26 28 q3-5 6 0 M38 28 q3-5 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M29 36 q5 6 10 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l6 34 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(196, 26)">
      <g class="peer-sway peer-sway-2">
        <circle cx="34" cy="28" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 28 q0-20 18-20 t18 20 q-10-8-18-6 t-18 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M26 28 q3-5 6 0 M38 28 q3-5 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 36 q6 7 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l6 34 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(336, 34)">
      <g class="peer-sway peer-sway-3">
        <circle cx="34" cy="28" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 28 q0-20 18-20 t18 20 q-10-8-18-6 t-18 6z" fill="#3c3b4f" stroke="#29404b" stroke-width="2"/>
        <path d="M26 28 q3-5 6 0 M38 28 q3-5 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M29 36 q5 6 10 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l6 34 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <rect x="34" y="96" width="392" height="66" rx="12" fill="#d8ae78" stroke="#8c6239" stroke-width="2.5"/>
    <rect x="64" y="104" width="332" height="50" rx="8" fill="#fffdf6" stroke="#2d6652" stroke-width="2.2"/>
    <path d="M84 140 Q138 110 198 138 T324 126" fill="none" stroke="#f0d98b" stroke-width="14" stroke-linecap="round"/>
    <path d="M84 140 Q138 110 198 138 T324 126" fill="none" stroke="#245746" stroke-width="1.8" stroke-dasharray="10 8"/>
    <g class="token-hop">
      <circle cx="116" cy="128" r="7.5" fill="#e05a47" stroke="#fff" stroke-width="2"/>
    </g>
    <g class="token-hop token-2">
      <circle cx="192" cy="136" r="7.5" fill="#2c7be5" stroke="#fff" stroke-width="2"/>
    </g>
    <g class="token-hop token-3">
      <circle cx="272" cy="126" r="7.5" fill="#f0ad4e" stroke="#fff" stroke-width="2"/>
    </g>
    <g transform="translate(352, 129)">
      <g class="board-wheel">
        <circle cx="0" cy="0" r="20" fill="#fffdf7" stroke="#245746" stroke-width="2.5"/>
        <path d="M0 0 L0 -18 A18 18 0 0 1 18 0 Z" fill="#e87a5d"/>
        <path d="M0 0 L18 0 A18 18 0 0 1 0 18 Z" fill="#f2c14e"/>
        <path d="M0 0 L0 18 A18 18 0 0 1 -18 0 Z" fill="#4b9d93"/>
        <path d="M0 0 L-18 0 A18 18 0 0 1 0 -18 Z" fill="#678cb9"/>
        <circle cx="0" cy="0" r="5" fill="#fffdf7" stroke="#245746" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="276" y="10" width="124" height="24" rx="12" fill="#fffdf7" stroke="#d97a4a" stroke-width="2"/>
      <text x="338" y="26" text-anchor="middle" font-size="10" font-weight="900" fill="#b84a27">職業:プログラマー!?</text>
    </g>
  </svg>`;
}

function celebrationSVG(tone: Tone): string {
  const bannerText =
    tone === "bad"
      ? "しっかり休養完了！"
      : tone === "normal"
        ? "いいリフレッシュ！"
        : "リフレッシュ＆結束UP!!";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="v13SunGlow" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#fff8d6"/>
        <stop offset="100%" stop-color="#eaf7ee"/>
      </radialGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13SunGlow)" stroke="#92c2a3" stroke-width="2"/>
    <rect class="confetti" x="48" y="24" width="10" height="6" rx="2" fill="#e87a5d"/>
    <rect class="confetti confetti-2" x="128" y="18" width="10" height="6" rx="2" fill="#f2c14e"/>
    <rect class="confetti confetti-3" x="236" y="16" width="10" height="6" rx="2" fill="#4b9d93"/>
    <rect class="confetti confetti-4" x="332" y="20" width="10" height="6" rx="2" fill="#678cb9"/>
    <rect class="confetti confetti-5" x="404" y="26" width="10" height="6" rx="2" fill="#e87a5d"/>
    <g class="energy-rise">
      <text x="20" y="96" font-size="14" font-weight="900" fill="#2e855e">✦ 回復!</text>
    </g>
    <g class="energy-rise energy-2">
      <text x="372" y="96" font-size="14" font-weight="900" fill="#e07a52">♪ ナイス!</text>
    </g>
    <g transform="translate(104, 62)">
      <g class="cheer-jump">
        <path d="M12 52 L-2 26" stroke="#e8a24e" stroke-width="9" stroke-linecap="round"/>
        <path d="M52 52 L66 26" stroke="#e8a24e" stroke-width="9" stroke-linecap="round"/>
        <circle cx="32" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M13 24 q0-20 19-20 t19 20 q-10-8-19-6 t-19 6z" fill="#604231" stroke="#29404b" stroke-width="2"/>
        <path d="M23 24 q3-5 6 0 M36 24 q3-5 6 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M25 32 q7 9 14 0 Z" fill="#e06b5c" stroke="#29404b" stroke-width="1.8"/>
        <path d="M12 46 q20-8 40 0 l8 58 H4 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(197, 50)">
      <g class="cheer-jump cheer-jump-2">
        <path d="M12 54 L-4 24" stroke="#4b9d93" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M54 54 L70 24" stroke="#4b9d93" stroke-width="9.5" stroke-linecap="round"/>
        <circle cx="33" cy="24" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M13 24 q0-21 20-21 t20 21 q-10-8-20-6 t-20 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M23 24 q3.5-5.5 7 0 M37 24 q3.5-5.5 7 0" fill="none" stroke="#29404b" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M25 32 q8 10 16 0 Z" fill="#e06b5c" stroke="#29404b" stroke-width="1.8"/>
        <path d="M12 48 q21-8 42 0 l8 66 H4 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.3"/>
      </g>
    </g>
    <g transform="translate(292, 62)">
      <g class="cheer-jump cheer-jump-3">
        <path d="M12 52 L-2 26" stroke="#678cb9" stroke-width="9" stroke-linecap="round"/>
        <path d="M52 52 L66 26" stroke="#678cb9" stroke-width="9" stroke-linecap="round"/>
        <circle cx="32" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M13 24 q0-20 19-20 t19 20 q-10-8-19-6 t-19 6z" fill="#3c3b4f" stroke="#29404b" stroke-width="2"/>
        <path d="M23 24 q3-5 6 0 M36 24 q3-5 6 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M25 32 q7 9 14 0 Z" fill="#e06b5c" stroke="#29404b" stroke-width="1.8"/>
        <path d="M12 46 q20-8 40 0 l8 58 H4 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="132" y="12" width="196" height="28" rx="14" fill="#245746" stroke="#f0c95c" stroke-width="2.2"/>
      <text x="230" y="30" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function iceCreamSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fff4f7" stroke="#e4b8c8" stroke-width="2"/>
    <rect x="28" y="132" width="404" height="24" rx="7" fill="#f7e5d2" stroke="#cca987" stroke-width="2"/>
    <g class="sparkle" fill="#ff7aa2">
      <polygon points="54,32 58,40 66,43 58,46 54,54 50,46 42,43 50,40"/>
    </g>
    <g class="sparkle sparkle-2" fill="#46b898">
      <polygon points="404,30 407,38 415,41 407,44 404,52 401,44 393,41 401,38"/>
    </g>
    <g transform="translate(86, 48)">
      <g class="peer-sway">
        <circle cx="34" cy="30" r="20" fill="#f7a8b8" stroke="#8a4c5d" stroke-width="2.2"/>
        <circle cx="20" cy="42" r="16" fill="#fde39d" stroke="#8a6b35" stroke-width="2"/>
        <path d="M10 48 L58 48 L50 86 L18 86 Z" fill="#ff7aa2" stroke="#8a3d55" stroke-width="2.2"/>
        <text x="34" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">31</text>
      </g>
    </g>
    <g transform="translate(194, 16)">
      <g class="token-hop">
        <circle cx="36" cy="22" r="17" fill="#8ce0c4" stroke="#2d6a56" stroke-width="2"/>
        <circle cx="30" cy="19" r="2.3" fill="#4b2e20"/>
        <circle cx="42" cy="24" r="2.3" fill="#4b2e20"/>
        <circle cx="36" cy="44" r="19" fill="#7cd8ba" stroke="#2d6a56" stroke-width="2"/>
        <circle cx="28" cy="42" r="2.4" fill="#4b2e20"/>
        <circle cx="44" cy="47" r="2.4" fill="#4b2e20"/>
        <circle cx="36" cy="68" r="21" fill="#8ce0c4" stroke="#2d6a56" stroke-width="2"/>
        <circle cx="27" cy="66" r="2.5" fill="#4b2e20"/>
        <circle cx="44" cy="70" r="2.5" fill="#4b2e20"/>
        <circle cx="36" cy="60" r="2.2" fill="#4b2e20"/>
        <path d="M14 78 L58 78 L50 116 L22 116 Z" fill="#2d6a56" stroke="#1b4336" stroke-width="2.2"/>
        <text x="36" y="102" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">MINT</text>
      </g>
    </g>
    <g transform="translate(302, 56)">
      <g class="peer-sway peer-sway-2">
        <rect x="6" y="24" width="84" height="52" rx="6" fill="#fffdf8" stroke="#b57a92" stroke-width="2.2"/>
        <path d="M24 24 Q48 0 72 24" fill="none" stroke="#d85b86" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="34" cy="48" r="10" fill="#8ce0c4"/>
        <circle cx="62" cy="48" r="10" fill="#f7a8b8"/>
        <text x="48" y="69" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7c3e55">SHIBUYA</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="284" y="18" width="136" height="26" rx="13" fill="#2d6a56"/>
      <text x="352" y="35" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">チョコミント無限買い!?</text>
    </g>
  </svg>`;
}

function iceCreamDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fff3f7" stroke="#dfa6ba" stroke-width="2"/>
    <rect class="confetti" x="56" y="22" width="10" height="6" rx="2" fill="#ff7aa2"/>
    <rect class="confetti confetti-2" x="150" y="18" width="10" height="6" rx="2" fill="#8ce0c4"/>
    <rect class="confetti confetti-3" x="310" y="18" width="10" height="6" rx="2" fill="#fde39d"/>
    <rect class="confetti confetti-4" x="394" y="24" width="10" height="6" rx="2" fill="#ff7aa2"/>
    <g class="energy-rise">
      <text x="30" y="102" font-size="14" font-weight="900" fill="#d85b86">♥ 甘い癒やし!</text>
    </g>
    <g class="energy-rise energy-2">
      <text x="352" y="102" font-size="14" font-weight="900" fill="#2d6a56">✦ 疲労回復!</text>
    </g>
    <g transform="translate(154, 48)">
      <g class="cheer-jump">
        <circle cx="38" cy="34" r="22" fill="#8ce0c4" stroke="#2d6a56" stroke-width="2.2"/>
        <circle cx="32" cy="30" r="2.5" fill="#4b2e20"/>
        <circle cx="44" cy="36" r="2.5" fill="#4b2e20"/>
        <path d="M16 48 L60 48 L52 96 L24 96 Z" fill="#2d6a56" stroke="#1b4336" stroke-width="2.2"/>
      </g>
      <g transform="translate(76, 0)">
        <g class="cheer-jump cheer-jump-2">
          <circle cx="38" cy="34" r="22" fill="#f7a8b8" stroke="#8a4c5d" stroke-width="2.2"/>
          <path d="M16 48 L60 48 L52 96 L24 96 Z" fill="#ff7aa2" stroke="#8a3d55" stroke-width="2.2"/>
        </g>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="148" y="14" width="164" height="28" rx="14" fill="#d85b86"/>
      <text x="230" y="32" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff">糖分チャージ完了!!</text>
    </g>
  </svg>`;
}

function studyDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf3f8" stroke="#9ec0d4" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="56,36 60,44 68,47 60,50 56,58 52,50 44,47 52,44"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2563a8">
      <polygon points="408,36 411,43 418,46 411,49 408,56 405,49 398,46 405,43"/>
    </g>
    <g transform="translate(74, 24)">
      <path d="M0 16 Q72 4 114 18 L114 132 Q72 120 0 132 Z" fill="#fffdf7" stroke="#365568" stroke-width="2.4"/>
      <path d="M114 18 Q156 4 228 16 L228 132 Q156 120 114 132 Z" fill="#f6f9fb" stroke="#365568" stroke-width="2.4"/>
      <line class="data-line data-line-1" x1="20" y1="44" x2="96" y2="44" stroke="#2563a8" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="20" y1="64" x2="92" y2="64" stroke="#6f90a8" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="20" y1="84" x2="88" y2="84" stroke="#6f90a8" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="132" y1="48" x2="206" y2="48" stroke="#2e855e" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="132" y1="68" x2="196" y2="68" stroke="#6f90a8" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="132" y1="88" x2="202" y2="88" stroke="#6f90a8" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#2563a8">課題完了</text>
      <text x="364" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4475">STUDY UP!</text>
    </g>
  </svg>`;
}

function examForceStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f9f2e6" stroke="#d6b482" stroke-width="2"/>
    <rect x="18" y="132" width="424" height="30" rx="6" fill="#c7ab82" stroke="#856941" stroke-width="2"/>
    <g transform="translate(38, 28)">
      <rect x="0" y="0" width="150" height="104" rx="8" fill="#fffdf7" stroke="#b86b35" stroke-width="2.4"/>
      <rect x="0" y="0" width="150" height="24" rx="6" fill="#b86b35"/>
      <text x="75" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">試験勉強＆提出物</text>
      <line class="data-line data-line-1" x1="16" y1="44" x2="128" y2="44" stroke="#8c7a6b" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="62" x2="110" y2="62" stroke="#8c7a6b" stroke-width="2.8" stroke-linecap="round"/>
      <text x="75" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#b84a27">締切がすぐそこ！</text>
    </g>
    <g transform="translate(272, 28)">
      <rect x="0" y="0" width="150" height="104" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="150" height="24" rx="6" fill="#245746"/>
      <text x="75" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">企画準備スライド</text>
      <rect x="16" y="38" width="118" height="36" rx="4" fill="#e5f2ea" stroke="#89b89c" stroke-width="1.6"/>
      <text x="75" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4a39">試験休みだけど…</text>
      <text x="75" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#466358">今進める？</text>
    </g>
    <g transform="translate(202, 42)">
      <g class="peer-sway">
        <circle cx="28" cy="40" r="28" fill="#fffdf7" stroke="#9e4c1d" stroke-width="3"/>
        <line x1="28" y1="40" x2="28" y2="23" stroke="#9e4c1d" stroke-width="3" stroke-linecap="round"/>
        <line x1="28" y1="40" x2="42" y2="46" stroke="#c83e37" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="28" cy="40" r="3" fill="#9e4c1d"/>
      </g>
    </g>
  </svg>`;
}

function examClearSVG(tone: Tone): string {
  const isGood = tone === "good";
  const stampColor = isGood ? "#c83e37" : "#2c7a57";
  const stampLabel = isGood ? "好調◎" : "単位死守";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isGood ? "#eaf7ee" : "#f2f6ee"}" stroke="#9cc5ab" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="52,32 56,41 65,45 56,49 52,58 48,49 39,45 48,41"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="408,30 411,38 419,41 411,44 408,52 405,44 397,41 405,38"/>
    </g>
    <g transform="translate(88, 18)">
      <rect x="0" y="0" width="194" height="140" rx="8" fill="#fffdf7" stroke="#4c636c" stroke-width="2.4"/>
      <text x="97" y="28" text-anchor="middle" font-size="13" font-weight="900" fill="#1d3557">中間試験＆レポート</text>
      <line x1="20" y1="38" x2="174" y2="38" stroke="#cfd9df" stroke-width="1.8"/>
      <line class="data-line data-line-1" x1="24" y1="58" x2="162" y2="58" stroke="#425d6b" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="24" y1="78" x2="152" y2="78" stroke="#425d6b" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="24" y1="98" x2="144" y2="98" stroke="#425d6b" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="24" y1="118" x2="164" y2="118" stroke="#2e855e" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <g class="stamp-slam">
      <circle cx="348" cy="88" r="44" fill="#fffdf7" stroke="${stampColor}" stroke-width="4.2" stroke-dasharray="6 3"/>
      <circle cx="348" cy="88" r="36" fill="${isGood ? "#fef0ec" : "#e8f5ec"}" stroke="${stampColor}" stroke-width="2"/>
      <text x="348" y="84" text-anchor="middle" font-size="15.5" font-weight="900" fill="${stampColor}">${stampLabel}</text>
      <text x="348" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="${stampColor}">CLEAR!</text>
    </g>
  </svg>`;
}

function examPanicSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf0eb" stroke="#dba28e" stroke-width="2"/>
    <g transform="translate(88, 22)">
      <rect x="0" y="0" width="190" height="132" rx="8" fill="#fffdf7" stroke="#8c4a35" stroke-width="2.4"/>
      <rect x="0" y="0" width="190" height="26" rx="6" fill="#a83d24"/>
      <text x="95" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">ピンチ発生…</text>
      <line x1="20" y1="48" x2="160" y2="48" stroke="#c9a599" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="68" x2="124" y2="68" stroke="#c9a599" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="88" x2="94" y2="88" stroke="#c9a599" stroke-width="3" stroke-linecap="round"/>
      <path d="M126 84 l28 28 M154 84 l-28 28" stroke="#c83e37" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(308, 36)">
      <g class="peer-sway">
        <circle cx="48" cy="48" r="34" fill="#f6d3b4" stroke="#29404b" stroke-width="2.4"/>
        <path d="M16 44 q-2-30 32-30 t32 30 q-12-12-26-10 t-38 10z" fill="#2b4852" stroke="#29404b" stroke-width="2.2"/>
        <path d="M32 48 l12 4 M64 48 l-12 4" stroke="#29404b" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M38 66 q10-7 20 0" fill="none" stroke="#29404b" stroke-width="2.4" stroke-linecap="round"/>
        <path class="confetti" d="M84 28 q6 10 0 16 q-6-6 0-16z" fill="#5aa9d6"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="292" y="128" width="128" height="26" rx="13" fill="#b83b24"/>
      <text x="356" y="145" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">立て直しが必要！</text>
    </g>
  </svg>`;
}

function coldRestSVG(tone: Tone): string {
  const recovered = tone === "good";
  if (recovered) {
    return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf7f0" stroke="#9ec9ae" stroke-width="2"/>
    <g transform="translate(26, 18)">
      <rect x="0" y="0" width="92" height="62" rx="6" fill="#fff9dc" stroke="#8aa892" stroke-width="2"/>
      <line x1="46" y1="0" x2="46" y2="62" stroke="#8aa892" stroke-width="1.6"/>
      <line x1="0" y1="31" x2="92" y2="31" stroke="#8aa892" stroke-width="1.6"/>
      <circle cx="70" cy="18" r="9" fill="#f7c948"/>
    </g>
    <rect x="36" y="114" width="240" height="42" rx="12" fill="#d9eaf7" stroke="#6d92b0" stroke-width="2.2"/>
    <g transform="translate(114, 48)">
      <g class="head-bob">
        <circle cx="42" cy="30" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M20 28 q0-20 22-20 t22 20 q-10-8-22-6 t-22 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M32 30 q3-4 6 0 M46 30 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M35 39 q7 5 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <path d="M20 54 q22-8 44 0 l5 28 H15 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
    </g>
    <g transform="translate(310, 96)">
      <rect x="0" y="20" width="112" height="38" rx="6" fill="#d9c29c" stroke="#997b4f" stroke-width="2"/>
      <rect x="18" y="-2" width="32" height="24" rx="5" fill="#fffdf7" stroke="#5c7d6e" stroke-width="2"/>
      <path class="energy-rise" d="M28 -8 q-4-7 0-14 M38 -6 q-4-7 0-14" fill="none" stroke="#8eb39e" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="78" cy="10" r="11" fill="#e06253" stroke="#8c2e23" stroke-width="2"/>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="212,26 215,33 222,36 215,39 212,46 209,39 202,36 209,33"/>
    </g>
    <g class="pop-badge">
      <rect x="234" y="20" width="194" height="30" rx="15" fill="#245746"/>
      <text x="331" y="39" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">しっかり休んで体調回復！</text>
    </g>
  </svg>`;
  }
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f6eff4" stroke="#cab4c6" stroke-width="2"/>
    <rect x="34" y="96" width="268" height="58" rx="14" fill="#d4e5f2" stroke="#6286a3" stroke-width="2.4"/>
    <rect x="34" y="106" width="268" height="48" rx="10" fill="#e6f1fa" stroke="#7da0bc" stroke-width="2"/>
    <rect x="48" y="76" width="66" height="28" rx="10" fill="#fffdf7" stroke="#859eb3" stroke-width="2"/>
    <g class="head-bob">
      <circle cx="82" cy="76" r="22" fill="#f2cbb0" stroke="#29404b" stroke-width="2.2"/>
      <path d="M60 74 q0-20 22-20 t22 20 q-10-8-22-6 t-22 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
      <rect x="68" y="62" width="28" height="9" rx="3" fill="#b8e2f8" stroke="#5b9cc2" stroke-width="1.4"/>
      <path d="M70 79 h8 M86 79 h8" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M77 88 q5-3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g transform="translate(322, 92)">
      <rect x="0" y="24" width="102" height="38" rx="6" fill="#d9c29c" stroke="#997b4f" stroke-width="2"/>
      <rect x="14" y="2" width="32" height="24" rx="5" fill="#fffdf7" stroke="#5c7d6e" stroke-width="2"/>
      <path class="energy-rise" d="M24 -4 q-4-8 0-16 M34 -2 q-4-8 0-16" fill="none" stroke="#9ab5a8" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="72" cy="14" r="12" fill="#e06253" stroke="#8c2e23" stroke-width="2"/>
      <path d="M72 2 q4-6 10-4" fill="none" stroke="#46854d" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g class="chat-bubble">
      <rect x="174" y="22" width="186" height="44" rx="14" fill="#fffdf7" stroke="#4b9d93" stroke-width="2.4"/>
      <polygon points="218,66 232,66 222,76" fill="#fffdf7" stroke="#4b9d93" stroke-width="2"/>
      <text x="267" y="42" text-anchor="middle" font-size="11.5" font-weight="900" fill="#184d36">「ここは任せて休んで！」</text>
      <text x="267" y="57" text-anchor="middle" font-size="9.5" font-weight="700" fill="#49685d">班員たちからのフォロー</text>
    </g>
  </svg>`;
}

function surveyAnalysisStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf5f0" stroke="#a6c7b4" stroke-width="2"/>
    <g transform="translate(26, 18)">
      <rect x="0" y="0" width="236" height="140" rx="9" fill="#fffdf7" stroke="#3f6957" stroke-width="2.4"/>
      <rect x="0" y="0" width="236" height="26" rx="7" fill="#245746"/>
      <text x="118" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">事前アンケート集計シート</text>
      <rect class="check-pop check-1" x="18" y="40" width="164" height="16" rx="4" fill="#4b9d93"/>
      <text x="26" y="52" font-size="9.5" font-weight="800" fill="#fff">勉強法・日常の悩み</text>
      <rect class="check-pop check-2" x="18" y="66" width="128" height="16" rx="4" fill="#678cb9"/>
      <text x="26" y="78" font-size="9.5" font-weight="800" fill="#fff">部活との両立</text>
      <rect class="check-pop check-3" x="18" y="92" width="102" height="16" rx="4" fill="#e8a24e"/>
      <text x="26" y="104" font-size="9.5" font-weight="800" fill="#fff">大学生活の本音</text>
      <line class="data-line data-line-4" x1="18" y1="124" x2="214" y2="124" stroke="#c8d8ce" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g transform="translate(286, 22)">
      <g class="sticky-note sticky-1">
        <rect x="0" y="0" width="144" height="44" rx="6" fill="#ffe694" stroke="#c8a23c" stroke-width="1.8"/>
        <text x="72" y="19" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6b4f0f">自由記述のひとこと</text>
        <text x="72" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#826114">「本音がたくさん！」</text>
      </g>
    </g>
    <g transform="translate(292, 80)">
      <g class="scan-glass">
        <circle cx="32" cy="28" r="22" fill="#c7eee266" stroke="#1e4d3d" stroke-width="4"/>
        <line x1="48" y1="44" x2="68" y2="62" stroke="#7d5232" stroke-width="6.5" stroke-linecap="round"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="330" y="132" width="106" height="24" rx="12" fill="#2563a8"/>
      <text x="383" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">傾向を読み解く…</text>
    </g>
  </svg>`;
}

function conceptStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f3f6ee" stroke="#b6c9b2" stroke-width="2"/>
    <rect x="38" y="16" width="384" height="106" rx="9" fill="#fffdf7" stroke="#456b5a" stroke-width="2.6"/>
    <rect x="38" y="16" width="384" height="24" rx="7" fill="#245746"/>
    <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">企画コンセプト会議 · 3つの方向</text>
    <g transform="translate(56, 52)">
      <g class="sticky-note sticky-1">
        <rect x="0" y="0" width="104" height="54" rx="6" fill="#fad6ca" stroke="#c47e67" stroke-width="2"/>
        <text x="52" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#7c3a25">東大の魅力</text>
        <text x="52" y="41" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a4b32">まっすぐ伝える</text>
      </g>
    </g>
    <g transform="translate(178, 52)">
      <g class="sticky-note sticky-2">
        <rect x="0" y="0" width="104" height="54" rx="6" fill="#c9e8ec" stroke="#5e9ca6" stroke-width="2"/>
        <text x="52" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#23545e">日常の悩み</text>
        <text x="52" y="41" text-anchor="middle" font-size="9.5" font-weight="700" fill="#326c78">寄り添う相談軸</text>
      </g>
    </g>
    <g transform="translate(300, 52)">
      <g class="sticky-note sticky-3">
        <rect x="0" y="0" width="104" height="54" rx="6" fill="#ffe694" stroke="#c8a23c" stroke-width="2"/>
        <text x="52" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#6b4f0f">進路の選択肢</text>
        <text x="52" y="41" text-anchor="middle" font-size="9.5" font-weight="700" fill="#826114">両立する折衷軸</text>
      </g>
    </g>
    <g transform="translate(116, 128)">
      <g class="peer-sway">
        <circle cx="24" cy="14" r="13" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 14 q0-13 13-13 t13 13" fill="#2b4852" stroke="#29404b" stroke-width="1.8"/>
        <rect x="8" y="28" width="32" height="14" rx="6" fill="#4b9d93" stroke="#29404b" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(302, 128)">
      <g class="peer-sway peer-sway-2">
        <circle cx="24" cy="14" r="13" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 14 q0-13 13-13 t13 13" fill="#604231" stroke="#29404b" stroke-width="1.8"/>
        <rect x="8" y="28" width="32" height="14" rx="6" fill="#e8a24e" stroke="#29404b" stroke-width="1.8"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="172" y="136" width="116" height="24" rx="12" fill="#1d3557"/>
      <text x="230" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">どの軸で行く？</text>
    </g>
  </svg>`;
}

function conceptDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf6ee" stroke="#96c3a6" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="52,32 56,41 65,45 56,49 52,58 48,49 39,45 48,41"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="410,32 413,40 421,43 413,46 410,54 407,46 399,43 407,40"/>
    </g>
    <g transform="translate(76, 22)">
      <rect x="0" y="0" width="218" height="132" rx="10" fill="#fffdf7" stroke="#245746" stroke-width="2.6"/>
      <rect x="0" y="0" width="218" height="28" rx="8" fill="#245746"/>
      <text x="109" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">企画コンセプト決定シート</text>
      <text x="109" y="64" text-anchor="middle" font-size="13.5" font-weight="900" fill="#184d36">届けたい軸が1行に集約！</text>
      <line class="data-line data-line-1" x1="26" y1="84" x2="192" y2="84" stroke="#4b9d93" stroke-width="4" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="40" y1="104" x2="178" y2="104" stroke="#a6cbb8" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <g class="stamp-slam">
      <circle cx="356" cy="88" r="44" fill="#fffdf7" stroke="#c83e37" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="356" cy="88" r="36" fill="#fef0ec" stroke="#c83e37" stroke-width="2"/>
      <text x="356" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#c83e37">軸決定!</text>
      <text x="356" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9c2c26">CONCEPT OK</text>
    </g>
  </svg>`;
}

function walkHomeStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13SunsetSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f7c89c"/>
        <stop offset="65%" stop-color="#fce5c0"/>
        <stop offset="100%" stop-color="#e5efe0"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13SunsetSky)" stroke="#d9aa7e" stroke-width="2"/>
    <circle cx="378" cy="48" r="24" fill="#fff3c4" opacity="0.9"/>
    <rect x="4" y="122" width="452" height="50" rx="8" fill="#d9cab8"/>
    <line x1="16" y1="122" x2="444" y2="122" stroke="#a68d74" stroke-width="2"/>
    <g transform="translate(52, 42)">
      <rect x="14" y="44" width="10" height="42" fill="#8b6647"/>
      <circle cx="19" cy="36" r="22" fill="#639666"/>
    </g>
    <g transform="translate(384, 52)">
      <rect x="14" y="34" width="10" height="40" fill="#8b6647"/>
      <circle cx="19" cy="28" r="20" fill="#598a5e"/>
    </g>
    <g transform="translate(154, 46)">
      <g class="peer-sway">
        <circle cx="28" cy="26" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M10 26 q0-18 18-18 t18 18 q-10-8-18-6 t-18 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="22" cy="28" r="2.2" fill="#29404b"/>
        <circle cx="34" cy="28" r="2.2" fill="#29404b"/>
        <path d="M24 35 q4 3 8 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M10 48 q18-8 36 0 l6 46 H4 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(242, 48)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="26" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M10 28 q-2-20 18-20 t18 20 q-8-7-18-6 t-18 6z" fill="#5c3d2e" stroke="#29404b" stroke-width="2"/>
        <circle cx="22" cy="28" r="2.2" fill="#29404b"/>
        <circle cx="34" cy="28" r="2.2" fill="#29404b"/>
        <path d="M24 35 q4 4 8 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="17" cy="32" rx="3.5" ry="2" fill="#e9988566"/>
        <ellipse cx="39" cy="32" rx="3.5" ry="2" fill="#e9988566"/>
        <path d="M10 48 q18-8 36 0 l6 44 H4 z" fill="#e08963" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="164" y="14" width="136" height="28" rx="14" fill="#fffdf7" stroke="#d97a4a" stroke-width="2"/>
      <text x="232" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#9c4221">夕方の帰り道…</text>
    </g>
  </svg>`;
}

function romanceDinnerDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fff4ee" stroke="#e3b19c" stroke-width="2"/>
    <g class="sparkle" fill="#e87a8a">
      <polygon points="62,36 66,44 74,47 66,50 62,58 58,50 50,47 58,44"/>
    </g>
    <g class="sparkle sparkle-2" fill="#f0b93c">
      <polygon points="396,34 399,42 407,45 399,48 396,56 393,48 385,45 393,42"/>
    </g>
    <g class="energy-rise">
      <text x="218" y="64" text-anchor="middle" font-size="18" font-weight="900" fill="#e06678">♥</text>
    </g>
    <rect x="86" y="106" width="288" height="44" rx="10" fill="#d9b48f" stroke="#8f653f" stroke-width="2.4"/>
    <g transform="translate(126, 46)">
      <g class="head-bob">
        <circle cx="26" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M8 24 q0-18 18-18 t18 18 q-10-8-18-6 t-18 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M18 24 q3-4 6 0 M29 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M21 32 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M8 46 q18-8 36 0 l4 18 H4 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
    </g>
    <g transform="translate(282, 46)">
      <g class="head-bob">
        <circle cx="26" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M8 26 q-2-20 18-20 t18 20 q-8-7-18-6 t-18 6z" fill="#5c3d2e" stroke="#29404b" stroke-width="2"/>
        <path d="M18 24 q3-4 6 0 M29 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M21 32 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M8 46 q18-8 36 0 l4 18 H4 z" fill="#e08963" stroke="#29404b" stroke-width="2"/>
    </g>
    <ellipse cx="182" cy="124" rx="26" ry="10" fill="#fffdf7" stroke="#c89a70" stroke-width="2"/>
    <ellipse cx="278" cy="124" rx="26" ry="10" fill="#fffdf7" stroke="#c89a70" stroke-width="2"/>
    <g class="pop-badge">
      <rect x="148" y="14" width="164" height="26" rx="13" fill="#d96b7c"/>
      <text x="230" y="31" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">距離がぐっと縮まった</text>
    </g>
  </svg>`;
}

function clubChatStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f8f5ea" stroke="#d4c59e" stroke-width="2"/>
    <rect x="28" y="128" width="404" height="30" rx="6" fill="#dfcea9" stroke="#9e8355" stroke-width="2"/>
    <g transform="translate(62, 54)">
      <rect x="6" y="54" width="44" height="32" rx="4" fill="#8b6948" stroke="#5c4228" stroke-width="2"/>
      <g class="peer-sway">
        <circle cx="28" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 24 q0-17 17-17 t17 17" fill="#604231" stroke="#29404b" stroke-width="1.8"/>
        <path d="M21 24 q3-4 6 0 M31 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 44 q16-6 32 0 l4 24 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(202, 46)">
      <rect x="6" y="60" width="44" height="32" rx="4" fill="#8b6948" stroke="#5c4228" stroke-width="2"/>
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M10 24 q0-18 18-18 t18 18" fill="#2b4852" stroke="#29404b" stroke-width="1.8"/>
        <path d="M21 24 q3-4 6 0 M31 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 46 q16-6 32 0 l4 26 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(342, 54)">
      <rect x="6" y="54" width="44" height="32" rx="4" fill="#8b6948" stroke="#5c4228" stroke-width="2"/>
      <g class="peer-sway peer-sway-3">
        <circle cx="28" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 24 q0-17 17-17 t17 17" fill="#3c3b4f" stroke="#29404b" stroke-width="1.8"/>
        <path d="M21 24 q3-4 6 0 M31 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 44 q16-6 32 0 l4 24 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="116" y="14" width="228" height="30" rx="15" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <text x="230" y="33" text-anchor="middle" font-size="11.5" font-weight="900" fill="#184d36">部室のイスを囲んで新入生歓迎！</text>
    </g>
  </svg>`;
}

function wikiReadStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef4f8" stroke="#a6bfd0" stroke-width="2"/>
    <g transform="translate(56, 20)">
      <rect x="0" y="0" width="244" height="132" rx="10" fill="#253645" stroke="#17242e" stroke-width="2.4"/>
      <rect x="10" y="10" width="224" height="112" rx="5" fill="#fffdf7"/>
      <rect x="10" y="10" width="224" height="24" rx="4" fill="#2563a8"/>
      <text x="122" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">FairWind Wiki · 先輩の体験記</text>
      <line class="data-line data-line-1" x1="24" y1="50" x2="210" y2="50" stroke="#3b5a75" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="24" y1="68" x2="196" y2="68" stroke="#7d9cb5" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="24" y1="86" x2="204" y2="86" stroke="#7d9cb5" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="24" y1="104" x2="174" y2="104" stroke="#e07a52" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <g transform="translate(324, 34)">
      <g class="sticky-note sticky-1">
        <rect x="0" y="0" width="106" height="52" rx="6" fill="#ffe694" stroke="#c8a23c" stroke-width="1.8"/>
        <text x="53" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6b4f0f">過去の記録</text>
        <text x="53" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#826114">面白くて止まらない</text>
      </g>
    </g>
    <g transform="translate(342, 106)">
      <rect x="0" y="12" width="44" height="32" rx="6" fill="#fffdf7" stroke="#5c7d6e" stroke-width="2.2"/>
      <path d="M44 18 q10 0 10 9 t-10 9" fill="none" stroke="#5c7d6e" stroke-width="2.2"/>
      <path class="energy-rise" d="M16 4 q-4-8 0-14 M28 6 q-4-8 0-14" fill="none" stroke="#85a697" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function wikiReadDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f5f0" stroke="#96c3b0" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="56,34 60,42 68,45 60,48 56,56 52,48 44,45 52,42"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2563a8">
      <polygon points="406,34 409,42 417,45 409,48 406,56 403,48 395,45 403,42"/>
    </g>
    <g transform="translate(96, 22)">
      <rect x="0" y="0" width="268" height="132" rx="10" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="268" height="28" rx="8" fill="#2563a8"/>
      <text x="134" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">先輩の一言メモを発見！</text>
      <text x="134" y="68" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1d3557">体験記と振り返りからヒント獲得</text>
      <rect class="check-pop check-1" x="34" y="88" width="200" height="26" rx="13" fill="#e5f3e9" stroke="#2e855e" stroke-width="1.8"/>
      <text x="134" y="105" text-anchor="middle" font-size="11" font-weight="800" fill="#184d36">リフレッシュ＋企画の種 GET!</text>
    </g>
  </svg>`;
}

function contentMakeStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef6ee" stroke="#acc9ae" stroke-width="2"/>
    <rect x="20" y="128" width="420" height="32" rx="6" fill="#d9c19c" stroke="#96774d" stroke-width="2"/>
    <g transform="translate(44, 26)">
      <rect x="0" y="0" width="166" height="104" rx="8" fill="#283c48" stroke="#182730" stroke-width="2.2"/>
      <rect x="8" y="8" width="150" height="88" rx="4" fill="#fffdf7"/>
      <rect x="8" y="8" width="150" height="20" rx="3" fill="#245746"/>
      <text x="83" y="21" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">スライド・企画資料</text>
      <line class="data-line data-line-1" x1="20" y1="44" x2="140" y2="44" stroke="#4b9d93" stroke-width="3.5" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="20" y1="62" x2="128" y2="62" stroke="#85a697" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="20" y1="80" x2="136" y2="80" stroke="#e8a24e" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g transform="translate(232, 24)">
      <rect x="0" y="0" width="184" height="106" rx="8" fill="#fffdf7" stroke="#5a7c6c" stroke-width="2.2"/>
      <text x="92" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#245746">制作ボード</text>
      <g class="sticky-note sticky-1">
        <rect x="14" y="30" width="72" height="30" rx="4" fill="#ffe694" stroke="#c8a23c" stroke-width="1.5"/>
        <text x="50" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6b4f0f">構成づくり</text>
      </g>
      <g class="sticky-note sticky-2">
        <rect x="98" y="30" width="72" height="30" rx="4" fill="#c9e8ec" stroke="#5e9ca6" stroke-width="1.5"/>
        <text x="134" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#23545e">役割分担</text>
      </g>
      <g class="sticky-note sticky-3">
        <rect x="44" y="68" width="96" height="28" rx="4" fill="#fad6ca" stroke="#c47e67" stroke-width="1.5"/>
        <text x="92" y="86" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3a25">高校生目線で!</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="158" y="134" width="144" height="24" rx="12" fill="#245746"/>
      <text x="230" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">コンテンツ制作中…</text>
    </g>
  </svg>`;
}

function contentMakeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#96c3a8" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="52,32 56,41 65,45 56,49 52,58 48,49 39,45 48,41"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="410,32 413,40 421,43 413,46 410,54 407,46 399,43 407,40"/>
    </g>
    <g transform="translate(82, 22)">
      <rect x="14" y="8" width="196" height="126" rx="8" fill="#e5efe8" stroke="#6c927d" stroke-width="2"/>
      <rect x="0" y="0" width="196" height="126" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="196" height="26" rx="6" fill="#245746"/>
      <text x="98" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">コンテンツ初稿セット</text>
      <g class="check-pop check-1">
        <circle cx="26" cy="48" r="9" fill="#2e855e"/>
        <path d="M22 48 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="52" font-size="11" font-weight="800" fill="#1d352e">メイン構成を立ち上げ</text>
      <g class="check-pop check-2">
        <circle cx="26" cy="78" r="9" fill="#2e855e"/>
        <path d="M22 78 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="82" font-size="11" font-weight="800" fill="#1d352e">担当と段取りを整理</text>
      <g class="check-pop check-3">
        <circle cx="26" cy="108" r="9" fill="#2e855e"/>
        <path d="M22 108 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="112" font-size="11" font-weight="800" fill="#1d352e">資料づくりが前進！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="354" cy="88" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="354" cy="88" r="34" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="354" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#2563a8">制作前進</text>
      <text x="354" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4475">DRAFT OK!</text>
    </g>
  </svg>`;
}

function jointMeetingStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f2f6fa" stroke="#a6bfd6" stroke-width="2"/>
    <rect x="42" y="118" width="376" height="36" rx="10" fill="#d9c09b" stroke="#947448" stroke-width="2.2"/>
    <g transform="translate(64, 52)">
      <g class="peer-sway">
        <circle cx="26" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M10 22 q0-16 16-16 t16 16" fill="#2b4852" stroke="#29404b" stroke-width="1.8"/>
        <path d="M10 42 q16-6 32 0 l4 24 H6 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(154, 48)">
      <g class="peer-sway peer-sway-2">
        <circle cx="26" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M10 22 q0-16 16-16 t16 16" fill="#604231" stroke="#29404b" stroke-width="1.8"/>
        <path d="M10 42 q16-6 32 0 l4 28 H6 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(254, 48)">
      <g class="peer-sway peer-sway-3">
        <circle cx="26" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M10 22 q0-16 16-16 t16 16" fill="#3c3b4f" stroke="#29404b" stroke-width="1.8"/>
        <path d="M10 42 q16-6 32 0 l4 28 H6 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(344, 52)">
      <g class="peer-sway">
        <circle cx="26" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M10 22 q0-16 16-16 t16 16" fill="#4f372d" stroke="#29404b" stroke-width="1.8"/>
        <path d="M10 42 q16-6 32 0 l4 24 H6 z" fill="#d97a5b" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="46" y="14" width="154" height="30" rx="14" fill="#fffdf7" stroke="#245746" stroke-width="2"/>
      <text x="123" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="#184d36">「うちの班の工夫はね」</text>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="256" y="14" width="158" height="30" rx="14" fill="#e9f2fb" stroke="#2563a8" stroke-width="2"/>
      <text x="335" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="#1d3557">「それ真似したい！」</text>
    </g>
  </svg>`;
}

function jointMeetingDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf6f2" stroke="#95c5b4" stroke-width="2"/>
    <rect class="confetti" x="56" y="22" width="10" height="6" rx="2" fill="#4b9d93"/>
    <rect class="confetti confetti-2" x="150" y="18" width="10" height="6" rx="2" fill="#678cb9"/>
    <rect class="confetti confetti-3" x="308" y="18" width="10" height="6" rx="2" fill="#f2c14e"/>
    <rect class="confetti confetti-4" x="394" y="24" width="10" height="6" rx="2" fill="#e87a5d"/>
    <g transform="translate(96, 46)">
      <circle cx="64" cy="48" r="38" fill="#e5f4ec" stroke="#2e855e" stroke-width="2.6"/>
      <text x="64" y="52" text-anchor="middle" font-size="12" font-weight="900" fill="#184d36">自班</text>
      <circle cx="204" cy="48" r="38" fill="#e9f1fb" stroke="#2563a8" stroke-width="2.6"/>
      <text x="204" y="52" text-anchor="middle" font-size="12" font-weight="900" fill="#1d3557">他班</text>
      <line class="data-line data-line-1" x1="102" y1="40" x2="166" y2="40" stroke="#e07a52" stroke-width="4" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="166" y1="56" x2="102" y2="56" stroke="#2e855e" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="pop-badge">
      <rect x="136" y="14" width="188" height="28" rx="14" fill="#245746"/>
      <text x="230" y="32" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">合同班会でアイデア交換!</text>
    </g>
  </svg>`;
}

function clubChairStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13WindowSunset" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f9c78c"/>
        <stop offset="100%" stop-color="#fce5be"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f1e3" stroke="#d4bc94" stroke-width="2"/>
    <rect x="284" y="18" width="144" height="86" rx="6" fill="url(#v13WindowSunset)" stroke="#8c6c4a" stroke-width="2.4"/>
    <line x1="356" y1="18" x2="356" y2="104" stroke="#8c6c4a" stroke-width="2"/>
    <line x1="284" y1="61" x2="428" y2="61" stroke="#8c6c4a" stroke-width="2"/>
    <g transform="translate(84, 46)">
      <rect x="12" y="34" width="12" height="72" rx="4" fill="#7c5b3b" stroke="#4f3720" stroke-width="2"/>
      <rect x="12" y="76" width="66" height="12" rx="4" fill="#8b6948" stroke="#4f3720" stroke-width="2"/>
      <line x1="68" y1="88" x2="68" y2="112" stroke="#4f3720" stroke-width="5" stroke-linecap="round"/>
      <line x1="20" y1="88" x2="20" y2="112" stroke="#4f3720" stroke-width="5" stroke-linecap="round"/>
      <g class="head-bob">
        <circle cx="44" cy="36" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M25 36 q0-19 19-19 t19 19 q-10-8-19-6 t-19 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M35 38 h7 M49 38 h7" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M40 46 q4 3 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <path d="M26 56 q18-6 36 0 l6 22 H22 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
    </g>
    <g class="energy-rise">
      <text x="164" y="66" font-size="15" font-weight="900" fill="#6b5c4d">Zzz…</text>
    </g>
    <g class="chat-bubble">
      <rect x="228" y="114" width="184" height="36" rx="14" fill="#fffdf7" stroke="#c88a4b" stroke-width="2"/>
      <text x="320" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c4b18">ちょっとだけ仮眠タイム…</text>
    </g>
  </svg>`;
}

function mediationStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f8f2ec" stroke="#d4b8a1" stroke-width="2"/>
    <g transform="translate(48, 50)">
      <g class="peer-sway">
        <circle cx="28" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M10 24 q0-18 18-18 t18 18" fill="#5c3d2e" stroke="#29404b" stroke-width="2"/>
        <path d="M20 22 l6 3 M36 22 l-6 3" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M10 46 q18-8 36 0 l6 46 H4 z" fill="#e08963" stroke="#29404b" stroke-width="2.2"/>
        <text x="28" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c3a25">統括</text>
      </g>
    </g>
    <g transform="translate(202, 42)">
      <g class="head-bob">
        <circle cx="28" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M9 24 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="22" cy="26" r="2.2" fill="#29404b"/>
        <circle cx="34" cy="26" r="2.2" fill="#29404b"/>
        <path d="M23 34 q5 2 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M10 48 q18-8 36 0 l6 50 H4 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
      <text x="28" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#184d36">班長</text>
    </g>
    <g transform="translate(356, 50)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M10 24 q0-18 18-18 t18 18" fill="#3c3b4f" stroke="#29404b" stroke-width="2"/>
        <path d="M20 22 l6 3 M36 22 l-6 3" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M10 46 q18-8 36 0 l6 46 H4 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
        <text x="28" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d3557">コン担</text>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="26" y="14" width="142" height="28" rx="12" fill="#fffdf7" stroke="#c8724e" stroke-width="2"/>
      <text x="97" y="32" text-anchor="middle" font-size="10.5" font-weight="800" fill="#8c3b1e">「全体の狙いは…」</text>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="292" y="14" width="142" height="28" rx="12" fill="#fffdf7" stroke="#4f74a3" stroke-width="2"/>
      <text x="363" y="32" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d3557">「資料の構成は…」</text>
    </g>
  </svg>`;
}

function mediationDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f6ee" stroke="#95c5a7" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="56,34 60,42 68,45 60,48 56,56 52,48 44,45 52,42"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="404,34 407,42 415,45 407,48 404,56 401,48 393,45 401,42"/>
    </g>
    <g transform="translate(82, 24)">
      <rect x="0" y="0" width="206" height="128" rx="10" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="206" height="26" rx="8" fill="#245746"/>
      <text x="103" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">統括 × コン担 すり合わせ完了</text>
      <text x="103" y="64" text-anchor="middle" font-size="12.5" font-weight="900" fill="#184d36">共通のゴールで合意！</text>
      <line class="data-line data-line-1" x1="28" y1="84" x2="178" y2="84" stroke="#4b9d93" stroke-width="3.6" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="42" y1="104" x2="164" y2="104" stroke="#9ec7ac" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="stamp-slam">
      <circle cx="354" cy="88" r="42" fill="#fffdf7" stroke="#2e855e" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="354" cy="88" r="34" fill="#e8f6ee" stroke="#2e855e" stroke-width="2"/>
      <text x="354" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#2e855e">認識一致</text>
      <text x="354" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#184d36">TEAM SYNC</text>
    </g>
  </svg>`;
}

function sendaiTripStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f3fa" stroke="#98bdd6" stroke-width="2"/>
    <rect x="4" y="102" width="452" height="70" rx="8" fill="#8cc2e0"/>
    <path d="M12 126 Q70 118 128 126 T244 126 T360 126 T448 126" fill="none" stroke="#d8effa" stroke-width="2.5"/>
    <rect x="4" y="96" width="452" height="12" fill="#6d827a"/>
    <g transform="translate(52, 46)">
      <g class="token-hop">
        <rect x="0" y="6" width="232" height="44" rx="10" fill="#fffdf7" stroke="#29404b" stroke-width="2.4"/>
        <rect x="0" y="34" width="232" height="10" fill="#2563a8"/>
        <rect x="16" y="14" width="34" height="16" rx="3" fill="#b8dff5" stroke="#29404b" stroke-width="1.5"/>
        <rect x="62" y="14" width="34" height="16" rx="3" fill="#b8dff5" stroke="#29404b" stroke-width="1.5"/>
        <rect x="108" y="14" width="34" height="16" rx="3" fill="#b8dff5" stroke="#29404b" stroke-width="1.5"/>
        <rect x="154" y="14" width="34" height="16" rx="3" fill="#b8dff5" stroke="#29404b" stroke-width="1.5"/>
        <rect x="200" y="14" width="20" height="16" rx="3" fill="#b8dff5" stroke="#29404b" stroke-width="1.5"/>
      </g>
    </g>
    <g transform="translate(318, 22)">
      <rect x="0" y="0" width="112" height="44" rx="7" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <text x="56" y="20" text-anchor="middle" font-size="11.5" font-weight="900" fill="#184d36">常磐線 → 仙台</text>
      <text x="56" y="35" text-anchor="middle" font-size="9.5" font-weight="700" fill="#49685d">電車大回りの旅!</text>
    </g>
    <g class="pop-badge">
      <rect x="150" y="136" width="160" height="26" rx="13" fill="#1d3557"/>
      <text x="230" y="153" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">海沿いを走ってリフレッシュ!</text>
    </g>
  </svg>`;
}

function sendaiTripDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fff7ea" stroke="#dfb984" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="56,34 60,42 68,45 60,48 56,56 52,48 44,45 52,42"/>
    </g>
    <g class="sparkle sparkle-2" fill="#e06652">
      <polygon points="402,34 405,42 413,45 405,48 402,56 399,48 391,45 399,42"/>
    </g>
    <g transform="translate(132, 46)">
      <g class="cheer-jump">
        <path d="M18 62 Q98 118 178 62 Z" fill="#2b3a4a" stroke="#18222e" stroke-width="2.6"/>
        <ellipse cx="98" cy="60" rx="80" ry="20" fill="#fffdf7" stroke="#29404b" stroke-width="2.2"/>
        <ellipse cx="64" cy="58" rx="22" ry="11" fill="#e86f51" stroke="#9e3922" stroke-width="1.6"/>
        <ellipse cx="102" cy="54" rx="24" ry="12" fill="#f4a261" stroke="#a65a24" stroke-width="1.6"/>
        <ellipse cx="136" cy="58" rx="20" ry="10" fill="#f6d57a" stroke="#a88324" stroke-width="1.6"/>
        <circle cx="88" cy="66" r="6" fill="#d94f3d"/>
        <circle cx="102" cy="67" r="6" fill="#d94f3d"/>
        <circle cx="116" cy="65" r="6" fill="#d94f3d"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="132" y="14" width="196" height="28" rx="14" fill="#c85a32"/>
      <text x="230" y="32" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff">仙台の海鮮が最高に美味しい!</text>
    </g>
  </svg>`;
}

function polishStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f2f7f2" stroke="#b0cbb4" stroke-width="2"/>
    <g transform="translate(42, 22)">
      <rect x="0" y="0" width="218" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="218" height="26" rx="7" fill="#245746"/>
      <text x="109" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">資料の敲き · 課題をチェック</text>
      <rect x="14" y="36" width="190" height="32" rx="5" fill="#fff5ef" stroke="#d89b84" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="109" y="50" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8f452d">文字が細かくて後ろから見えにくいかも…</text>
      <text x="109" y="62" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b84a27">→ 文字を見直す？</text>
      <line class="data-line data-line-1" x1="20" y1="84" x2="188" y2="84" stroke="#4b9d93" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="20" y1="100" x2="162" y2="100" stroke="#85a697" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="20" y1="116" x2="142" y2="116" stroke="#e07a52" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <g transform="translate(294, 24)">
      <g class="peer-sway">
        <circle cx="56" cy="54" r="40" fill="#fffdf7" stroke="#2563a8" stroke-width="3.4"/>
        <line x1="56" y1="54" x2="56" y2="28" stroke="#1d3557" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="56" y1="54" x2="78" y2="62" stroke="#c83e37" stroke-width="3" stroke-linecap="round"/>
        <circle cx="56" cy="54" r="3.5" fill="#1d3557"/>
        <text x="56" y="84" text-anchor="middle" font-size="10" font-weight="900" fill="#2563a8">時間枠チェック</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="280" y="132" width="144" height="24" rx="12" fill="#245746"/>
      <text x="352" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">どこを優先して直す？</text>
    </g>
  </svg>`;
}

function polishDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f7ee" stroke="#92c2a3" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="52,32 56,41 65,45 56,49 52,58 48,49 39,45 48,41"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="408,32 411,40 419,43 411,46 408,54 405,46 397,43 405,40"/>
    </g>
    <g transform="translate(82, 22)">
      <rect x="0" y="0" width="208" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.5"/>
      <rect x="0" y="0" width="208" height="26" rx="7" fill="#245746"/>
      <text x="104" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">仕上げ済み企画資料</text>
      <g class="check-pop check-1">
        <circle cx="26" cy="52" r="9" fill="#2e855e"/>
        <path d="M22 52 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="56" font-size="11.5" font-weight="800" fill="#184d36">後ろの席までくっきり</text>
      <g class="check-pop check-2">
        <circle cx="26" cy="84" r="9" fill="#2e855e"/>
        <path d="M22 84 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="88" font-size="11.5" font-weight="800" fill="#184d36">70分枠にピタッと収まる</text>
      <g class="check-pop check-3">
        <circle cx="26" cy="114" r="9" fill="#2e855e"/>
        <path d="M22 114 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="118" font-size="11.5" font-weight="800" fill="#184d36">練習会へ準備万端！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="354" cy="88" r="42" fill="#fffdf7" stroke="#c83e37" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="354" cy="88" r="34" fill="#fef0ec" stroke="#c83e37" stroke-width="2"/>
      <text x="354" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#c83e37">敲き完了</text>
      <text x="354" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9c2c26">POLISHED!</text>
    </g>
  </svg>`;
}

function rookieDmStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f1f5f9" stroke="#adc2d4" stroke-width="2"/>
    <g transform="translate(68, 18)">
      <rect x="0" y="0" width="136" height="140" rx="14" fill="#243544" stroke="#18242f" stroke-width="2.4"/>
      <rect x="8" y="12" width="120" height="116" rx="7" fill="#fffdf7"/>
      <rect x="8" y="12" width="120" height="20" rx="5" fill="#3b5b7a"/>
      <text x="68" y="25.5" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">Slack · 下書き</text>
      <rect x="16" y="40" width="104" height="32" rx="6" fill="#f3f7fa" stroke="#a6bdd4" stroke-width="1.4" stroke-dasharray="3 2"/>
      <text x="68" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#466078">最近の調子どう？</text>
      <text x="68" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6b859e">（送信前…）</text>
      <rect x="16" y="84" width="66" height="20" rx="6" fill="#e8f3ec" stroke="#6ea68a" stroke-width="1.4"/>
      <text x="49" y="97.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#184d36">DMを送る</text>
      <rect x="86" y="84" width="36" height="20" rx="6" fill="#f4efe5" stroke="#c4aa7e" stroke-width="1.4"/>
      <text x="104" y="97.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c5a2a">保留</text>
      <circle class="v13-blink" cx="68" cy="116" r="4" fill="#4b9d93"/>
    </g>
    <g transform="translate(238, 38)">
      <g class="head-bob">
        <circle cx="48" cy="36" r="24" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M24 36 q0-24 24-24 t24 24 q-10-8-24-6 t-24 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="40" cy="38" r="2.4" fill="#29404b"/>
        <circle cx="56" cy="38" r="2.4" fill="#29404b"/>
        <path d="M43 48 q5-2 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M22 66 q26-10 52 0 l8 46 H14 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
    </g>
    <g class="chat-bubble">
      <rect x="296" y="18" width="136" height="34" rx="14" fill="#fffdf7" stroke="#2563a8" stroke-width="2"/>
      <text x="364" y="39" text-anchor="middle" font-size="11" font-weight="800" fill="#1d3557">どう声をかけよう？</text>
    </g>
  </svg>`;
}

function rookieDmDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf7ef" stroke="#98c9aa" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="44,34 48,42 56,45 48,48 44,56 40,48 32,45 40,42"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="416,34 419,42 427,45 419,48 416,56 413,48 405,45 413,42"/>
    </g>
    <g transform="translate(68, 52)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#604231" stroke="#29404b" stroke-width="2"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 46 q19-7 38 0 l5 48 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(156, 52)">
      <rect x="0" y="10" width="144" height="82" rx="8" fill="#fffdf7" stroke="#2e855e" stroke-width="2.2"/>
      <rect x="0" y="10" width="144" height="20" rx="6" fill="#2e855e"/>
      <text x="72" y="23.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">まずはスライド1枚から</text>
      <line class="data-line data-line-1" x1="16" y1="46" x2="122" y2="46" stroke="#4b9d93" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="62" x2="104" y2="62" stroke="#85a697" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="16" y="72" width="76" height="14" rx="7" fill="#e8f6ee"/>
      <text x="54" y="82.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#184d36">一緒に進める約束</text>
    </g>
    <g transform="translate(324, 52)">
      <g class="peer-sway peer-sway-2">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 46 q19-7 38 0 l5 48 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="28" rx="14" fill="#245746"/>
      <text x="230" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">返信あり！小さな一歩から合流</text>
    </g>
  </svg>`;
}

function practiceStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6f0" stroke="#9fc7ad" stroke-width="2"/>
    <g transform="translate(26, 22)">
      <rect x="0" y="0" width="188" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="188" height="26" rx="7" fill="#245746"/>
      <text x="94" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">本番想定リハーサル</text>
      <rect x="14" y="38" width="160" height="44" rx="5" fill="#e9f4ec" stroke="#8ab89d" stroke-width="1.6"/>
      <line class="data-line data-line-1" x1="26" y1="54" x2="152" y2="54" stroke="#245746" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="26" y1="68" x2="136" y2="68" stroke="#62937f" stroke-width="2.8" stroke-linecap="round"/>
      <g class="check-pop check-1">
        <circle cx="28" cy="106" r="8" fill="#2e855e"/>
        <path d="M24 106 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="44" y="110" font-size="10.5" font-weight="800" fill="#184d36">時間配分＆形式確認</text>
      </g>
    </g>
    <g transform="translate(232, 34)">
      <g class="peer-sway">
        <circle cx="38" cy="30" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M18 30 q0-20 20-20 t20 20 q-10-8-20-6 t-20 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="31" cy="32" r="2.3" fill="#29404b"/>
        <circle cx="45" cy="32" r="2.3" fill="#29404b"/>
        <path d="M33 41 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M16 54 q22-8 44 0 l6 54 H10 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(332, 26)">
      <g class="token-hop">
        <circle cx="46" cy="52" r="38" fill="#fffdf7" stroke="#2563a8" stroke-width="3.2"/>
        <rect x="34" y="6" width="24" height="10" rx="3" fill="#2563a8"/>
        <line x1="46" y1="52" x2="46" y2="28" stroke="#1d3557" stroke-width="3" stroke-linecap="round"/>
        <line x1="46" y1="52" x2="66" y2="58" stroke="#c83e37" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="46" cy="52" r="3.5" fill="#1d3557"/>
        <text x="46" y="79" text-anchor="middle" font-size="10" font-weight="900" fill="#2563a8">70:00</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="308" y="132" width="128" height="24" rx="12" fill="#245746"/>
      <text x="372" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">通しリハ実施中！</text>
    </g>
  </svg>`;
}

function practiceDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="48,30 52,39 61,43 52,47 48,56 44,47 35,43 44,39"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="412,32 415,40 423,43 415,46 412,54 409,46 401,43 409,40"/>
    </g>
    <g transform="translate(72, 20)">
      <rect x="0" y="0" width="218" height="136" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.5"/>
      <rect x="0" y="0" width="218" height="26" rx="7" fill="#1d3557"/>
      <text x="109" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">練習会・リハーサル完了メモ</text>
      <g class="check-pop check-1">
        <circle cx="26" cy="52" r="9" fill="#2e855e"/>
        <path d="M22 52 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="44" y="56" font-size="11.5" font-weight="800" fill="#184d36">高校形式の段取りを確認</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="26" cy="84" r="9" fill="#2e855e"/>
        <path d="M22 84 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="44" y="88" font-size="11.5" font-weight="800" fill="#184d36">進行と注意点を全員共有</text>
      </g>
      <g class="check-pop check-3">
        <circle cx="26" cy="116" r="9" fill="#2e855e"/>
        <path d="M22 116 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="44" y="120" font-size="11.5" font-weight="800" fill="#184d36">本番への自信がついた！</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="356" cy="88" r="44" fill="#fffdf7" stroke="#2e855e" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="356" cy="88" r="36" fill="#e8f6ee" stroke="#2e855e" stroke-width="2"/>
      <text x="356" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#2e855e">リハ完了</text>
      <text x="356" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#184d36">READY!</text>
    </g>
  </svg>`;
}

function provisionalPracticeStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf5e8" stroke="#dab782" stroke-width="2"/>
    <g transform="translate(46, 18)">
      <rect x="0" y="0" width="222" height="140" rx="9" fill="#fffdf7" stroke="#9c5e24" stroke-width="2.4"/>
      <rect x="0" y="0" width="222" height="26" rx="7" fill="#b86b28"/>
      <text x="111" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">練習会スライド（作成途中）</text>
      <g class="sticky-note sticky-1">
        <rect x="16" y="38" width="90" height="36" rx="4" fill="#ffe694" stroke="#c89228" stroke-width="1.6"/>
        <text x="61" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="#7c4a0a">あとで書く(仮)</text>
      </g>
      <g class="sticky-note sticky-2">
        <rect x="118" y="42" width="88" height="36" rx="4" fill="#fad6ca" stroke="#c46c52" stroke-width="1.6"/>
        <text x="162" y="64" text-anchor="middle" font-size="11" font-weight="900" fill="#7c2e19">図を入れる(仮)</text>
      </g>
      <g class="sticky-note sticky-3">
        <rect x="48" y="88" width="128" height="36" rx="4" fill="#e5eff8" stroke="#5d86ad" stroke-width="1.6"/>
        <text x="112" y="110" text-anchor="middle" font-size="11" font-weight="900" fill="#1d4475">時間配分を要調整</text>
      </g>
    </g>
    <g transform="translate(304, 34)">
      <g class="peer-sway">
        <circle cx="52" cy="40" r="28" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M24 38 q0-26 28-26 t28 26 q-12-10-28-8 t-28 8z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="42" cy="42" r="2.6" fill="#29404b"/>
        <circle cx="62" cy="42" r="2.6" fill="#29404b"/>
        <path d="M44 55 q8-5 16 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path class="confetti" d="M84 26 q5 9 0 14 q-5-5 0-14z" fill="#5aa9d6"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="292" y="130" width="136" height="26" rx="13" fill="#b85a24"/>
      <text x="360" y="147" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">今できる確認を急げ！</text>
    </g>
  </svg>`;
}

function snacksBreakDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fef7ea" stroke="#dec08e" stroke-width="2"/>
    <rect x="30" y="114" width="400" height="44" rx="10" fill="#d9b482" stroke="#8c6438" stroke-width="2.4"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="56,30 60,38 68,41 60,44 56,52 52,44 44,41 52,38"/>
    </g>
    <g class="sparkle sparkle-2" fill="#e87a5d">
      <polygon points="404,32 407,40 415,43 407,46 404,54 401,46 393,43 401,40"/>
    </g>
    <g transform="translate(88, 34)">
      <g class="cheer-jump">
        <circle cx="34" cy="26" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 26 q0-18 18-18 t18 18" fill="#46372c" stroke="#29404b" stroke-width="2"/>
        <path d="M26 26 q3-4 6 0 M38 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 34 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 q20-8 40 0 l4 34 H10 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(182, 62)">
      <g class="token-hop">
        <rect x="6" y="18" width="84" height="44" rx="7" fill="#fffdf7" stroke="#c85a32" stroke-width="2.4"/>
        <rect x="6" y="34" width="84" height="12" fill="#e87a5d"/>
        <rect x="42" y="18" width="12" height="44" fill="#e87a5d"/>
        <circle cx="38" cy="14" r="8" fill="#f2c14e" stroke="#c85a32" stroke-width="1.8"/>
        <circle cx="58" cy="14" r="8" fill="#f2c14e" stroke="#c85a32" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(302, 34)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="34" cy="26" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 26 q0-18 18-18 t18 18" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M26 26 q3-4 6 0 M38 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 34 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 q20-8 40 0 l4 34 H10 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="130" y="12" width="200" height="26" rx="13" fill="#c85a32"/>
      <text x="230" y="29" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">先輩からのお菓子差し入れ！</text>
    </g>
  </svg>`;
}

function romanceNightTalkSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13NightSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1c2f4f"/>
        <stop offset="100%" stop-color="#3c567e"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13NightSky)" stroke="#627ca3" stroke-width="2"/>
    <circle cx="402" cy="38" r="16" fill="#fff4bd"/>
    <circle cx="410" cy="34" r="14" fill="#23385c"/>
    <g class="sparkle" fill="#ffe999">
      <polygon points="74,28 77,35 84,38 77,41 74,48 71,41 64,38 71,35"/>
    </g>
    <g class="sparkle sparkle-2" fill="#ffe999">
      <polygon points="318,22 320,28 326,30 320,32 318,38 316,32 310,30 316,28"/>
    </g>
    <rect x="4" y="136" width="452" height="36" rx="8" fill="#2c3a4f"/>
    <g transform="translate(136, 48)">
      <g class="peer-sway">
        <circle cx="34" cy="28" r="18" fill="#f6d3b4" stroke="#1b2636" stroke-width="2.2"/>
        <path d="M16 28 q0-18 18-18 t18 18" fill="#2b4852" stroke="#1b2636" stroke-width="2"/>
        <circle cx="28" cy="29" r="2.2" fill="#1b2636"/>
        <circle cx="40" cy="29" r="2.2" fill="#1b2636"/>
        <path d="M29 37 q5 4 10 0" fill="none" stroke="#1b2636" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l5 42 H9 z" fill="#4b9d93" stroke="#1b2636" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(242, 48)">
      <g class="peer-sway peer-sway-2">
        <circle cx="34" cy="28" r="18" fill="#f6d3b4" stroke="#1b2636" stroke-width="2.2"/>
        <path d="M14 34 q2-26 20-26 t20 26 q-8-10-20-8 t-20 8z" fill="#593a32" stroke="#1b2636" stroke-width="2"/>
        <circle cx="28" cy="29" r="2.2" fill="#1b2636"/>
        <circle cx="40" cy="29" r="2.2" fill="#1b2636"/>
        <path d="M29 37 q5 4 10 0" fill="none" stroke="#1b2636" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l5 42 H9 z" fill="#e07a6b" stroke="#1b2636" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="150" y="14" width="160" height="28" rx="14" fill="#fffdf7" stroke="#f0c95c" stroke-width="2"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="#2c3e66">帰り道の本音トーク</text>
    </g>
  </svg>`;
}

function finalsClearSVG(tone: Tone): string {
  const isGood = tone === "good";
  const stampColor = isGood ? "#245746" : "#2563a8";
  const stampText = isGood ? "期末好調" : "期末突破";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isGood ? "#e8f6ee" : "#edf3fa"}" stroke="${isGood ? "#90c2a3" : "#9db8d6"}" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="52,32 56,41 65,45 56,49 52,58 48,49 39,45 48,41"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2563a8">
      <polygon points="408,32 411,40 419,43 411,46 408,54 405,46 397,43 405,40"/>
    </g>
    <g transform="translate(76, 20)">
      <rect x="0" y="0" width="206" height="136" rx="9" fill="#fffdf7" stroke="#2f4d66" stroke-width="2.4"/>
      <rect x="0" y="0" width="206" height="28" rx="7" fill="#1d3557"/>
      <text x="103" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">期末テスト 手応え</text>
      <line class="data-line data-line-1" x1="22" y1="54" x2="180" y2="54" stroke="#2563a8" stroke-width="3.4" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="22" y1="76" x2="168" y2="76" stroke="#4b9d93" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="22" y1="98" x2="174" y2="98" stroke="#6d8eb0" stroke-width="3" stroke-linecap="round"/>
      <text x="103" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4475">Sセメの単位をしっかり確保！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="352" cy="88" r="44" fill="#fffdf7" stroke="${stampColor}" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="352" cy="88" r="36" fill="${isGood ? "#e8f6ee" : "#ebf3fb"}" stroke="${stampColor}" stroke-width="2"/>
      <text x="352" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="${stampColor}">${stampText}</text>
      <text x="352" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="${stampColor}">FINALS OK!</text>
    </g>
  </svg>`;
}

function finalsPanicSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fceee8" stroke="#d9a08d" stroke-width="2"/>
    <g transform="translate(74, 22)">
      <rect x="0" y="0" width="204" height="132" rx="9" fill="#fffdf7" stroke="#9e3d28" stroke-width="2.4"/>
      <rect x="0" y="0" width="204" height="26" rx="7" fill="#b83b24"/>
      <text x="102" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">期末テスト 苦戦…</text>
      <line x1="22" y1="54" x2="162" y2="54" stroke="#cfa59a" stroke-width="3" stroke-linecap="round"/>
      <line x1="22" y1="76" x2="128" y2="76" stroke="#cfa59a" stroke-width="3" stroke-linecap="round"/>
      <path d="M138 78 l26 26 M164 78 l-26 26" stroke="#c83e37" stroke-width="4" stroke-linecap="round"/>
      <text x="78" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#9e3d28">進振りの行方が心配だ…</text>
    </g>
    <g transform="translate(308, 36)">
      <g class="peer-sway">
        <circle cx="48" cy="44" r="32" fill="#f6d3b4" stroke="#29404b" stroke-width="2.4"/>
        <path d="M16 42 q0-28 32-28 t32 28 q-12-10-32-8 t-32 8z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M32 44 l12 4 M64 44 l-12 4" stroke="#29404b" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M38 62 q10-6 20 0" fill="none" stroke="#29404b" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="292" y="128" width="132" height="26" rx="13" fill="#b83b24"/>
      <text x="358" y="145" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">単位ピンチ…！</text>
    </g>
  </svg>`;
}

function readthroughStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef4fa" stroke="#a6bfd6" stroke-width="2"/>
    <g transform="translate(34, 24)">
      <rect x="0" y="0" width="166" height="128" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="166" height="24" rx="7" fill="#245746"/>
      <text x="83" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">高校生向け資料</text>
      <line class="data-line data-line-1" x1="18" y1="48" x2="146" y2="48" stroke="#366253" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="18" y1="70" x2="132" y2="70" stroke="#7aa392" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="18" y1="92" x2="140" y2="92" stroke="#7aa392" stroke-width="2.8" stroke-linecap="round"/>
      <text x="83" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#245746">P.1 〜 P.12</text>
    </g>
    <g transform="translate(260, 24)">
      <rect x="0" y="0" width="166" height="128" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="166" height="24" rx="7" fill="#2563a8"/>
      <text x="83" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">大学生用台本・進行</text>
      <line class="data-line data-line-1" x1="18" y1="48" x2="146" y2="48" stroke="#2563a8" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="18" y1="70" x2="132" y2="70" stroke="#789cc2" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="18" y1="92" x2="140" y2="92" stroke="#789cc2" stroke-width="2.8" stroke-linecap="round"/>
      <text x="83" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#2563a8">PDF控えも確認？</text>
    </g>
    <g class="radar-ring" opacity="0.7">
      <circle cx="230" cy="88" r="24" fill="none" stroke="#2e855e" stroke-width="2.5"/>
    </g>
    <g class="pop-badge">
      <rect x="190" y="72" width="80" height="32" rx="16" fill="#1d3557"/>
      <text x="230" y="92" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">最終確認</text>
    </g>
  </svg>`;
}

function readthroughDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e7f6ee" stroke="#8ac09e" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="50,30 54,39 63,43 54,47 50,56 46,47 37,43 46,39"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="410,32 413,40 421,43 413,46 410,54 407,46 399,43 407,40"/>
    </g>
    <g transform="translate(74, 20)">
      <rect x="0" y="0" width="214" height="136" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.5"/>
      <rect x="0" y="0" width="214" height="26" rx="7" fill="#245746"/>
      <text x="107" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">読み合わせ・最終チェック完了</text>
      <g class="check-pop check-1">
        <circle cx="26" cy="52" r="9" fill="#2e855e"/>
        <path d="M22 52 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="56" font-size="11.5" font-weight="800" fill="#184d36">資料の細部までチェック済み</text>
      <g class="check-pop check-2">
        <circle cx="26" cy="84" r="9" fill="#2e855e"/>
        <path d="M22 84 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="88" font-size="11.5" font-weight="800" fill="#184d36">全員で進行キューを共有</text>
      <g class="check-pop check-3">
        <circle cx="26" cy="116" r="9" fill="#2e855e"/>
        <path d="M22 116 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="120" font-size="11.5" font-weight="800" fill="#184d36">いざ、来週は企画本番！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="354" cy="88" r="44" fill="#fffdf7" stroke="#c83e37" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="354" cy="88" r="36" fill="#fef0ec" stroke="#c83e37" stroke-width="2"/>
      <text x="354" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#c83e37">準備万端</text>
      <text x="354" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9c2c26">ALL SET!</text>
    </g>
  </svg>`;
}

function netCafeStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9eff6" stroke="#a2b7ce" stroke-width="2"/>
    <rect x="42" y="18" width="376" height="140" rx="10" fill="#f7f4ec" stroke="#857863" stroke-width="2.4"/>
    <rect x="64" y="114" width="332" height="28" rx="5" fill="#c9ae86" stroke="#8a6c44" stroke-width="2"/>
    <g transform="translate(88, 34)">
      <rect x="0" y="0" width="154" height="82" rx="7" fill="#233647" stroke="#16222e" stroke-width="2.2"/>
      <rect x="8" y="8" width="138" height="66" rx="4" fill="#e8f4ef"/>
      <circle class="v13-blink" cx="20" cy="18" r="4" fill="${isDone ? "#2e855e" : "#e8a24e"}"/>
      <text x="77" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#1d3557">${isDone ? "オンライン確認 参加中" : "個室PCから接続準備"}</text>
      <text x="77" y="61" text-anchor="middle" font-size="9.5" font-weight="800" fill="${isDone ? "#2e855e" : "#5c7080"}">${isDone ? "防音個室でクリア音声!" : "マイクと回線をテスト中…"}</text>
    </g>
    <g transform="translate(274, 34)">
      <g class="head-bob">
        <circle cx="48" cy="34" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M26 34 q0-22 22-22 t22 22" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M22 36 q0-28 26-28 t26 28" fill="none" stroke="#1d3557" stroke-width="3.6"/>
        <rect x="18" y="28" width="7" height="16" rx="3" fill="#1d3557"/>
        <rect x="71" y="28" width="7" height="16" rx="3" fill="#1d3557"/>
        <circle cx="41" cy="36" r="2.2" fill="#29404b"/>
        <circle cx="55" cy="36" r="2.2" fill="#29404b"/>
        <path d="M43 45 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M24 60 q24-8 48 0 l5 24 H19 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
    </g>
    <g class="pop-badge">
      <rect x="298" y="130" width="124" height="24" rx="12" fill="${isDone ? "#2563a8" : "#536878"}"/>
      <text x="360" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${isDone ? "旅先から無事合流!" : "防音個室を確保中"}</text>
    </g>
  </svg>`;
}

function romanceSealDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13SealBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4f0"/>
        <stop offset="100%" stop-color="#f2eefb"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13SealBg)" stroke="#d9b2bd" stroke-width="2"/>
    <g class="sparkle" fill="#e67e8c">
      <polygon points="62,36 66,44 74,47 66,50 62,58 58,50 50,47 58,44"/>
    </g>
    <g class="sparkle sparkle-2" fill="#f0b93c">
      <polygon points="396,34 399,42 407,45 399,48 396,56 393,48 385,45 393,42"/>
    </g>
    <g transform="translate(128, 48)">
      <g class="peer-sway">
        <circle cx="34" cy="28" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 28 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M26 28 q3-4 6 0 M38 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 37 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l6 48 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(262, 48)">
      <g class="peer-sway peer-sway-2">
        <circle cx="34" cy="28" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M13 34 q2-26 21-26 t21 26 q-8-10-21-8 t-21 8z" fill="#593a32" stroke="#29404b" stroke-width="2"/>
        <path d="M26 28 q3-4 6 0 M38 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 37 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 50 q20-8 40 0 l6 48 H8 z" fill="#e07a6b" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="120" y="14" width="220" height="28" rx="14" fill="#8f3d57"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">まずは本番をやり切ろう！</text>
    </g>
  </svg>`;
}

function liveStageReadySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13LiveSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e7f3fa"/>
        <stop offset="100%" stop-color="#f7f4e6"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13LiveSky)" stroke="#92b4c9" stroke-width="2"/>
    <path d="M24 14 Q230 34 436 14" fill="none" stroke="#6f8c7a" stroke-width="1.6"/>
    <polygon points="56,18 72,19 64,33" fill="#e87a5d"/>
    <polygon points="104,22 120,23 112,37" fill="#f2c14e"/>
    <polygon points="154,24 170,25 162,39" fill="#4b9d93"/>
    <polygon points="290,25 306,24 298,39" fill="#678cb9"/>
    <polygon points="340,23 356,22 348,37" fill="#f2c14e"/>
    <polygon points="388,19 404,18 396,33" fill="#e87a5d"/>
    <rect x="64" y="34" width="332" height="114" rx="8" fill="#1e4a3b" stroke="#8c6239" stroke-width="5"/>
    <rect x="114" y="146" width="232" height="9" rx="3" fill="#b48556" stroke="#6f4a28" stroke-width="1.5"/>
    <rect x="134" y="142" width="24" height="5" rx="2" fill="#fffdf7"/>
    <rect x="164" y="142" width="18" height="5" rx="2" fill="#f6d870"/>
    <rect x="292" y="139" width="32" height="8" rx="2" fill="#3a4c5e" stroke="#22303c" stroke-width="1.2"/>
    <g class="sparkle" fill="#f7d060">
      <polygon points="94,60 98,68 106,71 98,74 94,82 90,74 82,71 90,68"/>
    </g>
    <g class="sparkle sparkle-2" fill="#f7d060">
      <polygon points="366,60 369,67 376,70 369,73 366,80 363,73 356,70 363,67"/>
    </g>
    <text x="230" y="80" text-anchor="middle" font-size="20" font-weight="900" fill="#fffdf7">FairWind 企画本番</text>
    <line class="data-line data-line-1" x1="124" y1="96" x2="336" y2="96" stroke="#f0c95c" stroke-width="3" stroke-linecap="round"/>
    <text x="230" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#cfe8db">3か月間の準備を、いま高校生のもとへ！</text>
  </svg>`;
}

function liveStageDoneSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isGood ? "#e8f7ee" : isBad ? "#fceee8" : "#f4f6ea";
  const border = isGood ? "#83be9b" : isBad ? "#d69c88" : "#bcc99c";
  const banner = isGood
    ? "会場中が笑顔と拍手に包まれた！"
    : isBad
      ? "波乱を乗り切り最後まで完走！"
      : "高校生と心を通わせやり切った！";
  const bannerFill = isGood ? "#245746" : isBad ? "#b84a27" : "#2563a8";
  const motion = isBad ? "peer-sway" : "cheer-jump";
  const eyes = isBad
    ? `<circle cx="26" cy="24" r="2.1" fill="#29404b"/><circle cx="38" cy="24" r="2.1" fill="#29404b"/>`
    : `<path d="M24 24 q3-4 6 0 M36 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`;
  const mouth = isBad
    ? `<path d="M27 33 q5 2.5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>`
    : `<path d="M26 32 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`;
  const centerEyes = isBad
    ? `<circle cx="28" cy="24" r="2.2" fill="#29404b"/><circle cx="40" cy="24" r="2.2" fill="#29404b"/>`
    : `<path d="M25 24 q3.5-5 7 0 M38 24 q3.5-5 7 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>`;
  const centerMouth = isBad
    ? `<path d="M28 34 q6 3 12 0" fill="none" stroke="#29404b" stroke-width="2.1" stroke-linecap="round"/>`
    : `<path d="M27 33 q7 7 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`;
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    ${
      !isBad
        ? `<rect class="confetti" x="48" y="22" width="10" height="6" rx="2" fill="#e87a5d"/>
    <rect class="confetti confetti-2" x="136" y="18" width="10" height="6" rx="2" fill="#f2c14e"/>
    <rect class="confetti confetti-3" x="320" y="18" width="10" height="6" rx="2" fill="#4b9d93"/>
    <rect class="confetti confetti-4" x="404" y="24" width="10" height="6" rx="2" fill="#678cb9"/>`
        : `<g class="chat-bubble">
      <rect x="348" y="54" width="90" height="26" rx="12" fill="#fffdf7" stroke="#c87a5a" stroke-width="1.8"/>
      <text x="393" y="71" text-anchor="middle" font-size="10" font-weight="800" fill="#8f3d21">ホッと一息…</text>
    </g>`
    }
    <g transform="translate(86, 56)">
      <g class="${motion}">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#3a4c66" stroke="#29404b" stroke-width="2"/>
        ${eyes}
        ${mouth}
        <path d="M12 46 q20-8 40 0 l6 54 H6 z" fill="#4f6d94" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(196, 48)">
      <g class="${motion} ${motion}-2">
        <circle cx="34" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 24 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        ${centerEyes}
        ${centerMouth}
        ${isBad ? `<path class="sweat-drop" d="M56 14 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>` : ""}
        <path d="M13 48 q21-8 42 0 l6 60 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.3"/>
      </g>
    </g>
    <g transform="translate(308, 56)">
      <g class="${motion} ${motion}-3">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#5e4334" stroke="#29404b" stroke-width="2"/>
        ${eyes}
        ${mouth}
        <path d="M12 46 q20-8 40 0 l6 54 H6 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="28" rx="14" fill="${bannerFill}" stroke="#f0c95c" stroke-width="2"/>
      <text x="230" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${banner}</text>
    </g>
  </svg>`;
}

function summerCampDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13CampSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#192d4a"/>
        <stop offset="100%" stop-color="#2e4d6e"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13CampSky)" stroke="#5b7aa1" stroke-width="2"/>
    <path d="M4 134 L120 96 L246 130 L358 90 L456 132 L456 172 L4 172 Z" fill="#1e3c36"/>
    <g class="sparkle" fill="#ffd166">
      <polygon points="88,36 92,46 102,50 92,54 88,64 84,54 74,50 84,46"/>
    </g>
    <g class="sparkle sparkle-2" fill="#ff7aa2">
      <polygon points="370,34 374,44 384,48 374,52 370,62 366,52 356,48 366,44"/>
    </g>
    <g class="sparkle sparkle-3" fill="#7ee8b2">
      <polygon points="232,20 235,28 243,31 235,34 232,42 229,34 221,31 229,28"/>
    </g>
    <g transform="translate(116, 66)">
      <g class="cheer-jump">
        <circle cx="28" cy="24" r="16" fill="#f6d3b4" stroke="#182430" stroke-width="2"/>
        <path d="M12 24 q0-16 16-16 t16 16" fill="#604231" stroke="#182430" stroke-width="1.8"/>
        <path d="M12 44 q16-6 32 0 l4 44 H8 z" fill="#e8a24e" stroke="#182430" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(202, 58)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="28" cy="24" r="17" fill="#f6d3b4" stroke="#182430" stroke-width="2"/>
        <path d="M11 24 q0-17 17-17 t17 17" fill="#2b4852" stroke="#182430" stroke-width="1.8"/>
        <path d="M11 45 q17-6 34 0 l5 50 H6 z" fill="#4b9d93" stroke="#182430" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(288, 66)">
      <g class="cheer-jump cheer-jump-3">
        <circle cx="28" cy="24" r="16" fill="#f6d3b4" stroke="#182430" stroke-width="2"/>
        <path d="M12 24 q0-16 16-16 t16 16" fill="#3c3b4f" stroke="#182430" stroke-width="1.8"/>
        <path d="M12 44 q16-6 32 0 l4 44 H8 z" fill="#678cb9" stroke="#182430" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="122" y="12" width="216" height="28" rx="14" fill="#d97a3a" stroke="#ffe49e" stroke-width="2"/>
      <text x="230" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">夏合宿＆打ち上げで乾杯！</text>
    </g>
  </svg>`;
}

function romanceEndingSVG(tone: Tone): string {
  const isGood = tone === "good";
  const banner = isGood
    ? "夏合宿の帰り道、伝えた気持ち"
    : "夏合宿の帰り道、また会う約束";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13RomanceSunset" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${isGood ? "#3c4775" : "#44547a"}"/>
        <stop offset="55%" stop-color="${isGood ? "#d47d7a" : "#cf8e76"}"/>
        <stop offset="100%" stop-color="#f7c894"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13RomanceSunset)" stroke="#c78a88" stroke-width="2"/>
    <g class="sparkle" fill="#fff4bd">
      <polygon points="74,30 77,37 84,40 77,43 74,50 71,43 64,40 71,37"/>
    </g>
    <g class="sparkle sparkle-2" fill="#fff4bd">
      <polygon points="384,32 387,39 394,42 387,45 384,52 381,45 374,42 381,39"/>
    </g>
    <rect x="4" y="136" width="452" height="36" rx="8" fill="#5e4b56"/>
    <g transform="translate(${isGood ? "162" : "148"}, 48)">
      <g class="peer-sway">
        <circle cx="32" cy="28" r="18" fill="#f6d3b4" stroke="#293245" stroke-width="2.2"/>
        <path d="M14 28 q0-18 18-18 t18 18" fill="#2b4852" stroke="#293245" stroke-width="2"/>
        <path d="M24 28 q3-4 6 0 M36 28 q3-4 6 0" fill="none" stroke="#293245" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 36 q6 5 12 0" fill="none" stroke="#293245" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 49 q20-8 40 0 l5 44 H7 z" fill="#4b9d93" stroke="#293245" stroke-width="2.2"/>
      </g>
    </g>
    ${
      isGood
        ? `<g class="energy-rise">
      <path d="M230 76 c-4-6-12-4-12 2 c0 5 12 12 12 12 s12-7 12-12 c0-6-8-8-12-2z" fill="#ff7aa2" stroke="#fff4f6" stroke-width="1.4"/>
    </g>`
        : `<g class="chat-bubble">
      <rect x="326" y="70" width="96" height="26" rx="12" fill="#fffdf7" stroke="#c78a88" stroke-width="1.8"/>
      <text x="374" y="87" text-anchor="middle" font-size="10" font-weight="800" fill="#7d3650">またご飯行こう!</text>
    </g>`
    }
    <g transform="translate(${isGood ? "232" : "242"}, 48)">
      <g class="peer-sway peer-sway-2">
        <circle cx="32" cy="28" r="18" fill="#f6d3b4" stroke="#293245" stroke-width="2.2"/>
        <path d="M12 34 q2-26 20-26 t20 26 q-8-10-20-8 t-20 8z" fill="#593a32" stroke="#293245" stroke-width="2"/>
        <path d="M24 28 q3-4 6 0 M36 28 q3-4 6 0" fill="none" stroke="#293245" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 36 q6 5 12 0" fill="none" stroke="#293245" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 49 q20-8 40 0 l5 44 H7 z" fill="#e07a6b" stroke="#293245" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="116" y="14" width="228" height="28" rx="14" fill="#7d3650" stroke="#ffe4bd" stroke-width="1.8"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${banner}</text>
    </g>
  </svg>`;
}

function epilogueDigestSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f1f7f0" stroke="#9ec4ab" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="48,30 52,39 61,43 52,47 48,56 44,47 35,43 44,39"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="410,32 413,40 421,43 413,46 410,54 407,46 399,43 407,40"/>
    </g>
    <g transform="translate(70, 20)">
      <rect x="0" y="0" width="222" height="136" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="222" height="26" rx="7" fill="#245746"/>
      <text x="111" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">実施報告書＆振り返りWiki</text>
      <g class="check-pop check-1">
        <circle cx="26" cy="52" r="9" fill="#2e855e"/>
        <path d="M22 52 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="56" font-size="11" font-weight="800" fill="#184d36">事後アンケートを高校へ送付</text>
      <g class="check-pop check-2">
        <circle cx="26" cy="84" r="9" fill="#2e855e"/>
        <path d="M22 84 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="88" font-size="11" font-weight="800" fill="#184d36">実施報告書を1か月内に提出</text>
      <g class="check-pop check-3">
        <circle cx="26" cy="116" r="9" fill="#2e855e"/>
        <path d="M22 116 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="120" font-size="11" font-weight="800" fill="#184d36">次の後輩へWikiを残した！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="356" cy="88" r="44" fill="#fffdf7" stroke="#245746" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="356" cy="88" r="36" fill="#e8f6ee" stroke="#245746" stroke-width="2"/>
      <text x="356" y="84" text-anchor="middle" font-size="14.5" font-weight="900" fill="#245746">企画完走</text>
      <text x="356" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#184d36">13 WEEKS</text>
    </g>
  </svg>`;
}

function rookieWaitDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f1f6f1" stroke="#adc7b4" stroke-width="2"/>
    <g transform="translate(40, 18)">
      <rect x="0" y="0" width="256" height="140" rx="10" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="256" height="26" rx="8" fill="#245746"/>
      <text x="16" y="17" font-size="10.5" font-weight="800" fill="#fff"># 全体連絡チャンネル</text>
      <circle cx="240" cy="13" r="4" fill="#6bf0a8"/>
      <g class="chat-bubble">
        <rect x="16" y="38" width="224" height="54" rx="8" fill="#eef7f1" stroke="#7ab595" stroke-width="1.8"/>
        <text x="26" y="56" font-size="10.5" font-weight="900" fill="#184d36">班長：次回の進行メモを共有します！</text>
        <text x="26" y="72" font-size="10" font-weight="800" fill="#2d5a47">「来られるときだけで大丈夫だよ」</text>
        <text x="26" y="85" font-size="9" font-weight="700" fill="#5e7f70">無理のないペースで参加してね</text>
      </g>
      <g class="check-pop check-1">
        <rect x="16" y="104" width="66" height="22" rx="11" fill="#fff6db" stroke="#d9aa43" stroke-width="1.4"/>
        <text x="49" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#7a5410">👍 5</text>
      </g>
      <g class="check-pop check-2">
        <rect x="90" y="104" width="76" height="22" rx="11" fill="#e9f2fb" stroke="#6c96c4" stroke-width="1.4"/>
        <text x="128" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4475">💬 ありがとう</text>
      </g>
    </g>
    <g transform="translate(324, 52)">
      <g class="peer-sway">
        <circle cx="48" cy="30" r="21" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M27 30 q0-21 21-21 t21 21 q-9-8-21-6 t-21 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M39 30 q3-4 6 0 M52 30 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M41 39 q7 5 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 55 q24-8 48 0 l6 46 H18 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="306" y="16" width="136" height="26" rx="13" fill="#245746"/>
      <text x="374" y="33" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">全体連絡でそっと見守り</text>
    </g>
  </svg>`;
}

function polishTextDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f7ee" stroke="#92c2a3" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="24,26 27,33 34,36 27,39 24,46 21,39 14,36 21,33"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="432,26 435,33 442,36 435,39 432,46 429,39 422,36 429,33"/>
    </g>
    <g transform="translate(26, 20)">
      <rect x="0" y="0" width="218" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.6"/>
      <rect x="0" y="0" width="218" height="26" rx="7" fill="#245746"/>
      <text x="109" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">見やすいスライド · 文字調整</text>
      <rect x="14" y="36" width="190" height="44" rx="6" fill="#edf7f0" stroke="#7cb695" stroke-width="1.8"/>
      <text x="109" y="65" text-anchor="middle" font-size="20" font-weight="900" fill="#164230">Aa くっきり大文字</text>
      <g class="check-pop check-1">
        <circle cx="28" cy="98" r="8.5" fill="#2e855e"/>
        <path d="M24 98 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="102" font-size="11" font-weight="800" fill="#184d36">余白と行間をすっきり整理</text>
      <g class="check-pop check-2">
        <circle cx="28" cy="118" r="8.5" fill="#2e855e"/>
        <path d="M24 118 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <text x="44" y="122" font-size="11" font-weight="800" fill="#184d36">配色コントラストもばっちり</text>
    </g>
    <line class="data-line data-line-1" x1="250" y1="78" x2="282" y2="78" stroke="#2e855e" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
    <g transform="translate(274, 52)">
      <rect x="8" y="68" width="152" height="32" rx="6" fill="#d9c09b" stroke="#8f6f44" stroke-width="2.2"/>
      <rect x="52" y="76" width="66" height="16" rx="8" fill="#fffdf7" stroke="#8f6f44" stroke-width="1.4"/>
      <text x="85" y="87.5" text-anchor="middle" font-size="9" font-weight="800" fill="#5c4223">教室の後ろの席</text>
      <g transform="translate(14, 0)">
        <g class="head-bob">
          <circle cx="28" cy="28" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
          <path d="M10 28 q0-18 18-18 t18 18 q-8-7-18-6 t-18 6z" fill="#2b3d52" stroke="#29404b" stroke-width="2"/>
          <path d="M20 28 q3-4 6 0 M31 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M23 36 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        </g>
        <path d="M10 48 q18-6 36 0 l4 20 H6 z" fill="#364d6b" stroke="#29404b" stroke-width="2.2"/>
      </g>
      <g transform="translate(94, 2)">
        <g class="head-bob">
          <circle cx="28" cy="28" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
          <path d="M8 32 q2-22 20-22 t20 22 q-8-9-20-7 t-20 7z" fill="#4f3932" stroke="#29404b" stroke-width="2"/>
          <path d="M20 28 q3-4 6 0 M31 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M23 36 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        </g>
        <path d="M10 48 q18-6 36 0 l4 20 H6 z" fill="#4f6d94" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="272" y="14" width="166" height="30" rx="15" fill="#245746" stroke="#f0c95c" stroke-width="2"/>
      <text x="355" y="33" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">後ろの席までくっきり！</text>
    </g>
  </svg>`;
}

function polishTimeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf4f8" stroke="#96bdd2" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="32,26 35,33 42,36 35,39 32,46 29,39 22,36 29,33"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2563a8">
      <polygon points="424,26 427,33 434,36 427,39 424,46 421,39 414,36 421,33"/>
    </g>
    <g transform="translate(26, 30)">
      <g class="token-hop">
        <rect x="34" y="0" width="24" height="10" rx="3" fill="#2563a8"/>
        <line x1="78" y1="16" x2="86" y2="8" stroke="#2563a8" stroke-width="4" stroke-linecap="round"/>
        <circle cx="46" cy="54" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="3.6"/>
        <circle cx="46" cy="54" r="34" fill="#edf5fb" stroke="#b9d4ea" stroke-width="1.8"/>
        <path d="M46 24 A30 30 0 1 1 20 68" fill="none" stroke="#2e855e" stroke-width="5" stroke-linecap="round"/>
        <line x1="46" y1="54" x2="46" y2="30" stroke="#1d3557" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="46" y1="54" x2="66" y2="54" stroke="#c83e37" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="46" cy="54" r="4" fill="#1d3557"/>
        <rect x="18" y="68" width="56" height="16" rx="8" fill="#1d3557"/>
        <text x="46" y="79.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">枠内OK!</text>
      </g>
    </g>
    <g transform="translate(132, 14)">
      <rect x="0" y="0" width="216" height="122" rx="9" fill="#fffdf7" stroke="#1d3557" stroke-width="2.4"/>
      <rect x="0" y="0" width="216" height="24" rx="7" fill="#1d3557"/>
      <text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">タイムテーブル＆進行台本</text>
      <g class="check-pop check-1">
        <rect x="14" y="32" width="188" height="20" rx="5" fill="#e5f4ec" stroke="#62a885" stroke-width="1.6"/>
        <text x="24" y="45.5" font-size="10.5" font-weight="800" fill="#184d36">導入トーク · 10分</text>
        <text x="192" y="45.5" text-anchor="end" font-size="10" font-weight="900" fill="#2e855e">✓ ピタリ</text>
      </g>
      <g class="check-pop check-2">
        <rect x="14" y="58" width="188" height="20" rx="5" fill="#e9f1fb" stroke="#6c95c4" stroke-width="1.6"/>
        <text x="24" y="71.5" font-size="10.5" font-weight="800" fill="#1d3557">メイン企画 · 45分</text>
        <text x="192" y="71.5" text-anchor="end" font-size="10" font-weight="900" fill="#2563a8">✓ ピタリ</text>
      </g>
      <g class="check-pop check-3">
        <rect x="14" y="84" width="188" height="20" rx="5" fill="#fff3dc" stroke="#d49b46" stroke-width="1.6"/>
        <text x="24" y="97.5" font-size="10.5" font-weight="800" fill="#7c4a0a">まとめ＆Q&amp;A · 15分</text>
        <text x="192" y="97.5" text-anchor="end" font-size="10" font-weight="900" fill="#b86b24">✓ ピタリ</text>
      </g>
      <line class="data-line data-line-1" x1="16" y1="113" x2="200" y2="113" stroke="#2e855e" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <g class="stamp-slam">
      <circle cx="404" cy="76" r="38" fill="#fffdf7" stroke="#2563a8" stroke-width="3.6" stroke-dasharray="6 3"/>
      <circle cx="404" cy="76" r="31" fill="#ebf3fb" stroke="#2563a8" stroke-width="1.8"/>
      <text x="404" y="73" text-anchor="middle" font-size="12.5" font-weight="900" fill="#2563a8">枠内一致</text>
      <text x="404" y="89" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4475">ON TIME!</text>
    </g>
    <g class="pop-badge">
      <rect x="284" y="140" width="158" height="26" rx="13" fill="#245746"/>
      <text x="363" y="157" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">時間配分バッチリ！</text>
    </g>
  </svg>`;
}

function komabaWalkStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13KomabaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f7c894"/>
        <stop offset="58%" stop-color="#fde5be"/>
        <stop offset="100%" stop-color="#eaf1e2"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13KomabaSky)" stroke="#d4b183" stroke-width="2"/>
    <circle cx="230" cy="54" r="30" fill="#fff5ca" opacity="0.88"/>
    <circle cx="230" cy="54" r="44" fill="#fff5ca" opacity="0.28"/>
    <rect x="192" y="70" width="76" height="32" rx="3" fill="#cbb697" stroke="#9e8767" stroke-width="1.6"/>
    <rect x="218" y="58" width="24" height="16" rx="2" fill="#cbb697" stroke="#9e8767" stroke-width="1.6"/>
    <rect x="202" y="78" width="8" height="12" rx="1" fill="#fff3cf"/>
    <rect x="216" y="78" width="8" height="12" rx="1" fill="#fff3cf"/>
    <rect x="236" y="78" width="8" height="12" rx="1" fill="#fff3cf"/>
    <rect x="250" y="78" width="8" height="12" rx="1" fill="#fff3cf"/>
    <rect x="4" y="102" width="452" height="70" rx="8" fill="#89ad78"/>
    <polygon points="196,102 264,102 368,172 92,172" fill="#dfd2be" stroke="#b09c82" stroke-width="2"/>
    <line x1="230" y1="106" x2="230" y2="168" stroke="#c5b59d" stroke-width="2" stroke-dasharray="7 6"/>
    <g transform="translate(20, 18)">
      <rect x="26" y="64" width="12" height="66" fill="#7a593c"/>
      <circle cx="32" cy="48" r="28" fill="#528758"/>
      <circle cx="14" cy="58" r="18" fill="#689d65"/>
      <circle cx="52" cy="56" r="18" fill="#78ac6d"/>
    </g>
    <g transform="translate(106, 44)">
      <rect x="18" y="42" width="9" height="42" fill="#7a593c"/>
      <circle cx="22" cy="34" r="20" fill="#5d945f"/>
    </g>
    <g transform="translate(310, 44)">
      <rect x="18" y="42" width="9" height="42" fill="#7a593c"/>
      <circle cx="22" cy="34" r="20" fill="#5d945f"/>
    </g>
    <g transform="translate(376, 18)">
      <rect x="26" y="64" width="12" height="66" fill="#7a593c"/>
      <circle cx="32" cy="48" r="28" fill="#528758"/>
      <circle cx="12" cy="56" r="18" fill="#78ac6d"/>
      <circle cx="50" cy="58" r="18" fill="#689d65"/>
    </g>
    <ellipse class="confetti" cx="122" cy="64" rx="5" ry="3" fill="#e8ba4e"/>
    <ellipse class="confetti confetti-3" cx="340" cy="58" rx="5" ry="3" fill="#7fb56b"/>
    <g transform="translate(194, 62)">
      <g class="peer-sway">
        <circle cx="36" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M18 24 q0-18 18-18 t18 18 q-10-8-18-6 t-18 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M27 25 q3-3 6 0 M39 25 q3-3 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M31 33 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M18 44 q18-7 36 0 l6 46 H12 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="energy-rise">
      <path d="M262 94 q14-8 26 0 M266 106 q12-6 22 0" fill="none" stroke="#3c7a6e" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g class="chat-bubble">
      <rect x="116" y="14" width="228" height="28" rx="14" fill="#fffdf7" stroke="#c88642" stroke-width="2"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#824c1a">夕暮れの駒場並木道で深呼吸…</text>
    </g>
  </svg>`;
}

function komabaWalkDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13KomabaMornWall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fdf9ec"/>
        <stop offset="55%" stop-color="#f5f8ef"/>
        <stop offset="100%" stop-color="#e8f3ea"/>
      </linearGradient>
      <linearGradient id="v13KomabaMornSky" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#bce5f8"/>
        <stop offset="58%" stop-color="#dff3ec"/>
        <stop offset="100%" stop-color="#fff7da"/>
      </linearGradient>
      <linearGradient id="v13KomabaMornRay" x1="0" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="#fff4b8" stop-opacity="0.46"/>
        <stop offset="62%" stop-color="#fff8d6" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#fffdf2" stop-opacity="0"/>
      </linearGradient>
      <clipPath id="v13KomabaMornWinClip">
        <rect x="26" y="20" width="224" height="104" rx="5"/>
      </clipPath>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13KomabaMornWall)" stroke="#a3c7b0" stroke-width="2"/>
    <g>
      <rect x="20" y="14" width="236" height="116" rx="8" fill="#f7f2e5" stroke="#8aa392" stroke-width="2.4"/>
      <g clip-path="url(#v13KomabaMornWinClip)">
        <rect x="26" y="20" width="224" height="104" fill="url(#v13KomabaMornSky)"/>
        <circle cx="206" cy="44" r="32" fill="#fff6c8" opacity="0.45"/>
        <circle cx="206" cy="44" r="20" fill="#ffef9e" opacity="0.72"/>
        <circle cx="206" cy="44" r="12" fill="#fffdf0" opacity="0.95"/>
        <g opacity="0.72">
          <ellipse cx="78" cy="42" rx="22" ry="7" fill="#ffffff"/>
          <ellipse cx="94" cy="40" rx="15" ry="6" fill="#ffffff"/>
          <ellipse cx="148" cy="34" rx="18" ry="5.5" fill="#ffffff"/>
        </g>
        <g opacity="0.88">
          <rect x="114" y="74" width="52" height="24" rx="2" fill="#d3c5ad" stroke="#b3a186" stroke-width="1.2"/>
          <rect x="131" y="64" width="18" height="12" rx="1.5" fill="#d3c5ad" stroke="#b3a186" stroke-width="1.2"/>
          <rect x="120" y="80" width="6" height="9" rx="1" fill="#fff6d8"/>
          <rect x="131" y="80" width="6" height="9" rx="1" fill="#fff6d8"/>
          <rect x="143" y="80" width="6" height="9" rx="1" fill="#fff6d8"/>
          <rect x="154" y="80" width="6" height="9" rx="1" fill="#fff6d8"/>
        </g>
        <rect x="26" y="96" width="224" height="28" fill="#9bc28c"/>
        <polygon points="116,96 164,96 196,124 84,124" fill="#e6dcc8"/>
        <g>
          <rect x="44" y="70" width="8" height="44" fill="#7c5d41"/>
          <circle cx="48" cy="60" r="22" fill="#4f8b5a"/>
          <circle cx="34" cy="68" r="14" fill="#6aa46b"/>
          <circle cx="64" cy="66" r="15" fill="#7bb676"/>
        </g>
        <g>
          <rect x="86" y="76" width="6" height="32" fill="#826348"/>
          <circle cx="89" cy="68" r="16" fill="#639d66"/>
          <circle cx="99" cy="72" r="11" fill="#84bc7d"/>
        </g>
        <g>
          <rect x="182" y="74" width="6.5" height="34" fill="#826348"/>
          <circle cx="185" cy="65" r="17" fill="#5e9963"/>
          <circle cx="174" cy="70" r="11" fill="#7eb777"/>
        </g>
        <g>
          <rect x="224" y="68" width="8" height="46" fill="#7c5d41"/>
          <circle cx="228" cy="58" r="23" fill="#4f8b5a"/>
          <circle cx="212" cy="66" r="15" fill="#74b072"/>
          <circle cx="242" cy="68" r="14" fill="#639d66"/>
        </g>
        <ellipse class="confetti" cx="114" cy="56" rx="4" ry="2.3" fill="#96cb7c"/>
        <ellipse class="confetti confetti-3" cx="172" cy="52" rx="3.8" ry="2.2" fill="#f0ca63"/>
        <path d="M26 20 H54 Q46 58 34 86 Q28 104 26 124 Z" fill="#fffdf8" opacity="0.72"/>
        <path d="M54 20 Q46 58 34 86 Q28 104 26 124" fill="none" stroke="#d9d5c5" stroke-width="1.6"/>
      </g>
      <rect x="26" y="20" width="224" height="104" rx="5" fill="none" stroke="#8aa392" stroke-width="1.8"/>
      <line x1="138" y1="20" x2="138" y2="124" stroke="#8aa392" stroke-width="2"/>
    </g>
    <polygon points="140,22 250,22 406,170 226,170" fill="url(#v13KomabaMornRay)"/>
    <rect x="12" y="130" width="436" height="38" rx="7" fill="#dfc49c" stroke="#9e7f55" stroke-width="2"/>
    <rect x="14" y="132" width="432" height="7" rx="3" fill="#ebd6b5" opacity="0.72"/>
    <g transform="translate(36, 98)">
      <path d="M8 22 L32 22 L28 42 L12 42 Z" fill="#cb7e57" stroke="#8c5033" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="6" y="18" width="28" height="6" rx="2.5" fill="#d98e67" stroke="#8c5033" stroke-width="1.6"/>
      <path d="M20 18 Q18 6 10 3 Q19 4 21 15" fill="#5da069" stroke="#356840" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M20 18 Q24 5 33 4 Q25 10 21 18" fill="#77b87d" stroke="#356840" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M20 18 Q20 4 22 -2 Q26 6 21 18" fill="#4b8c59" stroke="#356840" stroke-width="1.3" stroke-linejoin="round"/>
    </g>
    <g transform="translate(114, 134)">
      <rect x="0" y="6" width="84" height="18" rx="4" fill="#fffdf7" stroke="#5c7b6e" stroke-width="1.8"/>
      <rect x="0" y="6" width="12" height="18" rx="3" fill="#245746"/>
      <line x1="20" y1="12" x2="72" y2="12" stroke="#9eb5aa" stroke-width="2" stroke-linecap="round"/>
      <line x1="20" y1="18" x2="58" y2="18" stroke="#bdd0c6" stroke-width="2" stroke-linecap="round"/>
      <line x1="94" y1="10" x2="126" y2="16" stroke="#2563a8" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="126,16 132,17.2 127,13.5" fill="#d9b98c"/>
    </g>
    <g transform="translate(298, 28)">
      <g class="peer-sway">
        <path d="M24 68 q-12 18-8 38" fill="none" stroke="#4b9d93" stroke-width="11" stroke-linecap="round"/>
        <path d="M84 68 q12 16 6 38" fill="none" stroke="#4b9d93" stroke-width="11" stroke-linecap="round"/>
        <circle cx="54" cy="36" r="23" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M31 37 q-2-24 23-24 t23 24 q-11-9-23-7 t-23 7z" fill="#2b4852" stroke="#29404b" stroke-width="2.1"/>
        <path d="M42 36 q4-4.5 8 0 M58 36 q4-4.5 8 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M47 46 q7 5.5 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="38" cy="42" rx="4" ry="2.2" fill="#e9988566"/>
        <ellipse cx="70" cy="42" rx="4" ry="2.2" fill="#e9988566"/>
        <path d="M26 64 q28-10 56 0 l9 46 H17 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M42 66 l12 9 12-9" fill="none" stroke="#fffdf7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    <g transform="translate(264, 114)">
      <path d="M28 8 q9 0 9 7.5 t-9 7.5" fill="none" stroke="#4d6e61" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="4" y="4" width="26" height="25" rx="5" fill="#fffdf7" stroke="#4d6e61" stroke-width="2.1"/>
      <rect x="5" y="13" width="24" height="5" fill="#4b9d93" opacity="0.82"/>
      <ellipse cx="17" cy="4.5" rx="12" ry="3" fill="#c78a53" stroke="#4d6e61" stroke-width="1.6"/>
    </g>
    <g transform="translate(274, 88)">
      <g class="energy-rise">
        <path d="M3 22 q-4-6 1-11 t0-10" fill="none" stroke="#a6c7b4" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 24 q4-6 -1-11 t1-10" fill="none" stroke="#c3dac8" stroke-width="2" stroke-linecap="round"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0c14b">
      <polygon points="274,36 277,43 284,46 277,49 274,56 271,49 264,46 271,43"/>
    </g>
    <g class="sparkle sparkle-2" fill="#5ca878">
      <polygon points="416,52 418.5,58 424.5,60.5 418.5,63 416,69 413.5,63 407.5,60.5 413.5,58"/>
    </g>
  </svg>`;
}

function sleepInDoneSVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13NoonSun" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fffbe6"/>
        <stop offset="100%" stop-color="#eef7ee"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13NoonSun)" stroke="#d9c184" stroke-width="2"/>
    <g transform="translate(328, 16)">
      <rect x="0" y="0" width="106" height="70" rx="6" fill="#bde8fc" stroke="#85a6bd" stroke-width="2.2"/>
      <circle cx="80" cy="24" r="14" fill="#ffd44f"/>
      <line x1="53" y1="0" x2="53" y2="70" stroke="#85a6bd" stroke-width="1.8"/>
    </g>
    <polygon points="328,86 434,86 330,168 182,168" fill="#ffe68c" opacity="0.28"/>
    <g transform="translate(26, 22)">
      <g class="token-hop">
        <circle cx="44" cy="40" r="32" fill="#fffdf7" stroke="#c87d2e" stroke-width="3.2"/>
        <circle cx="44" cy="40" r="25" fill="#fff9e8" stroke="#ebd098" stroke-width="1.6"/>
        <line x1="44" y1="40" x2="${isDone ? "46" : "30"}" y2="${isDone ? "21" : "46"}" stroke="#29404b" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="44" y1="40" x2="${isDone ? "64" : "44"}" y2="${isDone ? "40" : "58"}" stroke="#d95f36" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="44" cy="40" r="3.2" fill="#29404b"/>
        <rect x="16" y="66" width="56" height="18" rx="9" fill="${isDone ? "#c85a32" : "#5c7080"}"/>
        <text x="44" y="78.5" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${isDone ? "12:15" : "08:30"}</text>
      </g>
    </g>
    <g transform="translate(122, 48)">
      <rect x="18" y="68" width="186" height="46" rx="16" fill="#d7eaf7" stroke="#628aa6" stroke-width="2.4"/>
      <rect x="28" y="58" width="60" height="22" rx="9" fill="#fffdf7" stroke="#85a2b8" stroke-width="2"/>
      ${
        isDone
          ? `<g class="cheer-jump">
        <path d="M84 52 L64 24" stroke="#e8a24e" stroke-width="9" stroke-linecap="round"/>
        <path d="M132 52 L152 24" stroke="#e8a24e" stroke-width="9" stroke-linecap="round"/>
        <circle cx="108" cy="30" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M88 30 q0-20 20-20 t20 20 q-10-8-20-6 t-20 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M98 30 q3.5-5 7 0 M111 30 q3.5-5 7 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M101 38 q7 8 14 0 Z" fill="#e06b5c" stroke="#29404b" stroke-width="1.8"/>
        <path d="M86 52 q22-8 44 0 l5 24 H81 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>`
          : `<g class="head-bob">
        <circle cx="72" cy="56" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M53 56 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M64 58 h6 M76 58 h6" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M68 65 q4 2 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
      </g>`
      }
      <path d="M24 84 q90-14 174 0 v24 a12 12 0 0 1 -12 12 H36 a12 12 0 0 1 -12 -12 z" fill="#eaf4fc" stroke="#628aa6" stroke-width="2.2"/>
    </g>
    <g class="energy-rise">
      <text x="20" y="138" font-size="13" font-weight="900" fill="#c85a32">${isDone ? "♪ スッキリ!" : "Zzz…"}</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="214" height="28" rx="14" fill="${isDone ? "#245746" : "#5c7080"}" stroke="#f0c95c" stroke-width="2"/>
      <text x="215" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${isDone ? "昼までぐっすり・疲れが抜けた！" : "もうちょっとだけ二度寝…"}</text>
    </g>
  </svg>`;
}

function liveFormatSceneSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fceee8" : isGood ? "#e6f6ee" : "#edf5fa";
  const border = isBad ? "#d69884" : isGood ? "#84bf9d" : "#96bdd4";
  const bannerFill = isBad ? "#c83e37" : isGood ? "#245746" : "#2563a8";
  const bannerText = isBad
    ? "通信不調！急いで接続を復旧中…"
    : isGood
      ? "会場もオンラインも一体感MAX！"
      : "会場と通信が安定して開会！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    <g transform="translate(26, 20)">
      <rect x="0" y="0" width="234" height="96" rx="8" fill="#1e3c36" stroke="#6c5236" stroke-width="3.4"/>
      <rect x="10" y="10" width="214" height="76" rx="4" fill="${isBad ? "#fff5f2" : "#fffdf7"}"/>
      <rect x="10" y="10" width="214" height="20" rx="3" fill="${isBad ? "#b83b24" : "#245746"}"/>
      <text x="117" y="23.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${isBad ? "接続再試行中… SIGNAL LOST" : "企画本番 · 会場＆オンライン接続"}</text>
      ${
        isBad
          ? `<path d="M88 64 q29-22 58 0" fill="none" stroke="#d89b8e" stroke-width="3" stroke-linecap="round"/>
      <path d="M98 72 q19-14 38 0" fill="none" stroke="#d89b8e" stroke-width="3" stroke-linecap="round"/>
      <path d="M104 44 l26 28 M130 44 l-26 28" stroke="#c83e37" stroke-width="4" stroke-linecap="round"/>
      <circle class="v13-blink" cx="24" cy="20" r="4" fill="#ffdf7e"/>`
          : `<g class="radar-ring">
        <circle cx="117" cy="58" r="16" fill="none" stroke="#2e855e" stroke-width="2.4"/>
      </g>
      <g class="radar-ring radar-ring-2">
        <circle cx="117" cy="58" r="16" fill="none" stroke="#2563a8" stroke-width="2"/>
      </g>
      <circle cx="117" cy="58" r="9" fill="#2e855e"/>
      <path d="M113 58 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      <line class="data-line data-line-1" x1="28" y1="58" x2="90" y2="58" stroke="#4b9d93" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="144" y1="58" x2="206" y2="58" stroke="#2563a8" stroke-width="3.2" stroke-linecap="round"/>
      <circle class="v13-blink" cx="24" cy="20" r="4" fill="#6bf0a8"/>`
      }
    </g>
    <g transform="translate(284, 24)">
      ${
        isBad
          ? `<g class="peer-sway">
        <circle cx="52" cy="36" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M30 34 q0-20 22-20 t22 20" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M40 36 l9 3 M64 36 l-9 3" stroke="#29404b" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M44 47 q8-5 16 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 60 q24-8 48 0 l5 34 H23 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
        <path class="sweat-drop" d="M78 22 q5 9 0 14 q-5-5 0-14z" fill="#5aa9d6"/>
        <polygon points="118,10 138,44 98,44" fill="#f7c948" stroke="#b83b24" stroke-width="2.4"/>
        <text x="118" y="39" text-anchor="middle" font-size="18" font-weight="900" fill="#b83b24">!</text>
      </g>`
          : `<rect x="4" y="6" width="136" height="84" rx="8" fill="#233647" stroke="#16222e" stroke-width="2.2"/>
      <rect x="12" y="14" width="120" height="68" rx="4" fill="#eef7f2"/>
      <text x="72" y="34" text-anchor="middle" font-size="10.5" font-weight="900" fill="#184d36">オンライン中継</text>
      <g class="check-pop check-1">
        <circle cx="72" cy="56" r="14" fill="#2e855e"/>
        <path d="M66 56 l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      </g>`
      }
    </g>
    <g transform="translate(36, 122)">
      <g class="head-bob">
        <circle cx="32" cy="18" r="12" fill="#3a4e6b" stroke="#1f2d42" stroke-width="1.8"/>
        <path d="M16 34 q16-6 32 0 v14 H16 z" fill="#466085"/>
        <circle cx="88" cy="18" r="12" fill="#2f435e" stroke="#1f2d42" stroke-width="1.8"/>
        <path d="M72 34 q16-6 32 0 v14 H72 z" fill="#3b5375"/>
        <circle cx="144" cy="18" r="12" fill="#473c38" stroke="#1f2d42" stroke-width="1.8"/>
        <path d="M128 34 q16-6 32 0 v14 H128 z" fill="#466085"/>
        <circle cx="200" cy="18" r="12" fill="#3a4e6b" stroke="#1f2d42" stroke-width="1.8"/>
        <path d="M184 34 q16-6 32 0 v14 H184 z" fill="#3b5375"/>
      </g>
    </g>
    ${
      isGood
        ? `<g class="sparkle" fill="#f0b93c">
      <polygon points="274,16 277,23 284,26 277,29 274,36 271,29 264,26 271,23"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="434,20 437,27 444,30 437,33 434,40 431,33 424,30 431,27"/>
    </g>`
        : ""
    }
    <g class="pop-badge">
      <rect x="262" y="132" width="182" height="28" rx="14" fill="${bannerFill}"/>
      <text x="353" y="150" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function liveContentSceneSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fceee8" : isGood ? "#e8f7ee" : "#eff5f8";
  const border = isBad ? "#d69884" : isGood ? "#87c29f" : "#99bed2";
  const bannerFill = isBad ? "#c83e37" : isGood ? "#245746" : "#2563a8";
  const bannerText = isBad
    ? "構成や進行にヒヤヒヤ…必死に対応！"
    : isGood
      ? "高校生の目が輝きペンが進む！"
      : "高校生も前向きに参加！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    <g transform="translate(22, 46)">
      <rect x="8" y="8" width="96" height="62" rx="6" fill="#fffdf7" stroke="${isBad ? "#c83e37" : "#245746"}" stroke-width="2"/>
      <line class="data-line data-line-1" x1="20" y1="26" x2="90" y2="26" stroke="${isBad ? "#d68d7a" : "#4b9d93"}" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="20" y1="42" x2="78" y2="42" stroke="${isBad ? "#d68d7a" : "#85a697"}" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="20" y1="56" x2="66" y2="56" stroke="${isBad ? "#c83e37" : "#e8a24e"}" stroke-width="2.8" stroke-linecap="round"/>
      <g transform="translate(86, 8)">
        <g class="peer-sway">
          <circle cx="34" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
          <path d="M15 24 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
          ${
            isBad
              ? `<path d="M24 25 l7 3 M44 25 l-7 3" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M28 35 q6-4 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
          <path class="sweat-drop" d="M56 14 q5 8 0 13 q-5-5 0-13z" fill="#5aa9d6"/>`
              : `<circle cx="27" cy="26" r="2.2" fill="#29404b"/>
          <circle cx="41" cy="26" r="2.2" fill="#29404b"/>
          <path d="M28 34 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`
          }
          <path d="M14 46 q20-7 40 0 l5 52 H9 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
        </g>
      </g>
    </g>
    <g transform="translate(216, 46)">
      <rect x="8" y="72" width="212" height="44" rx="8" fill="#d9c09b" stroke="#8f6f44" stroke-width="2.2"/>
      <g transform="translate(24, 4)">
        <g class="${isBad ? "peer-sway" : "head-bob"}">
          <circle cx="28" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
          <path d="M11 24 q0-17 17-17 t17 17" fill="#32465c" stroke="#29404b" stroke-width="2"/>
          ${
            isBad
              ? `<circle cx="22" cy="25" r="2" fill="#29404b"/>
          <circle cx="34" cy="25" r="2" fill="#29404b"/>
          <line x1="23" y1="33" x2="33" y2="33" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>`
              : `<polygon points="22,20 24,24 27,25 24,26 22,29 20,26 17,25 20,24" fill="#d98a1e"/>
          <polygon points="34,20 36,24 39,25 36,26 34,29 32,26 29,25 32,24" fill="#d98a1e"/>
          <path d="M23 33 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`
          }
        </g>
        <path d="M12 44 q16-6 32 0 l4 26 H8 z" fill="#3c5575" stroke="#29404b" stroke-width="2"/>
      </g>
      <g transform="translate(126, 4)">
        <g class="${isBad ? "peer-sway peer-sway-2" : "head-bob"}">
          <circle cx="28" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
          <path d="M9 28 q2-21 19-21 t19 21 q-8-8-19-6 t-19 6z" fill="#593c32" stroke="#29404b" stroke-width="2"/>
          ${
            isBad
              ? `<circle cx="22" cy="25" r="2" fill="#29404b"/>
          <circle cx="34" cy="25" r="2" fill="#29404b"/>
          <line x1="23" y1="33" x2="33" y2="33" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>`
              : `<path d="M20 24 q3-4 6 0 M31 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M23 33 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>`
          }
        </g>
        <path d="M12 44 q16-6 32 0 l4 26 H8 z" fill="#526f94" stroke="#29404b" stroke-width="2"/>
      </g>
      <rect x="26" y="78" width="76" height="30" rx="4" fill="#fffdf7" stroke="#537568" stroke-width="1.8"/>
      <rect x="124" y="78" width="76" height="30" rx="4" fill="#fffdf7" stroke="#537568" stroke-width="1.8"/>
      ${
        isBad
          ? `<text x="64" y="97" text-anchor="middle" font-size="11" font-weight="900" fill="#c83e37">…?</text>
      <text x="162" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#b85a3a">少し苦戦…</text>`
          : `<line class="data-line data-line-1" x1="34" y1="88" x2="92" y2="88" stroke="#245746" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="34" y1="98" x2="84" y2="98" stroke="#4b9d93" stroke-width="2.4" stroke-linecap="round"/>
      <line class="data-line data-line-1" x1="132" y1="88" x2="190" y2="88" stroke="#2563a8" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="132" y1="98" x2="180" y2="98" stroke="#e8a24e" stroke-width="2.4" stroke-linecap="round"/>`
      }
    </g>
    ${
      isBad
        ? `<g class="chat-bubble">
      <rect x="342" y="14" width="102" height="26" rx="12" fill="#fff5f2" stroke="#c83e37" stroke-width="2"/>
      <text x="393" y="31" text-anchor="middle" font-size="10.5" font-weight="900" fill="#c83e37">進行バタバタ</text>
    </g>`
        : `<g class="sparkle" fill="#f0b93c">
      <polygon points="428,22 431,29 438,32 431,35 428,42 425,35 418,32 425,29"/>
    </g>
    <g class="energy-rise">
      <text x="330" y="32" font-size="11.5" font-weight="900" fill="#2e855e">✎ メモが進む!</text>
    </g>`
    }
    <g class="pop-badge">
      <rect x="96" y="12" width="224" height="28" rx="14" fill="${bannerFill}"/>
      <text x="208" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function livePrepCheckSceneSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fceee8" : isGood ? "#e7f6ee" : "#eef4fa";
  const border = isBad ? "#d69884" : isGood ? "#88c29e" : "#9dbad4";
  const bannerFill = isBad ? "#c83e37" : isGood ? "#245746" : "#2563a8";
  const bannerText = isBad
    ? "資料番号ズレ！裏方で必死に修正…"
    : isGood
      ? "資料と進行の確認が完璧連動！"
      : "突き合わせ通りにスムーズ進行！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    <g transform="translate(26, 22)">
      <rect x="0" y="0" width="154" height="114" rx="8" fill="#fffdf7" stroke="${isBad ? "#c83e37" : "#245746"}" stroke-width="2.4"/>
      <rect x="0" y="0" width="154" height="24" rx="6" fill="${isBad ? "#b83b24" : "#245746"}"/>
      <text x="77" y="15.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">高校生ワークシート</text>
      <rect x="16" y="36" width="122" height="32" rx="6" fill="${isBad ? "#fef0ec" : "#e8f6ee"}" stroke="${isBad ? "#d88a78" : "#7cb897"}" stroke-width="1.6"/>
      <text x="77" y="57" text-anchor="middle" font-size="15" font-weight="900" fill="${isBad ? "#b83b24" : "#184d36"}">配布資料 P.4</text>
      <line class="data-line data-line-1" x1="18" y1="84" x2="134" y2="84" stroke="${isBad ? "#cfa096" : "#4b9d93"}" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="18" y1="98" x2="112" y2="98" stroke="${isBad ? "#cfa096" : "#85a697"}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(280, 22)">
      <rect x="0" y="0" width="154" height="104" rx="8" fill="#233647" stroke="#16222e" stroke-width="2.4"/>
      <rect x="8" y="8" width="138" height="88" rx="4" fill="#fffdf7"/>
      <rect x="8" y="8" width="138" height="22" rx="3" fill="${isBad ? "#b83b24" : "#2563a8"}"/>
      <text x="77" y="22.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">投影スライド・進行台本</text>
      <rect x="18" y="38" width="118" height="32" rx="6" fill="${isBad ? "#fef0ec" : "#ebf3fb"}" stroke="${isBad ? "#d88a78" : "#78a0cc"}" stroke-width="1.6"/>
      <text x="77" y="59" text-anchor="middle" font-size="15" font-weight="900" fill="${isBad ? "#c83e37" : "#1d4475"}">${isBad ? "投影 P.6 ?!" : "投影 P.4 OK"}</text>
      <text x="77" y="86" text-anchor="middle" font-size="9.5" font-weight="800" fill="${isBad ? "#b83b24" : "#2e855e"}">${isBad ? "番号が噛み合わない!" : "ページ＆進行 一致！"}</text>
      <path d="M-8 104 H162 L152 114 H2 Z" fill="#8fa3b0" stroke="#233647" stroke-width="1.8"/>
    </g>
    <g transform="translate(184, 34)">
      ${
        isBad
          ? `<g class="peer-sway">
        <circle cx="46" cy="46" r="32" fill="#fff5f2" stroke="#c83e37" stroke-width="3.2" stroke-dasharray="5 3"/>
        <text x="46" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="#c83e37">≠</text>
        <text x="46" y="61" text-anchor="middle" font-size="9.5" font-weight="900" fill="#b83b24">番号ズレ!</text>
        <path class="sweat-drop" d="M80 20 q5 8 0 13 q-5-5 0-13z" fill="#5aa9d6"/>
      </g>`
          : `<g class="radar-ring">
        <circle cx="46" cy="46" r="24" fill="none" stroke="#2e855e" stroke-width="2.4"/>
      </g>
      <g class="check-pop check-1">
        <circle cx="46" cy="46" r="26" fill="#2e855e" stroke="#fffdf7" stroke-width="3"/>
        <path d="M36 46 l7 7 14-14" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`
      }
    </g>
    ${
      isGood
        ? `<g class="sparkle" fill="#f0b93c">
      <polygon points="200,20 203,26 209,29 203,32 200,38 197,32 191,29 197,26"/>
    </g>
    <g class="sparkle sparkle-2" fill="#2e855e">
      <polygon points="260,20 263,26 269,29 263,32 260,38 257,32 251,29 257,26"/>
    </g>`
        : ""
    }
    <g class="pop-badge">
      <rect x="108" y="140" width="244" height="26" rx="13" fill="${bannerFill}"/>
      <text x="230" y="157" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function liveExtraSceneSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fceee8" : isGood ? "#e8f7ee" : "#f3f7ec";
  const border = isBad ? "#d69884" : isGood ? "#87c29f" : "#b2c89c";
  const bannerFill = isBad ? "#c83e37" : isGood ? "#245746" : "#2563a8";
  const bannerText = isBad
    ? "準備不足でヒヤ汗…必死にフォロー！"
    : isGood
      ? "チーム連携で会場中に笑顔が広がった！"
      : "アイスブレイクと連携で場が和んだ！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    ${
      isGood
        ? `<rect class="confetti" x="44" y="20" width="10" height="6" rx="2" fill="#e87a5d"/>
    <rect class="confetti confetti-2" x="142" y="16" width="10" height="6" rx="2" fill="#f2c14e"/>
    <rect class="confetti confetti-3" x="316" y="16" width="10" height="6" rx="2" fill="#4b9d93"/>
    <rect class="confetti confetti-4" x="406" y="22" width="10" height="6" rx="2" fill="#678cb9"/>`
        : ""
    }
    ${
      isBad
        ? `<g transform="translate(86, 54)">
      <g class="peer-sway">
        <circle cx="34" cy="26" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 26 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M24 27 l8 3 M44 27 l-8 3" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M27 37 q7-4 14 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path class="sweat-drop" d="M56 14 q5 8 0 13 q-5-5 0-13z" fill="#5aa9d6"/>
        <path d="M14 48 q20-7 40 0 l6 48 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(298, 54)">
      <g class="peer-sway peer-sway-2">
        <circle cx="34" cy="26" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 26 q0-19 19-19 t19 19" fill="#604231" stroke="#29404b" stroke-width="2"/>
        <circle cx="27" cy="27" r="2.2" fill="#29404b"/>
        <circle cx="41" cy="27" r="2.2" fill="#29404b"/>
        <path d="M28 37 q6-4 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path class="sweat-drop" d="M8 14 q5 8 0 13 q-5-5 0-13z" fill="#5aa9d6"/>
        <path d="M14 48 q20-7 40 0 l6 48 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="164" y="64" width="132" height="36" rx="12" fill="#fffdf7" stroke="#c83e37" stroke-width="2.2"/>
      <text x="230" y="86" text-anchor="middle" font-size="10.5" font-weight="900" fill="#b83b24">前提のズレをフォロー…</text>
    </g>`
        : `<path class="data-line data-line-1" d="M116 110 Q230 82 344 110" fill="none" stroke="#4b9d93" stroke-width="3.4" stroke-dasharray="6 4"/>
    <g transform="translate(64, 56)">
      <g class="${isGood ? "cheer-jump" : "peer-sway"}">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#604231" stroke="#29404b" stroke-width="2"/>
        <path d="M23 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M25 32 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 46 q20-7 40 0 l5 48 H7 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(196, 50)">
      <g class="${isGood ? "cheer-jump cheer-jump-2" : "peer-sway peer-sway-2"}">
        <circle cx="34" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 24 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M25 24 q3.5-5 7 0 M38 24 q3.5-5 7 0" fill="none" stroke="#29404b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M27 33 q7 7 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M13 48 q21-8 42 0 l6 54 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(332, 56)">
      <g class="${isGood ? "cheer-jump cheer-jump-3" : "peer-sway peer-sway-3"}">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#3a4c66" stroke="#29404b" stroke-width="2"/>
        <path d="M23 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M25 32 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 46 q20-7 40 0 l5 48 H7 z" fill="#4f6d94" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="20" y="130" width="132" height="28" rx="14" fill="#fffdf7" stroke="#e07a52" stroke-width="2"/>
      <text x="86" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9c4221">「参加してよかった！」</text>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="308" y="130" width="132" height="28" rx="14" fill="#fffdf7" stroke="#2e855e" stroke-width="2"/>
      <text x="374" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#184d36">「班の連携バッチリ！」</text>
    </g>`
    }
    <g class="pop-badge">
      <rect x="102" y="12" width="256" height="28" rx="14" fill="${bannerFill}"/>
      <text x="230" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function afterpartyDoneSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const banner = isBad
    ? "静かに本番を振り返る打ち上げ"
    : isGood
      ? "参加メンバーで「お疲れさま！」"
      : "当日メンバーで感想を語り合う";
  const bannerFill = isBad ? "#5c6878" : "#c85a32";
  const eyes = isBad
    ? `<circle cx="23" cy="22" r="2" fill="#29404b"/><circle cx="33" cy="22" r="2" fill="#29404b"/>`
    : `<path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>`;
  const mouth = isBad
    ? `<path d="M24 30 q4 2 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>`
    : `<path d="M23 29 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>`;
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13AfterpartyWarm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${isBad ? "#f2f0ec" : "#fff4df"}"/>
        <stop offset="100%" stop-color="${isBad ? "#e4dfd7" : "#f7e2c1"}"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13AfterpartyWarm)" stroke="${isBad ? "#b8b0a4" : "#d6aa74"}" stroke-width="2"/>
    <line x1="92" y1="4" x2="92" y2="20" stroke="#8c6239" stroke-width="2.2"/>
    <path d="M76 28 q16-14 32 0 z" fill="${isBad ? "#9c7e62" : "#d97a3a"}" stroke="#7d4a22" stroke-width="1.8"/>
    <ellipse cx="92" cy="31" rx="12" ry="4" fill="#fff4bd" opacity="${isBad ? "0.45" : "0.85"}"/>
    <line x1="368" y1="4" x2="368" y2="20" stroke="#8c6239" stroke-width="2.2"/>
    <path d="M352 28 q16-14 32 0 z" fill="${isBad ? "#9c7e62" : "#d97a3a"}" stroke="#7d4a22" stroke-width="1.8"/>
    <ellipse cx="368" cy="31" rx="12" ry="4" fill="#fff4bd" opacity="${isBad ? "0.45" : "0.85"}"/>
    <g transform="translate(52, 46)">
      <g class="peer-sway">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 22 q0-16 16-16 t16 16" fill="#604231" stroke="#29404b" stroke-width="1.8"/>
        ${eyes}${mouth}
        <path d="M12 40 q16-6 32 0 l4 22 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(152, 42)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="22" r="16.5" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11.5 22 q0-16.5 16.5-16.5 t16.5 16.5" fill="#2b4852" stroke="#29404b" stroke-width="1.8"/>
        ${eyes}${mouth}
        <path d="M12 41 q16-6 32 0 l4 24 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(252, 42)">
      <g class="peer-sway peer-sway-3">
        <circle cx="28" cy="22" r="16.5" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M10 26 q2-20 18-20 t18 20 q-7-8-18-6 t-18 6z" fill="#593a32" stroke="#29404b" stroke-width="1.8"/>
        ${eyes}${mouth}
        <path d="M12 41 q16-6 32 0 l4 24 H8 z" fill="#e07a6b" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(352, 46)">
      <g class="peer-sway">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 22 q0-16 16-16 t16 16" fill="#3c3b4f" stroke="#29404b" stroke-width="1.8"/>
        ${eyes}${mouth}
        <path d="M12 40 q16-6 32 0 l4 22 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <rect x="44" y="104" width="372" height="54" rx="11" fill="#c9935b" stroke="#7d522b" stroke-width="2.5"/>
    <ellipse cx="132" cy="134" rx="34" ry="12" fill="#fffdf7" stroke="#9e744c" stroke-width="2"/>
    <circle cx="122" cy="132" r="6" fill="#e87a5d"/>
    <circle cx="134" cy="130" r="6" fill="#f2c14e"/>
    <circle cx="144" cy="134" r="5" fill="#68a86b"/>
    <ellipse cx="328" cy="134" rx="34" ry="12" fill="#fffdf7" stroke="#9e744c" stroke-width="2"/>
    <circle cx="318" cy="133" r="6" fill="#f4a261"/>
    <circle cx="330" cy="130" r="6" fill="#e87a5d"/>
    <circle cx="340" cy="134" r="5" fill="#f2c14e"/>
    ${
      isBad
        ? `<g transform="translate(204, 114)">
      <rect x="0" y="6" width="22" height="22" rx="4" fill="#fffdf7" stroke="#7d522b" stroke-width="1.8"/>
      <rect x="30" y="6" width="22" height="22" rx="4" fill="#fffdf7" stroke="#7d522b" stroke-width="1.8"/>
      <path class="energy-rise" d="M10 0 q-3-5 0-10 M40 0 q-3-5 0-10" fill="none" stroke="#b5a38e" stroke-width="1.8" stroke-linecap="round"/>
    </g>`
        : `<g transform="translate(194, 82)">
      <g class="${isGood ? "token-hop" : ""}">
        <rect x="6" y="16" width="22" height="32" rx="4" fill="#f4c44e" stroke="#7d522b" stroke-width="2"/>
        <rect x="6" y="14" width="22" height="7" rx="3" fill="#fffdf7"/>
        <rect x="42" y="16" width="22" height="32" rx="4" fill="#f0924e" stroke="#7d522b" stroke-width="2"/>
        <rect x="42" y="14" width="22" height="7" rx="3" fill="#fffdf7"/>
      </g>
    </g>
    <g class="sparkle" fill="#ffd166">
      <polygon points="230,74 233,81 240,84 233,87 230,94 227,87 220,84 227,81"/>
    </g>`
    }
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="28" rx="14" fill="${bannerFill}" stroke="${isBad ? "#d4cec5" : "#ffe49e"}" stroke-width="2"/>
      <text x="230" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${banner}</text>
    </g>
  </svg>`;
}

function summerCampAllDoneSVG(tone: Tone): string {
  const isGood = tone === "good";
  const banner = isGood
    ? "FairWind全体で夏合宿＆熱い夜語り！"
    : "夏合宿のレクと夜語りで新しい出会い！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13SummerCampNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#13233e"/>
        <stop offset="60%" stop-color="#254269"/>
        <stop offset="100%" stop-color="#375d80"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13SummerCampNight)" stroke="#5f7fa6" stroke-width="2"/>
    <circle cx="48" cy="34" r="14" fill="#fff2b2"/>
    <circle cx="55" cy="30" r="12" fill="#182c4d"/>
    <circle cx="116" cy="24" r="2" fill="#fff6cc"/>
    <circle cx="176" cy="40" r="1.8" fill="#d8f0ff"/>
    <circle cx="294" cy="24" r="2" fill="#fff6cc"/>
    <circle cx="352" cy="42" r="1.8" fill="#d8f0ff"/>
    <circle cx="422" cy="26" r="2.2" fill="#fff6cc"/>
    <g class="sparkle" fill="#ffd166">
      <polygon points="88,42 91,49 98,52 91,55 88,62 85,55 78,52 85,49"/>
    </g>
    <g class="sparkle sparkle-2" fill="#8ce8c4">
      <polygon points="396,36 399,43 406,46 399,49 396,56 393,49 386,46 393,43"/>
    </g>
    <path d="M4 118 L92 70 L186 112 L278 66 L372 106 L456 76 L456 172 L4 172 Z" fill="#193832"/>
    <path d="M4 134 Q230 116 456 134 L456 172 L4 172 Z" fill="#234c42"/>
    <g transform="translate(328, 56)">
      <polygon points="0,34 52,4 104,34" fill="#7c4e32" stroke="#362216" stroke-width="2"/>
      <rect x="10" y="34" width="84" height="50" rx="3" fill="#c99f6e" stroke="#4a311e" stroke-width="2"/>
      <rect x="22" y="46" width="18" height="16" rx="2" fill="#ffe17d" stroke="#5e3e26" stroke-width="1.6"/>
      <rect x="64" y="46" width="18" height="16" rx="2" fill="#ffe17d" stroke="#5e3e26" stroke-width="1.6"/>
      <rect x="44" y="54" width="16" height="30" rx="2" fill="#6b442a"/>
    </g>
    <g transform="translate(26, 90)">
      <g class="peer-sway">
        <circle cx="22" cy="18" r="12" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M10 18 q0-12 12-12 t12 12" fill="#5e4334"/>
        <path d="M10 32 q12-5 24 0 l3 34 H7 z" fill="#e8a24e" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(72, 82)">
      <g class="cheer-jump">
        <circle cx="22" cy="18" r="12.5" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M9.5 18 q0-12.5 12.5-12.5 t12.5 12.5" fill="#2b4852"/>
        <path d="M10 32 q12-5 24 0 l3 40 H7 z" fill="#4b9d93" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(120, 88)">
      <g class="peer-sway peer-sway-2">
        <circle cx="22" cy="18" r="12" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M10 18 q0-12 12-12 t12 12" fill="#3c3b4f"/>
        <path d="M10 32 q12-5 24 0 l3 36 H7 z" fill="#678cb9" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(166, 80)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="22" cy="18" r="12.5" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M9.5 18 q0-12.5 12.5-12.5 t12.5 12.5" fill="#593a32"/>
        <path d="M10 32 q12-5 24 0 l3 42 H7 z" fill="#e07a6b" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(214, 88)">
      <g class="peer-sway peer-sway-3">
        <circle cx="22" cy="18" r="12" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M10 18 q0-12 12-12 t12 12" fill="#2b4852"/>
        <path d="M10 32 q12-5 24 0 l3 36 H7 z" fill="#8b6ec4" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(260, 84)">
      <g class="cheer-jump cheer-jump-3">
        <circle cx="22" cy="18" r="12" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M10 18 q0-12 12-12 t12 12" fill="#604231"/>
        <path d="M10 32 q12-5 24 0 l3 38 H7 z" fill="#5ea878" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(402, 92)">
      <g class="peer-sway peer-sway-2">
        <circle cx="20" cy="18" r="11.5" fill="#f6d3b4" stroke="#182430" stroke-width="1.8"/>
        <path d="M8.5 18 q0-11.5 11.5-11.5 t11.5 11.5" fill="#3c3b4f"/>
        <path d="M9 31 q11-5 22 0 l3 32 H6 z" fill="#f0b93c" stroke="#182430" stroke-width="1.8"/>
      </g>
    </g>
    <g transform="translate(310, 128)">
      <ellipse cx="18" cy="24" rx="18" ry="6" fill="#4f3524"/>
      <g class="sparkle sparkle-3">
        <path d="M18 2 q11 10 6 20 q-6 4-12 0 q-5-10 6-20 z" fill="#ff9636"/>
        <path d="M18 9 q6 6 3 12 q-3 2-6 0 q-3-6 3-12 z" fill="#ffe17d"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="98" y="12" width="264" height="28" rx="14" fill="#245746" stroke="#ffd166" stroke-width="2"/>
      <text x="230" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${banner}</text>
    </g>
  </svg>`;
}

function clubLocalInfoDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f4e8" stroke="#d1c29b" stroke-width="2"/>
    <g transform="translate(22, 16)">
      <rect x="0" y="0" width="94" height="66" rx="6" fill="#d9eef8" stroke="#8a7456" stroke-width="2.2"/>
      <line x1="47" y1="0" x2="47" y2="66" stroke="#8a7456" stroke-width="1.8"/>
      <line x1="0" y1="33" x2="94" y2="33" stroke="#8a7456" stroke-width="1.8"/>
      <ellipse cx="26" cy="18" rx="12" ry="5" fill="#fffdf7" opacity="0.88"/>
      <ellipse cx="68" cy="22" rx="10" ry="4" fill="#fffdf7" opacity="0.82"/>
    </g>
    <g transform="translate(358, 16)">
      <rect x="0" y="0" width="78" height="68" rx="5" fill="#e8dbc0" stroke="#9e8056" stroke-width="2"/>
      <line x1="4" y1="24" x2="74" y2="24" stroke="#9e8056" stroke-width="1.8"/>
      <line x1="4" y1="46" x2="74" y2="46" stroke="#9e8056" stroke-width="1.8"/>
      <rect x="10" y="6" width="10" height="16" rx="2" fill="#4b9d93"/>
      <rect x="22" y="8" width="9" height="14" rx="2" fill="#e8a24e"/>
      <rect x="34" y="6" width="11" height="16" rx="2" fill="#678cb9"/>
      <rect x="14" y="28" width="24" height="14" rx="2" fill="#fffdf7" stroke="#b8a27c" stroke-width="1.2"/>
      <rect x="44" y="30" width="18" height="12" rx="2" fill="#d97a5b"/>
    </g>
    <g transform="translate(106, 40)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 24 q0-18 18-18 t18 18 q-9-7-18-5 t-18 5z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="24" cy="25" r="2.2" fill="#29404b"/>
        <circle cx="36" cy="25" r="2.2" fill="#29404b"/>
        <path d="M25 33 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l5 28 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(292, 40)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 24 q0-18 18-18 t18 18 q-8-7-18-6 t-18 6z" fill="#5e4132" stroke="#29404b" stroke-width="2"/>
        <path d="M21 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l5 28 H7 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <rect x="40" y="106" width="380" height="54" rx="10" fill="#d9ba8c" stroke="#8f6c41" stroke-width="2.4"/>
    <g transform="translate(152, 96)">
      <path d="M4 12 L48 6 L92 12 L134 6 L134 52 L92 58 L48 52 L4 58 Z" fill="#fffdf7" stroke="#537868" stroke-width="2.2"/>
      <path d="M48 6 V52 M92 12 V58" stroke="#c8d8ce" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path class="data-line data-line-1" d="M20 44 Q52 24 80 34 T118 22" fill="none" stroke="#4b9d93" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="72" cy="31" r="5" fill="#d96240" stroke="#fff" stroke-width="1.6"/>
    </g>
    <g transform="translate(62, 110)">
      <rect x="0" y="4" width="66" height="40" rx="5" fill="#fffdf7" stroke="#4f6d61" stroke-width="2"/>
      <line class="data-line data-line-2" x1="10" y1="16" x2="54" y2="16" stroke="#245746" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="10" y1="26" x2="48" y2="26" stroke="#7ea294" stroke-width="2.4" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="10" y1="36" x2="42" y2="36" stroke="#e07a52" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(336, 114)">
      <rect x="0" y="8" width="24" height="24" rx="4" fill="#fffdf7" stroke="#5c7b6e" stroke-width="2"/>
      <path d="M24 13 q8 0 8 7 t-8 7" fill="none" stroke="#5c7b6e" stroke-width="2"/>
      <g class="energy-rise">
        <path d="M8 3 q-3-6 1-11 M16 4 q-3-6 1-11" fill="none" stroke="#9ab5a8" stroke-width="2" stroke-linecap="round"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="130" y="12" width="200" height="30" rx="15" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <text x="230" y="31" text-anchor="middle" font-size="11.5" font-weight="900" fill="#184d36">「その高校、地元の近く！」</text>
    </g>
    <g class="pop-badge">
      <rect x="304" y="84" width="122" height="24" rx="12" fill="#2563a8"/>
      <text x="365" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">部室で地元メモ!</text>
    </g>
  </svg>`;
}

function bicycleParkStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13ParkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c9ebfa"/>
        <stop offset="68%" stop-color="#e8f6ee"/>
        <stop offset="100%" stop-color="#d7edd2"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13ParkSky)" stroke="#98c4a6" stroke-width="2"/>
    <ellipse cx="104" cy="30" rx="28" ry="10" fill="#fffdf8" opacity="0.92"/>
    <ellipse cx="126" cy="28" rx="18" ry="8" fill="#fffdf8" opacity="0.92"/>
    <ellipse cx="336" cy="28" rx="24" ry="9" fill="#fffdf8" opacity="0.88"/>
    <rect x="4" y="104" width="452" height="68" rx="8" fill="#8cc47e"/>
    <ellipse cx="334" cy="134" rx="102" ry="26" fill="#77bee0" stroke="#5398ba" stroke-width="2"/>
    <path d="M266 134 q24-6 48 0 t48 0" fill="none" stroke="#d4f0fc" stroke-width="2" stroke-linecap="round"/>
    <g transform="translate(328, 114)">
      <g class="peer-sway">
        <ellipse cx="16" cy="14" rx="11" ry="6" fill="#fffdf7" stroke="#3c5e70" stroke-width="1.6"/>
        <circle cx="24" cy="8" r="5" fill="#fffdf7" stroke="#3c5e70" stroke-width="1.6"/>
        <polygon points="29,8 35,9.5 29,11" fill="#e89a3c"/>
        <circle cx="25" cy="7" r="1.1" fill="#29404b"/>
      </g>
    </g>
    <g transform="translate(22, 22)">
      <rect x="20" y="54" width="10" height="46" fill="#7d5c3e"/>
      <circle cx="25" cy="42" r="24" fill="#4f915b"/>
      <circle cx="10" cy="50" r="15" fill="#68ab6c"/>
      <circle cx="40" cy="48" r="16" fill="#75b874"/>
    </g>
    <g transform="translate(382, 24)">
      <rect x="20" y="52" width="10" height="44" fill="#7d5c3e"/>
      <circle cx="25" cy="40" r="23" fill="#4f915b"/>
      <circle cx="12" cy="48" r="15" fill="#75b874"/>
    </g>
    <g transform="translate(184, 78)">
      <rect x="0" y="20" width="96" height="10" rx="3" fill="#b88450" stroke="#6e4b28" stroke-width="1.8"/>
      <rect x="0" y="34" width="96" height="10" rx="3" fill="#c9955e" stroke="#6e4b28" stroke-width="1.8"/>
      <line x1="12" y1="20" x2="12" y2="56" stroke="#5c4228" stroke-width="4" stroke-linecap="round"/>
      <line x1="84" y1="20" x2="84" y2="56" stroke="#5c4228" stroke-width="4" stroke-linecap="round"/>
      <g transform="translate(14, 2)">
        <g>
          <path d="M4 32 L10 10 H32 L38 32 Z" fill="#f2d6a7" stroke="#8f6435" stroke-width="1.8" stroke-linejoin="round"/>
          <ellipse cx="21" cy="10" rx="10" ry="6" fill="#e09a4a" stroke="#8f5820" stroke-width="1.6"/>
          <path d="M15 9 q6-3 12 0" fill="none" stroke="#fff3d1" stroke-width="1.6" stroke-linecap="round"/>
          <text x="21" y="26" text-anchor="middle" font-size="6.5" font-weight="900" fill="#6b441c">ルルソール</text>
        </g>
      </g>
      <rect x="64" y="14" width="14" height="22" rx="4" fill="#4b9d93" stroke="#244a45" stroke-width="1.8"/>
      <rect x="66" y="10" width="10" height="5" rx="2" fill="#244a45"/>
    </g>
    <g transform="translate(46, 86)">
      <g transform="translate(26, 48)">
        <g class="board-wheel">
          <circle cx="0" cy="0" r="22" fill="none" stroke="#29404b" stroke-width="3.6"/>
          <line x1="-20" y1="0" x2="20" y2="0" stroke="#7d96a3" stroke-width="1.4"/>
          <line x1="0" y1="-20" x2="0" y2="20" stroke="#7d96a3" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="4" fill="#29404b"/>
        </g>
      </g>
      <g transform="translate(104, 48)">
        <g class="board-wheel">
          <circle cx="0" cy="0" r="22" fill="none" stroke="#29404b" stroke-width="3.6"/>
          <line x1="-20" y1="0" x2="20" y2="0" stroke="#7d96a3" stroke-width="1.4"/>
          <line x1="0" y1="-20" x2="0" y2="20" stroke="#7d96a3" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="4" fill="#29404b"/>
        </g>
      </g>
      <path d="M26 48 L56 18 L92 18 L64 48 Z M56 18 L48 6 M92 18 L104 48 M92 18 L98 6 H112" fill="none" stroke="#d95f43" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="40" y1="6" x2="58" y2="6" stroke="#29404b" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="154,32 157,39 164,42 157,45 154,52 151,45 144,42 151,39"/>
    </g>
    <g class="pop-badge">
      <rect x="148" y="14" width="164" height="28" rx="14" fill="#245746"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">自転車とパンで公園ランチ</text>
    </g>
  </svg>`;
}

function boulderingStorySVG(tone: Tone): string {
  const isTop = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef3f7" stroke="#a6bdd0" stroke-width="2"/>
    <g transform="translate(20, 16)">
      <rect x="0" y="0" width="96" height="58" rx="5" fill="#cde1f0" stroke="#7b96ad" stroke-width="2"/>
      <line x1="48" y1="0" x2="48" y2="58" stroke="#7b96ad" stroke-width="1.6"/>
      <line class="data-line data-line-1" x1="16" y1="12" x2="10" y2="26" stroke="#6290b5" stroke-width="1.8" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="36" y1="20" x2="30" y2="34" stroke="#6290b5" stroke-width="1.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="66" y1="14" x2="60" y2="28" stroke="#6290b5" stroke-width="1.8" stroke-linecap="round"/>
      <line class="data-line data-line-4" x1="82" y1="24" x2="76" y2="38" stroke="#6290b5" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <polygon points="136,12 436,12 448,144 124,144" fill="#f7f2e6" stroke="#b8a88d" stroke-width="2.4"/>
    <line x1="236" y1="12" x2="226" y2="144" stroke="#dfd3bd" stroke-width="2"/>
    <line x1="342" y1="12" x2="350" y2="144" stroke="#dfd3bd" stroke-width="2"/>
    <rect x="112" y="142" width="336" height="24" rx="7" fill="#3a5a75" stroke="#233a4f" stroke-width="2.2"/>
    <g class="check-pop check-1">
      <ellipse cx="182" cy="118" rx="11" ry="7" fill="#4b9d93" stroke="#245746" stroke-width="1.8"/>
      <ellipse cx="212" cy="86" rx="12" ry="7.5" fill="#e8a24e" stroke="#8a5a1d" stroke-width="1.8"/>
      <ellipse cx="174" cy="54" rx="10" ry="6.5" fill="#678cb9" stroke="#2c486b" stroke-width="1.8"/>
    </g>
    <g class="check-pop check-2">
      <ellipse cx="268" cy="114" rx="11" ry="7" fill="#e06b5c" stroke="#8c2e23" stroke-width="1.8"/>
      <ellipse cx="308" cy="96" rx="12" ry="7.5" fill="#f2c14e" stroke="#8f6b18" stroke-width="1.8"/>
      <ellipse cx="294" cy="60" rx="11" ry="7" fill="#4b9d93" stroke="#245746" stroke-width="1.8"/>
    </g>
    <g class="check-pop check-3">
      <ellipse cx="378" cy="108" rx="11" ry="7" fill="#8b6ec4" stroke="#4c357a" stroke-width="1.8"/>
      <ellipse cx="394" cy="68" rx="12" ry="7" fill="#e8a24e" stroke="#8a5a1d" stroke-width="1.8"/>
      <rect x="260" y="24" width="38" height="18" rx="8" fill="#d94f3d" stroke="#7d2217" stroke-width="2"/>
      <text x="279" y="36.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">TOP!</text>
    </g>
    <g transform="translate(${isTop ? "216, 40" : "198, 56"})">
      <g class="${isTop ? "cheer-jump" : "peer-sway"}">
        <path d="M22 44 L44 10" stroke="#4b9d93" stroke-width="8.5" stroke-linecap="round"/>
        <path d="M12 52 L-6 36" stroke="#4b9d93" stroke-width="8" stroke-linecap="round"/>
        <path d="M14 78 L2 102 M28 78 L42 96" stroke="#2c4252" stroke-width="8.5" stroke-linecap="round"/>
        <circle cx="20" cy="28" r="15" fill="#f6d3b4" stroke="#29404b" stroke-width="2.1"/>
        <path d="M5 28 q0-15 15-15 t15 15 q-7-6-15-5 t-15 5z" fill="#2b4852" stroke="#29404b" stroke-width="1.8"/>
        <path d="M13 28 q2.5-3.5 5 0 M23 28 q2.5-3.5 5 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M16 35 q4 4 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M7 46 q13-6 26 0 l3 34 H4 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.1"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="316,24 319,31 326,34 319,37 316,44 313,37 306,34 313,31"/>
    </g>
    <g class="pop-badge">
      <rect x="14" y="102" width="102" height="28" rx="14" fill="${isTop ? "#245746" : "#3a5a75"}"/>
      <text x="65" y="120" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${isTop ? "完登 TOP!" : "足順を試行中…"}</text>
    </g>
  </svg>`;
}

function cafeteriaMenuStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13CafeSun" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff8ea"/>
        <stop offset="100%" stop-color="#f2f6eb"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13CafeSun)" stroke="#d2c39e" stroke-width="2"/>
    <g transform="translate(24, 14)">
      <rect x="0" y="0" width="144" height="72" rx="6" fill="#d4eefc" stroke="#96ab9a" stroke-width="2.2"/>
      <line x1="72" y1="0" x2="72" y2="72" stroke="#96ab9a" stroke-width="1.8"/>
      <circle cx="32" cy="54" r="16" fill="#6aa86b"/>
      <circle cx="54" cy="58" r="13" fill="#7ebd79"/>
      <circle cx="114" cy="54" r="15" fill="#6aa86b"/>
    </g>
    <g transform="translate(332, 16)">
      <g class="sticky-note sticky-1">
        <rect x="0" y="0" width="104" height="58" rx="7" fill="#fffdf7" stroke="#d96b43" stroke-width="2.2"/>
        <rect x="0" y="0" width="104" height="20" rx="5" fill="#d96b43"/>
        <text x="52" y="13.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">限定300食フェア</text>
        <text x="52" y="37" text-anchor="middle" font-size="11" font-weight="900" fill="#8f3618">駒場食堂 150円丼</text>
        <text x="52" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="#6b5647">売り切れ前に急げ!</text>
      </g>
    </g>
    <rect x="18" y="96" width="424" height="66" rx="10" fill="#e6cfa8" stroke="#9e7f52" stroke-width="2.4"/>
    <g transform="translate(72, 86)">
      <rect x="0" y="12" width="234" height="60" rx="9" fill="#4b685e" stroke="#2a3f38" stroke-width="2.4"/>
      <rect x="8" y="18" width="218" height="48" rx="6" fill="#5e7f74"/>
      <ellipse cx="72" cy="44" rx="46" ry="18" fill="#fffdf7" stroke="#85968e" stroke-width="2"/>
      <ellipse cx="64" cy="42" rx="22" ry="10" fill="#d97b38" stroke="#8a4414" stroke-width="1.6"/>
      <circle cx="92" cy="40" r="8" fill="#6fb068"/>
      <circle cx="100" cy="46" r="5" fill="#e05a47"/>
      <circle cx="152" cy="46" r="19" fill="#2b3a4a" stroke="#18222e" stroke-width="2"/>
      <circle cx="152" cy="46" r="14" fill="#fffdf7"/>
      <circle cx="198" cy="36" r="13" fill="#8c3b2b" stroke="#521d13" stroke-width="1.8"/>
      <circle cx="198" cy="36" r="9.5" fill="#d69c56"/>
      <rect x="188" y="52" width="24" height="12" rx="3" fill="#fffdf7" stroke="#7a8c82" stroke-width="1.5"/>
      <g class="energy-rise">
        <path d="M56 14 q-5-8 0-16 M74 12 q-5-8 0-16 M198 16 q-4-7 0-14" fill="none" stroke="#d99a62" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(332, 98)">
      <rect x="8" y="14" width="26" height="34" rx="4" fill="#e8f5ec" stroke="#4b8a6b" stroke-width="2"/>
      <rect x="11" y="22" width="20" height="22" rx="2" fill="#8cc485"/>
      <line x1="48" y1="46" x2="72" y2="18" stroke="#8f6435" stroke-width="3" stroke-linecap="round"/>
      <line x1="54" y1="48" x2="78" y2="20" stroke="#8f6435" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="190,26 193,33 200,36 193,39 190,46 187,39 180,36 187,33"/>
    </g>
    <g class="pop-badge">
      <rect x="184" y="48" width="132" height="28" rx="14" fill="#245746"/>
      <text x="250" y="66" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">あったか学食タイム!</text>
    </g>
  </svg>`;
}

function napSunsetDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13NapSunsetWall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fdf1e0"/>
        <stop offset="100%" stop-color="#f4e0c8"/>
      </linearGradient>
      <linearGradient id="v13NapSunsetSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e37e5b"/>
        <stop offset="55%" stop-color="#f7b377"/>
        <stop offset="100%" stop-color="#fde4a8"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13NapSunsetWall)" stroke="#d4a67d" stroke-width="2"/>
    <g transform="translate(260, 14)">
      <rect x="0" y="0" width="174" height="94" rx="7" fill="url(#v13NapSunsetSky)" stroke="#8c623d" stroke-width="2.6"/>
      <circle cx="122" cy="64" r="20" fill="#fff3bd" opacity="0.92"/>
      <path d="M2 74 Q54 62 110 74 T172 68 L172 92 L2 92 Z" fill="#825648" opacity="0.65"/>
      <line x1="87" y1="0" x2="87" y2="94" stroke="#8c623d" stroke-width="2.2"/>
      <line x1="0" y1="47" x2="174" y2="47" stroke="#8c623d" stroke-width="2"/>
    </g>
    <polygon points="260,108 434,108 358,168 158,168" fill="#ffb86c" opacity="0.22"/>
    <g transform="translate(26, 20)">
      <circle cx="28" cy="28" r="22" fill="#fffdf7" stroke="#8c623d" stroke-width="2.6"/>
      <line x1="28" y1="28" x2="36" y2="38" stroke="#29404b" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="28" y1="28" x2="28" y2="43" stroke="#c84c2e" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="28" cy="28" r="2.6" fill="#29404b"/>
      <rect x="4" y="54" width="48" height="16" rx="8" fill="#b85428"/>
      <text x="28" y="65.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">17:30</text>
    </g>
    <g transform="translate(96, 42)">
      <rect x="18" y="46" width="12" height="68" rx="4" fill="#7c5b3b" stroke="#4f3720" stroke-width="2"/>
      <rect x="18" y="86" width="70" height="12" rx="4" fill="#8b6948" stroke="#4f3720" stroke-width="2"/>
      <line x1="26" y1="98" x2="26" y2="122" stroke="#4f3720" stroke-width="5" stroke-linecap="round"/>
      <line x1="80" y1="98" x2="80" y2="122" stroke="#4f3720" stroke-width="5" stroke-linecap="round"/>
      <g class="cheer-jump">
        <path d="M36 58 L14 26" stroke="#4b9d93" stroke-width="9" stroke-linecap="round"/>
        <path d="M74 58 L96 26" stroke="#4b9d93" stroke-width="9" stroke-linecap="round"/>
        <circle cx="55" cy="34" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M36 34 q0-19 19-19 t19 19 q-10-8-19-6 t-19 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M46 34 q3-4 6 0 M58 34 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M49 42 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M36 56 q19-7 38 0 l5 30 H31 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(220, 126)">
      <rect x="0" y="14" width="212" height="26" rx="6" fill="#d4b085" stroke="#8a633b" stroke-width="2"/>
      <rect x="20" y="2" width="58" height="14" rx="3" fill="#678cb9" stroke="#29404b" stroke-width="1.6"/>
      <rect x="94" y="0" width="44" height="18" rx="4" fill="#fffdf7" stroke="#c85a32" stroke-width="1.8"/>
      <rect x="94" y="7" width="44" height="5" fill="#e87a5d"/>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="212,48 215,55 222,58 215,61 212,68 209,61 202,58 209,55"/>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="152" height="26" rx="13" fill="#b85428"/>
      <text x="172" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">夕焼けの部室でスッキリ!</text>
    </g>
  </svg>`;
}

function runningStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13RiverSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bfe5fa"/>
        <stop offset="65%" stop-color="#e5f4f8"/>
        <stop offset="100%" stop-color="#f7f2dc"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13RiverSky)" stroke="#8ebcd4" stroke-width="2"/>
    <circle cx="394" cy="38" r="20" fill="#fff1b0" opacity="0.92"/>
    <rect x="4" y="88" width="452" height="30" fill="#6db5db"/>
    <path d="M18 100 q26-5 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0" fill="none" stroke="#d8f3ff" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="4" y="114" width="452" height="58" rx="8" fill="#8cc27e"/>
    <polygon points="4,126 456,120 456,158 4,166" fill="#dfd5c3" stroke="#b3a48b" stroke-width="2"/>
    <line class="data-line data-line-1" x1="20" y1="145" x2="438" y2="139" stroke="#fffdf7" stroke-width="3" stroke-dasharray="18 14" stroke-linecap="round"/>
    <g transform="translate(36, 42)">
      <rect x="14" y="30" width="8" height="26" fill="#7a593c"/>
      <circle cx="18" cy="24" r="16" fill="#528e5c"/>
    </g>
    <g transform="translate(310, 44)">
      <rect x="14" y="28" width="8" height="24" fill="#7a593c"/>
      <circle cx="18" cy="22" r="15" fill="#5c9963"/>
    </g>
    <g class="energy-rise">
      <line x1="94" y1="84" x2="146" y2="84" stroke="#4b9d93" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="80" y1="98" x2="136" y2="98" stroke="#678cb9" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="102" y1="112" x2="148" y2="112" stroke="#4b9d93" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(178, 42)">
      <g class="token-hop">
        <path d="M40 78 L20 100 M48 78 L72 96" stroke="#2c4252" stroke-width="9" stroke-linecap="round"/>
        <path d="M36 52 L16 64 M54 52 L74 42" stroke="#4b9d93" stroke-width="8.5" stroke-linecap="round"/>
        <circle cx="48" cy="26" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M31 26 q0-17 17-17 t17 17 q-9-7-17-5 t-17 5z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="52" cy="27" r="2.2" fill="#29404b"/>
        <path d="M48 34 q5 4 9 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M34 45 q14-6 28 0 l-4 34 H30 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="128" y="14" width="204" height="28" rx="14" fill="#245746"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">川沿いを自分のペースで快走！</text>
    </g>
  </svg>`;
}

function commutePracticeStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf2f6" stroke="#a6bac9" stroke-width="2"/>
    <rect x="20" y="20" width="420" height="72" rx="8" fill="#d5eaf7" stroke="#6f8799" stroke-width="2.4"/>
    <path d="M22 68 L62 68 L62 42 L94 42 L94 68 L138 68 L138 48 L174 48 L174 68 L280 68 L280 38 L318 38 L318 68 L438 68 L438 90 L22 90 Z" fill="#9fb9cc"/>
    <line x1="16" y1="16" x2="444" y2="16" stroke="#536878" stroke-width="3.2"/>
    <g transform="translate(82, 16)">
      <g class="peer-sway">
        <line x1="0" y1="0" x2="0" y2="20" stroke="#536878" stroke-width="2.2"/>
        <circle cx="0" cy="27" r="7" fill="none" stroke="#fffdf7" stroke-width="3"/>
      </g>
    </g>
    <g transform="translate(230, 16)">
      <g class="peer-sway peer-sway-2">
        <line x1="0" y1="0" x2="0" y2="20" stroke="#536878" stroke-width="2.2"/>
        <circle cx="0" cy="27" r="7" fill="none" stroke="#fffdf7" stroke-width="3"/>
      </g>
    </g>
    <g transform="translate(378, 16)">
      <g class="peer-sway peer-sway-3">
        <line x1="0" y1="0" x2="0" y2="20" stroke="#536878" stroke-width="2.2"/>
        <circle cx="0" cy="27" r="7" fill="none" stroke="#fffdf7" stroke-width="3"/>
      </g>
    </g>
    <rect x="20" y="132" width="420" height="32" rx="8" fill="#4f7c6b" stroke="#2c4d41" stroke-width="2.2"/>
    <g transform="translate(86, 62)">
      <g class="head-bob">
        <circle cx="34" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 24 q0-19 19-19 t19 19 q-9-8-19-6 t-19 6z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="27" cy="25" r="2.2" fill="#29404b"/>
        <circle cx="41" cy="25" r="2.2" fill="#29404b"/>
        <ellipse cx="22" cy="31" rx="5" ry="2.8" fill="#e86f6888"/>
        <ellipse cx="46" cy="31" rx="5" ry="2.8" fill="#e86f6888"/>
        <circle cx="34" cy="34" r="2.6" fill="#d96b62"/>
      </g>
      <path d="M14 46 q20-7 40 0 l5 30 H9 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      <rect x="44" y="50" width="28" height="22" rx="3" fill="#fffdf7" stroke="#2563a8" stroke-width="1.8"/>
      <line x1="50" y1="58" x2="66" y2="58" stroke="#6286a8" stroke-width="2" stroke-linecap="round"/>
      <line x1="50" y1="64" x2="62" y2="64" stroke="#6286a8" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g transform="translate(316, 66)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#4f5666" stroke="#29404b" stroke-width="1.8"/>
        <circle cx="23" cy="25" r="2.1" fill="#29404b"/>
        <circle cx="33" cy="25" r="2.1" fill="#29404b"/>
        <line x1="25" y1="33" x2="33" y2="33" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 44 q18-6 36 0 l4 26 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="142" y="34" width="152" height="34" rx="14" fill="#fffdf7" stroke="#d96254" stroke-width="2.2"/>
      <text x="218" y="55" text-anchor="middle" font-size="10.5" font-weight="900" fill="#a83528">"Today I'll talk..."</text>
    </g>
    <g class="pop-badge">
      <rect x="304" y="36" width="60" height="24" rx="12" fill="#1d3557"/>
      <text x="334" y="52" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">チラッ…</text>
    </g>
  </svg>`;
}

function homeSlackStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13HomeWarmBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fdf4e6"/>
        <stop offset="100%" stop-color="#f3e9d6"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13HomeWarmBg)" stroke="#d6bc92" stroke-width="2"/>
    <line x1="378" y1="4" x2="378" y2="20" stroke="#8f6b43" stroke-width="2.2"/>
    <path d="M358 32 q20-18 40 0 z" fill="#e8a24e" stroke="#8f5d24" stroke-width="2"/>
    <ellipse cx="378" cy="35" rx="14" ry="4" fill="#fff6c7" opacity="0.9"/>
    <g transform="translate(22, 34)">
      <rect x="0" y="30" width="118" height="58" rx="12" fill="#d9976c" stroke="#8a5634" stroke-width="2.2"/>
      <rect x="12" y="48" width="94" height="32" rx="8" fill="#e6ac83" stroke="#8a5634" stroke-width="1.8"/>
      <rect x="16" y="36" width="28" height="22" rx="6" fill="#fff4d6" stroke="#b8985a" stroke-width="1.6"/>
    </g>
    <rect x="34" y="114" width="392" height="46" rx="9" fill="#c9a374" stroke="#7d5c35" stroke-width="2.4"/>
    <g transform="translate(132, 34)">
      <rect x="0" y="0" width="184" height="90" rx="8" fill="#253647" stroke="#182430" stroke-width="2.4"/>
      <rect x="8" y="8" width="168" height="74" rx="4" fill="#fffdf7"/>
      <rect x="8" y="8" width="54" height="74" rx="3" fill="#3a2845"/>
      <circle class="v13-blink" cx="20" cy="20" r="3.5" fill="#4ec99b"/>
      <text x="38" y="23" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff">Slack</text>
      <line x1="16" y1="36" x2="52" y2="36" stroke="#a695b3" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="16" y1="48" x2="48" y2="48" stroke="#a695b3" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="16" y1="60" x2="50" y2="60" stroke="#e8a24e" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="68" y="14" width="102" height="18" rx="3" fill="#245746"/>
      <text x="119" y="26" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">企画スライド確認</text>
      <line class="data-line data-line-1" x1="74" y1="44" x2="160" y2="44" stroke="#4b9d93" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="74" y1="58" x2="148" y2="58" stroke="#85a697" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="74" y1="70" x2="132" y2="70" stroke="#e07a52" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-12 90 H196 L186 100 H-2 Z" fill="#90a5b2" stroke="#253647" stroke-width="2"/>
    </g>
    <g transform="translate(342, 86)">
      <rect x="8" y="12" width="32" height="28" rx="5" fill="#fffdf7" stroke="#6c523c" stroke-width="2.2"/>
      <path d="M40 18 q10 0 10 8 t-10 8" fill="none" stroke="#6c523c" stroke-width="2.2"/>
      <g class="energy-rise">
        <path d="M18 4 q-4-7 0-14 M29 6 q-4-7 0-14" fill="none" stroke="#c99563" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="26" y="12" width="154" height="28" rx="14" fill="#fffdf7" stroke="#c88642" stroke-width="2"/>
      <text x="103" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#824c1a">「実家でほっと一息」</text>
    </g>
    <g class="pop-badge">
      <rect x="284" y="130" width="140" height="24" rx="12" fill="${isDone ? "#245746" : "#5c7080"}"/>
      <text x="354" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${isDone ? "返信完了・またひと眠り" : "実家でSlack確認中…"}</text>
    </g>
  </svg>`;
}

function muskanCurryStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf4e7" stroke="#d8ad78" stroke-width="2"/>
    <path d="M16 14 H444 V36 Q418 46 392 36 Q366 46 340 36 Q314 46 288 36 Q262 46 236 36 Q210 46 184 36 Q158 46 132 36 Q106 46 80 36 Q54 46 28 36 L16 36 Z" fill="#c95b2b" stroke="#7d3112" stroke-width="2"/>
    <rect x="174" y="17" width="112" height="18" rx="6" fill="#fffdf7" stroke="#7d3112" stroke-width="1.5"/>
    <text x="230" y="30" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f3412">駒場 ムスカン</text>
    <rect x="26" y="128" width="408" height="34" rx="8" fill="#c99a6b" stroke="#7c542e" stroke-width="2"/>
    <g transform="translate(52, 66)">
      <path d="M10 66 Q-6 42 18 18 Q54 0 92 26 Q102 48 76 68 Q40 76 10 66 Z" fill="#f5d08a" stroke="#a66c2a" stroke-width="2.2"/>
      <ellipse cx="42" cy="36" rx="8" ry="4" fill="#d99a4a" opacity="0.65"/>
      <ellipse cx="64" cy="48" rx="7" ry="3.5" fill="#d99a4a" opacity="0.65"/>
      <circle cx="118" cy="54" r="24" fill="#fffdf7" stroke="#6c4d35" stroke-width="2.2"/>
      <circle cx="118" cy="54" r="19" fill="#d97228"/>
      <path d="M108 50 Q118 42 128 52" fill="none" stroke="#fff2cf" stroke-width="2.4" stroke-linecap="round"/>
      <g class="energy-rise">
        <path d="M110 24 q-4-8 0-16 M124 26 q-4-8 0-16" fill="none" stroke="#d98c4a" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(264, 64)">
      <ellipse cx="72" cy="64" rx="54" ry="18" fill="#fffdf7" stroke="#455f6b" stroke-width="2.2"/>
      <path d="M24 62 Q72 20 120 62 Z" fill="#efc266" stroke="#b57a24" stroke-width="2"/>
      <path d="M44 54 Q66 36 90 52" fill="none" stroke="#d96528" stroke-width="3" stroke-linecap="round"/>
      <circle cx="56" cy="48" r="2.8" fill="#2f7d5f"/>
      <circle cx="76" cy="42" r="2.8" fill="#2f7d5f"/>
      <circle cx="92" cy="52" r="2.8" fill="#c94a29"/>
      <g class="energy-rise energy-2">
        <path d="M62 22 q-4-8 0-16 M82 24 q-4-8 0-16" fill="none" stroke="#d98c4a" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="294" y="44" width="128" height="24" rx="12" fill="#fffdf7" stroke="#b55224" stroke-width="1.8"/>
      <text x="358" y="60" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f3412">「俺はビリヤニ！」</text>
    </g>
  </svg>`;
}

function liveFormatTourSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fdf0e6" : isGood ? "#e8f6ee" : "#eef6f2";
  const border = isBad ? "#d9a07c" : "#89c09d";
  const bannerFill = isBad ? "#c84b2c" : isGood ? "#245746" : "#2563a8";
  const bannerText = isBad
    ? "真夏の暑さと蝉時雨…急いで日陰へ！"
    : isGood
      ? "日陰ルート＆水分補給で快適な見学！"
      : "本郷キャンパスを笑顔で案内！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    <rect x="4" y="114" width="452" height="58" rx="8" fill="${isBad ? "#e8d5bc" : "#dcebd9"}"/>
    <path d="M24 150 Q160 120 292 146 T444 134" fill="none" stroke="${isBad ? "#c99b72" : "#6ba583"}" stroke-width="14" stroke-linecap="round"/>
    <g transform="translate(30, 34)">
      <rect x="12" y="16" width="10" height="68" fill="#a83b2e"/>
      <rect x="78" y="16" width="10" height="68" fill="#a83b2e"/>
      <rect x="0" y="6" width="100" height="14" rx="3" fill="#8f2c22"/>
      <rect x="22" y="28" width="56" height="10" rx="2" fill="#a83b2e"/>
      <text x="50" y="66" text-anchor="middle" font-size="10" font-weight="900" fill="#7d251c">赤門</text>
    </g>
    ${
      isBad
        ? `<circle cx="408" cy="36" r="20" fill="#f7923b" stroke="#d95d24" stroke-width="2.2"/>
    <g class="chat-bubble">
      <rect x="292" y="48" width="132" height="26" rx="12" fill="#fffdf7" stroke="#c84b2c" stroke-width="2"/>
      <text x="358" y="65" text-anchor="middle" font-size="10" font-weight="900" fill="#b83b24">ミーンミンミン…暑っ!</text>
    </g>`
        : `<g transform="translate(352, 26)">
      <rect x="34" y="46" width="12" height="44" rx="3" fill="#7d5939"/>
      <circle cx="40" cy="36" r="28" fill="#5da678" stroke="#2d6e47" stroke-width="2"/>
      <ellipse cx="40" cy="96" rx="38" ry="8" fill="#2d6e47" opacity="0.22"/>
      <text x="40" y="40" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">木陰ルート</text>
    </g>`
    }
    <g transform="translate(166, 62)">
      <g class="${isBad ? "peer-sway" : "cheer-jump"}">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 22 q0-16 16-16 t16 16" fill="#2b4852"/>
        ${
          isBad
            ? `<path d="M20 22 l6 2 M36 22 l-6 2" stroke="#29404b" stroke-width="2"/><path class="sweat-drop" d="M46 12 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>`
            : `<path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/><path d="M23 29 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>`
        }
        <path d="M12 40 q16-6 32 0 l4 32 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(232, 68)">
      <g class="head-bob">
        <circle cx="26" cy="20" r="14" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 20 q0-14 14-14 t14 14" fill="#3a4c66"/>
        <circle cx="21" cy="21" r="1.8" fill="#29404b"/><circle cx="31" cy="21" r="1.8" fill="#29404b"/>
        <path d="M12 36 q14-5 28 0 l3 30 H9 z" fill="#4f6d94" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="28" rx="14" fill="${bannerFill}"/>
      <text x="230" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function liveFormatTripSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fceee8" : isGood ? "#e8f6ee" : "#eff5f8";
  const border = isBad ? "#d69884" : "#87c09d";
  const bannerFill = isBad ? "#c84b2c" : isGood ? "#245746" : "#2563a8";
  const bannerText = isBad
    ? "通信断！黒板と口頭で必死に続行…"
    : isGood
      ? "通信断もローカルPDFへ即切替成功！"
      : "出張先の教室で安定して開会！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    <g transform="translate(28, 48)">
      <rect x="0" y="0" width="224" height="104" rx="7" fill="#1e4a3b" stroke="#8c6239" stroke-width="4"/>
      ${
        isBad
          ? `<text x="112" y="34" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fffdf7">チョークで急きょ板書！</text>
      <line class="data-line data-line-1" x1="24" y1="54" x2="196" y2="54" stroke="#fffdf7" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="24" y1="74" x2="168" y2="74" stroke="#f6d870" stroke-width="2.6" stroke-linecap="round"/>
      <text x="112" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="#cfe8db">スライドなしでも口頭でつなぐ</text>`
          : `<rect x="18" y="14" width="188" height="76" rx="4" fill="#fffdf7"/>
      <rect x="18" y="14" width="188" height="20" rx="3" fill="#2563a8"/>
      <text x="112" y="27.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">ローカルPDF 投影中</text>
      <line class="data-line data-line-1" x1="32" y1="50" x2="188" y2="50" stroke="#245746" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="32" y1="68" x2="164" y2="68" stroke="#6d9986" stroke-width="2.8" stroke-linecap="round"/>`
      }
    </g>
    <g transform="translate(278, 52)">
      ${
        isBad
          ? `<g class="peer-sway">
        <circle cx="48" cy="28" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M29 28 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M38 28 l8 3 M58 28 l-8 3" stroke="#29404b" stroke-width="2.2"/>
        <path class="sweat-drop" d="M70 16 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>
        <path d="M28 50 q20-7 40 0 l6 46 H22 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
      <rect x="92" y="14" width="64" height="34" rx="8" fill="#fff5f2" stroke="#c83e37" stroke-width="2"/>
      <text x="124" y="35" text-anchor="middle" font-size="9.5" font-weight="900" fill="#c83e37">Wi-Fi ✕</text>`
          : `<rect x="8" y="14" width="144" height="76" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="8" y="14" width="144" height="22" rx="6" fill="#245746"/>
      <text x="80" y="29" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">オフライン切替OK</text>
      <g class="check-pop check-1">
        <circle cx="80" cy="60" r="15" fill="#2e855e"/>
        <path d="M73 60 l5 5 9-9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
      </g>`
      }
    </g>
    <g class="pop-badge">
      <rect x="98" y="12" width="264" height="28" rx="14" fill="${bannerFill}"/>
      <text x="230" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function liveFormatOnlineSVG(tone: Tone): string {
  const isBad = tone === "bad";
  const isGood = tone === "good";
  const bg = isBad ? "#fceee8" : isGood ? "#e8f5fc" : "#eef4fa";
  const border = isBad ? "#d69884" : "#8eb5d6";
  const bannerFill = isBad ? "#c84b2c" : isGood ? "#2563a8" : "#245746";
  const bannerText = isBad
    ? "回線不調！予備端末・iPadへ切替対応…"
    : isGood
      ? "画面越しでもチャット＆反応バッチリ！"
      : "オンライン教室でスムーズに開会！";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${bg}" stroke="${border}" stroke-width="2"/>
    <g transform="translate(38, 48)">
      <rect x="0" y="0" width="268" height="106" rx="9" fill="#233647" stroke="#16222e" stroke-width="2.4"/>
      <rect x="10" y="10" width="118" height="40" rx="5" fill="#eaf5f0"/>
      <rect x="140" y="10" width="118" height="40" rx="5" fill="${isBad ? "#fef0ec" : "#ebf3fb"}"/>
      <rect x="10" y="56" width="118" height="40" rx="5" fill="#fff8e8"/>
      <rect x="140" y="56" width="118" height="40" rx="5" fill="#eef4fa"/>
      <circle cx="42" cy="30" r="10" fill="#4b9d93"/><text x="86" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#184d36">班長</text>
      <circle cx="172" cy="30" r="10" fill="${isBad ? "#c84b2c" : "#678cb9"}"/><text x="218" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="${isBad ? "#b83b24" : "#1d3557"}">${isBad ? "再接続中" : "高校生A"}</text>
      <circle cx="42" cy="76" r="10" fill="#e8a24e"/><text x="86" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="#7a4c10">高校生B</text>
      <circle cx="172" cy="76" r="10" fill="#5e9678"/><text x="218" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="#184d36">高校生C</text>
    </g>
    <g transform="translate(324, 52)">
      ${
        isBad
          ? `<rect x="6" y="8" width="88" height="84" rx="10" fill="#32465c" stroke="#1d2b3a" stroke-width="2.2"/>
      <rect x="14" y="18" width="72" height="62" rx="4" fill="#fffdf7"/>
      <text x="50" y="46" text-anchor="middle" font-size="10" font-weight="900" fill="#c84b2c">予備端末</text>
      <text x="50" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#2563a8">切替対応中!</text>
      <circle class="v13-blink" cx="50" cy="86" r="3" fill="#ffdf7e"/>`
          : `<rect x="0" y="6" width="104" height="90" rx="8" fill="#fffdf7" stroke="#2563a8" stroke-width="2"/>
      <text x="52" y="24" text-anchor="middle" font-size="9.5" font-weight="900" fill="#2563a8">チャット欄</text>
      <g class="chat-bubble"><rect x="10" y="32" width="84" height="22" rx="8" fill="#e8f5ee"/><text x="52" y="46" text-anchor="middle" font-size="9" font-weight="800" fill="#184d36">わかりやすい!</text></g>
      <g class="chat-bubble chat-2"><rect x="10" y="62" width="84" height="22" rx="8" fill="#ebf3fb"/><text x="52" y="76" text-anchor="middle" font-size="9" font-weight="800" fill="#1d3557">質問あります!</text></g>`
      }
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="28" rx="14" fill="${bannerFill}"/>
      <text x="230" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${bannerText}</text>
    </g>
  </svg>`;
}

function liveContentZeroSVG(tone: Tone): string {
  const isBad = tone === "bad";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isBad ? "#fceee8" : "#f5f4ea"}" stroke="${isBad ? "#d69884" : "#c7be9e"}" stroke-width="2"/>
    <g transform="translate(56, 54)">
      <g class="peer-sway">
        <circle cx="34" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 24 q0-19 19-19 t19 19" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="27" cy="25" r="2.2" fill="#29404b"/><circle cx="41" cy="25" r="2.2" fill="#29404b"/>
        <path d="M28 34 q6 2 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        ${isBad ? `<path class="sweat-drop" d="M56 14 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>` : ""}
        <path d="M14 46 q20-7 40 0 l5 52 H9 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="148" y="58" width="160" height="44" rx="14" fill="#fffdf7" stroke="#b86b3a" stroke-width="2.2"/>
      <text x="228" y="77" text-anchor="middle" font-size="11" font-weight="900" fill="#8f3d21">まずは自己紹介と質問会！</text>
      <text x="228" y="93" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5e6e78">スライドなし・会話でつなぐ</text>
    </g>
    <g transform="translate(332, 58)">
      <g class="head-bob">
        <circle cx="32" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 22 q0-17 17-17 t17 17" fill="#3a4c66"/>
        <circle cx="26" cy="23" r="2" fill="#29404b"/><circle cx="38" cy="23" r="2" fill="#29404b"/>
        <path d="M14 42 q18-6 36 0 l4 48 H10 z" fill="#4f6d94" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="92" y="12" width="276" height="28" rx="14" fill="${isBad ? "#c84b2c" : "#8c6239"}"/>
      <text x="230" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">制作資料なし…自己紹介と質疑応答で必死に進行</text>
    </g>
  </svg>`;
}

function livePrepCheckZeroSVG(tone: Tone): string {
  const isBad = tone === "bad";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isBad ? "#fceee8" : "#f4f6ea"}" stroke="${isBad ? "#d69884" : "#b8c79c"}" stroke-width="2"/>
    <g transform="translate(46, 48)">
      <rect x="0" y="0" width="186" height="106" rx="9" fill="#fffdf7" stroke="${isBad ? "#c84b2c" : "#5e7a4c"}" stroke-width="2.2"/>
      <rect x="0" y="0" width="186" height="24" rx="7" fill="${isBad ? "#b84a27" : "#5e7a4c"}"/>
      <text x="93" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">口頭進行＆役割メモ</text>
      <line class="data-line data-line-1" x1="18" y1="46" x2="164" y2="46" stroke="#5e7a4c" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="18" y1="66" x2="144" y2="66" stroke="#8aa37c" stroke-width="2.6" stroke-linecap="round"/>
      <text x="93" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="${isBad ? "#b83b24" : "#3a5a2c"}">${isBad ? "資料がなく手探り進行…" : "声掛けと合図で連携！"}</text>
    </g>
    <g transform="translate(268, 56)">
      <g class="peer-sway">
        <circle cx="34" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="28" cy="25" r="2" fill="#29404b"/><circle cx="40" cy="25" r="2" fill="#29404b"/>
        <path d="M14 45 q20-7 40 0 l5 44 H9 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
      <g transform="translate(76, 4)">
        <g class="peer-sway peer-sway-2">
          <circle cx="30" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
          <path d="M14 22 q0-16 16-16 t16 16" fill="#604231"/>
          <circle cx="25" cy="23" r="1.9" fill="#29404b"/><circle cx="35" cy="23" r="1.9" fill="#29404b"/>
          <path d="M14 40 q16-6 32 0 l4 44 H10 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
        </g>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="92" y="12" width="276" height="28" rx="14" fill="${isBad ? "#c83e37" : "#4a7340"}"/>
      <text x="230" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${isBad ? "資料不足で進行が揺らぐ…裏方で必死に補完" : "資料なしでも口頭の役割連携で乗り切った！"}</text>
    </g>
  </svg>`;
}

function liveExtraLocalSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf7ef" stroke="#8cc4a2" stroke-width="2"/>
    <rect class="confetti" x="42" y="20" width="10" height="6" rx="2" fill="#e87a5d"/>
    <rect class="confetti confetti-2" x="404" y="20" width="10" height="6" rx="2" fill="#f2c14e"/>
    <g transform="translate(36, 54)">
      <rect x="0" y="0" width="128" height="92" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <path d="M18 68 Q62 28 110 56" fill="none" stroke="#4b9d93" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="36" cy="54" r="6" fill="#e87a5d"/>
      <circle cx="88" cy="48" r="6" fill="#2563a8"/>
      <text x="64" y="82" text-anchor="middle" font-size="9.5" font-weight="900" fill="#184d36">地元・旅のリアル話題</text>
    </g>
    <g transform="translate(188, 56)">
      <g class="cheer-jump">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 32 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(274, 58)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#3a4c66"/>
        <path d="M22 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 30 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 42 q18-7 36 0 l5 50 H7 z" fill="#4f6d94" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="330" y="64" width="110" height="32" rx="14" fill="#fffdf7" stroke="#e07a52" stroke-width="2"/>
      <text x="385" y="84" text-anchor="middle" font-size="10" font-weight="900" fill="#9c4221">「それ知ってる！」</text>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="28" rx="14" fill="#245746"/>
      <text x="230" y="30" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">地元トークが弾み、一気に距離が縮まった！</text>
    </g>
  </svg>`;
}

function epilogueSurveySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eff7f2" stroke="#9ac6ac" stroke-width="2"/>
    <g transform="translate(40, 22)">
      <rect x="0" y="0" width="218" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="218" height="26" rx="7" fill="#5e4b96"/>
      <text x="109" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">事後アンケート · 高校生の感想</text>
      <rect x="16" y="38" width="186" height="24" rx="6" fill="#eef6f1" stroke="#7cb695" stroke-width="1.4"/>
      <text x="109" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#184d36">「東大がぐっと身近になった！」</text>
      <rect x="16" y="70" width="186" height="24" rx="6" fill="#eef3fb" stroke="#789cc4" stroke-width="1.4"/>
      <text x="109" y="86" text-anchor="middle" font-size="10" font-weight="800" fill="#1d3557">「勉強のやる気がわきました」</text>
      <rect x="16" y="102" width="186" height="20" rx="6" fill="#fff6df" stroke="#d9aa43" stroke-width="1.4"/>
      <text x="109" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7a5410">温かいコメントが続々到着</text>
    </g>
    <g transform="translate(290, 48)">
      <g class="peer-sway">
        <circle cx="52" cy="30" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M30 30 q0-22 22-22 t22 22" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M43 30 q3-4 6 0 M56 30 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M45 39 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 55 q24-8 48 0 l6 48 H22 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="404,34 407,42 415,45 407,48 404,56 401,48 393,45 401,42"/>
    </g>
    <g class="pop-badge">
      <rect x="278" y="14" width="154" height="26" rx="13" fill="#245746"/>
      <text x="355" y="31" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">後日譚 · 届いた感想</text>
    </g>
  </svg>`;
}

function epilogueReportSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef4fa" stroke="#a1bad4" stroke-width="2"/>
    <g transform="translate(56, 20)">
      <rect x="0" y="0" width="212" height="136" rx="9" fill="#fffdf7" stroke="#1d3557" stroke-width="2.4"/>
      <rect x="0" y="0" width="212" height="26" rx="7" fill="#1d3557"/>
      <text x="106" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">企画実施報告書（1か月以内）</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="8.5" fill="#2e855e"/>
        <path d="M20 52 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="56" font-size="11" font-weight="800" fill="#1d3557">当日の写真・アンケート集計</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="8.5" fill="#2e855e"/>
        <path d="M20 84 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="88" font-size="11" font-weight="800" fill="#1d3557">先生へのお礼と改善メモ</text>
      </g>
      <g class="check-pop check-3">
        <circle cx="24" cy="116" r="8.5" fill="#2e855e"/>
        <path d="M20 116 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="120" font-size="11" font-weight="800" fill="#1d3557">締切内に高校へ提出完了！</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="352" cy="88" r="44" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="352" cy="88" r="36" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="352" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="#2563a8">提出完了</text>
      <text x="352" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#1d3557">REPORT OK</text>
    </g>
  </svg>`;
}

function epilogueWikiSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eff6f1" stroke="#9ec4ab" stroke-width="2"/>
    <g transform="translate(40, 22)">
      <rect x="0" y="0" width="248" height="132" rx="9" fill="#233647" stroke="#16222e" stroke-width="2.4"/>
      <rect x="8" y="8" width="232" height="116" rx="5" fill="#fffdf7"/>
      <rect x="8" y="8" width="232" height="22" rx="4" fill="#245746"/>
      <text x="124" y="22.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">FairWind Wiki · 来年の後輩へ</text>
      <line class="data-line data-line-1" x1="22" y1="48" x2="218" y2="48" stroke="#245746" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="22" y1="68" x2="196" y2="68" stroke="#62937f" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="22" y1="88" x2="206" y2="88" stroke="#62937f" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="22" y="100" width="160" height="16" rx="8" fill="#e8f6ee"/>
      <text x="102" y="111.5" text-anchor="middle" font-size="9" font-weight="800" fill="#184d36">班のノウハウを次の代へバトン渡し</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#245746" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#e8f6ee" stroke="#245746" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#245746">Wiki公開</text>
      <text x="364" y="101" text-anchor="middle" font-size="10" font-weight="800" fill="#184d36">NEXT GEN</text>
    </g>
  </svg>`;
}

function epilogueShinkansenSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13ShinkansenSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f7c58e"/>
        <stop offset="100%" stop-color="#fbe4c2"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9eff5" stroke="#9db5ca" stroke-width="2"/>
    <rect x="26" y="42" width="196" height="84" rx="18" fill="url(#v13ShinkansenSky)" stroke="#58708a" stroke-width="4"/>
    <path d="M28 106 L86 82 L148 100 L220 78 L220 124 L28 124 Z" fill="#638275"/>
    <circle cx="176" cy="64" r="11" fill="#fff2b2"/>
    <g transform="translate(248, 44)">
      <rect x="0" y="0" width="176" height="108" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.2"/>
      <rect x="0" y="0" width="176" height="24" rx="7" fill="#2563a8"/>
      <text x="88" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">帰りの新幹線 · 感想を読む</text>
      <line class="data-line data-line-1" x1="16" y1="44" x2="156" y2="44" stroke="#4b9d93" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="62" x2="142" y2="62" stroke="#85a697" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="16" y="76" width="144" height="22" rx="6" fill="#eef6f1"/>
      <text x="88" y="90.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">「遠くから来てくれてありがとう」</text>
    </g>
    <g class="pop-badge">
      <rect x="34" y="12" width="180" height="24" rx="12" fill="#2563a8"/>
      <text x="124" y="28" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">出張帰り · 新幹線の車窓</text>
    </g>
  </svg>`;
}

function contentMakeCTSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f6ee" stroke="#90c2a3" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="246" height="136" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="246" height="26" rx="7" fill="#245746"/>
      <text x="123" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">CT · キャンパス見学ルート設計</text>
      <path class="data-line data-line-1" d="M26 108 Q84 48 142 84 T222 54" fill="none" stroke="#2e855e" stroke-width="4" stroke-linecap="round"/>
      <circle cx="30" cy="106" r="7" fill="#e87a5d"/><text x="30" y="124" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7c3a25">赤門</text>
      <circle cx="132" cy="80" r="7" fill="#f0b93c"/><text x="132" y="100" text-anchor="middle" font-size="8.5" font-weight="800" fill="#7a5410">安田講堂・日陰</text>
      <circle cx="218" cy="54" r="7" fill="#2563a8"/><text x="210" y="42" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1d3557">三四郎池</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#245746" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#e8f6ee" stroke="#245746" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#245746">CT設計OK</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">ROUTE SET</text>
    </g>
  </svg>`;
}

function contentMakePTSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf4fa" stroke="#96bdd6" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="246" height="136" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="246" height="26" rx="7" fill="#2563a8"/>
      <text x="123" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">PT · プレゼン構成＆担当決め</text>
      <g class="check-pop check-1">
        <rect x="16" y="38" width="102" height="38" rx="6" fill="#ebf3fb" stroke="#6c95c4" stroke-width="1.6"/>
        <text x="67" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">① 導入スライド</text>
        <text x="67" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#46688f">担当：決まった！</text>
      </g>
      <g class="check-pop check-2">
        <rect x="128" y="38" width="102" height="38" rx="6" fill="#e8f6ee" stroke="#68a885" stroke-width="1.6"/>
        <text x="179" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">② 本編＆まとめ</text>
        <text x="179" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#356b52">次回初稿持ち寄り</text>
      </g>
      <line class="data-line data-line-1" x1="20" y1="100" x2="226" y2="100" stroke="#2563a8" stroke-width="3" stroke-linecap="round"/>
      <text x="123" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#1d3557">スライドの骨子と役割分担が確定！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#2563a8">PT構成OK</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">SLIDE PLAN</text>
    </g>
  </svg>`;
}

function contentMakePDSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f3effa" stroke="#b5a3d4" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="246" height="136" rx="9" fill="#fffdf7" stroke="#5e4b96" stroke-width="2.4"/>
      <rect x="0" y="0" width="246" height="26" rx="7" fill="#5e4b96"/>
      <text x="123" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">PD · 登壇トーク＆質問カード</text>
      <g class="sticky-note sticky-1">
        <rect x="16" y="40" width="100" height="44" rx="6" fill="#fff3d6" stroke="#d49b46" stroke-width="1.6"/>
        <text x="66" y="59" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">Q. 高校時代の</text>
        <text x="66" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">勉強法は？</text>
      </g>
      <g class="sticky-note sticky-2">
        <rect x="130" y="40" width="100" height="44" rx="6" fill="#e9f4ec" stroke="#62a885" stroke-width="1.6"/>
        <text x="180" y="59" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">Q. 大学生活の</text>
        <text x="180" y="73" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">リアルな1日</text>
      </g>
      <text x="123" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#463578">司会進行と体験談テーマを整理！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#5e4b96" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#f3effa" stroke="#5e4b96" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#5e4b96">PD設計OK</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#463578">TALK PLAN</text>
    </g>
  </svg>`;
}

function contentMakeWSSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5ea" stroke="#d4b784" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="246" height="136" rx="9" fill="#fffdf7" stroke="#b86b24" stroke-width="2.4"/>
      <rect x="0" y="0" width="246" height="26" rx="7" fill="#b86b24"/>
      <text x="123" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">WS · ワークショップ＆記入用紙</text>
      <rect x="18" y="38" width="136" height="84" rx="6" fill="#fffaf0" stroke="#c99c62" stroke-width="1.6"/>
      <text x="86" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">高校生ワークシート</text>
      <line class="data-line data-line-1" x1="28" y1="74" x2="140" y2="74" stroke="#b86b24" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="28" y1="92" x2="132" y2="92" stroke="#d49b46" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="28" y1="108" x2="118" y2="108" stroke="#d49b46" stroke-width="2.6" stroke-linecap="round"/>
      <g class="sticky-note sticky-1">
        <rect x="168" y="44" width="62" height="32" rx="4" fill="#ffe694" stroke="#c8a23c" stroke-width="1.4" transform="rotate(-4 199 60)"/>
        <text x="199" y="64" text-anchor="middle" font-size="9" font-weight="800" fill="#6b4f0f">問い設計</text>
      </g>
      <g class="sticky-note sticky-2">
        <rect x="168" y="84" width="62" height="32" rx="4" fill="#d8f0e4" stroke="#5a9c7c" stroke-width="1.4" transform="rotate(3 199 100)"/>
        <text x="199" y="104" text-anchor="middle" font-size="9" font-weight="800" fill="#184d36">時間配分</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#b86b24" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#fff4e0" stroke="#b86b24" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#b86b24">WS設計OK</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">WORKSHEET</text>
    </g>
  </svg>`;
}

function contentMakeRushSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf2e6" stroke="#d9a578" stroke-width="2"/>
    <g transform="translate(38, 20)">
      <rect x="0" y="0" width="236" height="136" rx="9" fill="#fffdf7" stroke="#c85a2b" stroke-width="2.4"/>
      <rect x="0" y="0" width="236" height="26" rx="7" fill="#c85a2b"/>
      <text x="118" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">突貫作成 · 最低限の骨組み(仮)</text>
      <rect x="18" y="38" width="200" height="24" rx="5" fill="#fff3e6" stroke="#d99a6c" stroke-width="1.5"/>
      <text x="118" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#8f3d1e">1本目の見出しと流れだけ確保！</text>
      <rect x="18" y="70" width="94" height="24" rx="5" fill="#f7f7f7" stroke="#b8b8b8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="65" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#6b6b6b">細部はあとで(仮)</text>
      <rect x="122" y="70" width="96" height="24" rx="5" fill="#f7f7f7" stroke="#b8b8b8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="170" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#6b6b6b">図表は未挿入</text>
      <text x="118" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b84a27">⚠ 白紙回避！仕上げはここから急ぐ</text>
    </g>
    <g transform="translate(310, 44)">
      <g class="peer-sway">
        <circle cx="52" cy="28" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M32 28 q0-20 20-20 t20 20" fill="#2b4852"/>
        <circle cx="45" cy="29" r="2.2" fill="#29404b"/><circle cx="59" cy="29" r="2.2" fill="#29404b"/>
        <path d="M46 38 q6 2 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path class="sweat-drop" d="M76 16 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>
        <path d="M30 50 q22-7 44 0 l5 42 H25 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="296" y="136" width="136" height="24" rx="12" fill="#c85a2b"/>
      <text x="364" y="152" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">骨組み(仮)を死守！</text>
    </g>
  </svg>`;
}

function pdSpeakerStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f2f0fa" stroke="#b4aad6" stroke-width="2"/>
    <g transform="translate(34, 46)">
      <rect x="0" y="0" width="174" height="106" rx="9" fill="#fffdf7" stroke="#e08a3a" stroke-width="2.2"/>
      <circle cx="48" cy="40" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
      <path d="M30 40 q0-18 18-18 t18 18" fill="#604231"/>
      <path d="M30 60 q18-6 36 0 l4 24 H26 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      <text x="122" y="40" text-anchor="middle" font-size="11.5" font-weight="900" fill="#9c4d14">新入生</text>
      <text x="122" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b5442">受験の記憶が</text>
      <text x="122" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b5442">一番フレッシュ！</text>
    </g>
    <text x="230" y="106" text-anchor="middle" font-size="16" font-weight="900" fill="#5e4b96">VS</text>
    <g transform="translate(252, 46)">
      <rect x="0" y="0" width="174" height="106" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.2"/>
      <circle cx="48" cy="40" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
      <path d="M30 40 q0-18 18-18 t18 18" fill="#3a4c66"/>
      <path d="M30 60 q18-6 36 0 l4 24 H26 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      <text x="122" y="40" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1d3557">上級生</text>
      <text x="122" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#465c78">大学生活・進路の</text>
      <text x="122" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#465c78">視野が広い！</text>
    </g>
    <g class="pop-badge">
      <rect x="114" y="12" width="232" height="26" rx="13" fill="#5e4b96"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">PD登壇者、誰に任せる？</text>
    </g>
  </svg>`;
}

function pdSpeakerDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf6f0" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(46, 22)">
      <rect x="0" y="0" width="224" height="132" rx="9" fill="#fffdf7" stroke="#5e4b96" stroke-width="2.4"/>
      <rect x="0" y="0" width="224" height="26" rx="7" fill="#5e4b96"/>
      <text x="112" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">PD登壇者＆2本目の役割確定</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="8.5" fill="#2e855e"/>
        <path d="M20 52 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="56" font-size="11" font-weight="800" fill="#184d36">PD登壇者＆サポート決定</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="8.5" fill="#2e855e"/>
        <path d="M20 84 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="88" font-size="11" font-weight="800" fill="#184d36">2本目の並走制作もスタート</text>
      </g>
      <g class="check-pop check-3">
        <circle cx="24" cy="116" r="8.5" fill="#2e855e"/>
        <path d="M20 116 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="120" font-size="11" font-weight="800" fill="#184d36">班の役割分担がスッキリ！</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="358" cy="88" r="42" fill="#fffdf7" stroke="#5e4b96" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="358" cy="88" r="34" fill="#f3effa" stroke="#5e4b96" stroke-width="2"/>
      <text x="358" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#5e4b96">布陣決定</text>
      <text x="358" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#463578">LINEUP OK</text>
    </g>
  </svg>`;
}

function practiceZeroFrameDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf5e8" stroke="#d9b682" stroke-width="2"/>
    <g transform="translate(52, 20)">
      <rect x="0" y="0" width="228" height="136" rx="9" fill="#fffdf7" stroke="#b86b24" stroke-width="2.4"/>
      <rect x="0" y="0" width="228" height="26" rx="7" fill="#b86b24"/>
      <text x="114" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">進行表の骨組みを急ぎ作成</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="54" r="8.5" fill="#d98a2b"/>
        <path d="M20 54 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="58" font-size="11" font-weight="800" fill="#7c4a0a">白紙から1本目の枠を確保</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="86" r="8.5" fill="#d98a2b"/>
        <path d="M20 86 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="90" font-size="11" font-weight="800" fill="#7c4a0a">導入〜まとめの順番を確定</text>
      </g>
      <text x="114" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b84a27">※ 中身の肉付けはここから急ぐ！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="362" cy="88" r="42" fill="#fffdf7" stroke="#b86b24" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="362" cy="88" r="34" fill="#fff4e0" stroke="#b86b24" stroke-width="2"/>
      <text x="362" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#b86b24">骨組み確保</text>
      <text x="362" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">DRAFT 0→1</text>
    </g>
  </svg>`;
}

function practiceZeroOralDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f3e8" stroke="#cfc09c" stroke-width="2"/>
    <g transform="translate(76, 56)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="26" cy="25" r="2" fill="#29404b"/><circle cx="38" cy="25" r="2" fill="#29404b"/>
        <path d="M12 45 q20-7 40 0 l5 48 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="156" y="54" width="152" height="44" rx="14" fill="#fffdf7" stroke="#8c6239" stroke-width="2"/>
      <text x="232" y="73" text-anchor="middle" font-size="10.5" font-weight="900" fill="#5e3e1e">「次はここを口頭で！」</text>
      <text x="232" y="89" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7a5e42">台本なしで流れを声出し確認</text>
    </g>
    <g transform="translate(328, 56)">
      <g class="peer-sway peer-sway-2">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#604231"/>
        <circle cx="26" cy="25" r="2" fill="#29404b"/><circle cx="38" cy="25" r="2" fill="#29404b"/>
        <path d="M12 45 q20-7 40 0 l5 48 H7 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="28" rx="14" fill="#8c6239"/>
      <text x="230" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">口頭リハーサルで進行イメージを共有</text>
    </g>
  </svg>`;
}

function practiceProvisionalDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e8" stroke="#d8ba84" stroke-width="2"/>
    <g transform="translate(46, 20)">
      <rect x="0" y="0" width="234" height="136" rx="9" fill="#fffdf7" stroke="#9c5e24" stroke-width="2.4"/>
      <rect x="0" y="0" width="234" height="26" rx="7" fill="#9c5e24"/>
      <text x="117" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">仮資料での練習会 · 課題発見</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="8.5" fill="#2e855e"/>
        <path d="M20 52 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="56" font-size="11" font-weight="800" fill="#184d36">1本目の通し＆難所を確認</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="8.5" fill="#d98a2b"/>
        <text x="24" y="88" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">!</text>
        <text x="42" y="88" font-size="11" font-weight="800" fill="#9c4d14">2本目は(仮)のまま残作業あり</text>
      </g>
      <text x="117" y="120" text-anchor="middle" font-size="10" font-weight="800" fill="#7c4a0a">巻き位置と修正ポイントをメモ！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#d98a2b" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#fff6e4" stroke="#d98a2b" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#b86b24">仮リハ完了</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">CHECKED</text>
    </g>
  </svg>`;
}

function readthroughPagesDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e7f6ee" stroke="#8ac09e" stroke-width="2"/>
    <g transform="translate(32, 18)">
      <rect x="0" y="0" width="144" height="114" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="0" width="144" height="24" rx="6" fill="#245746"/>
      <text x="72" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">高校生配布資料</text>
      <text x="72" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#184d36">P.1〜P.12</text>
      <text x="72" y="90" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2e855e">✓ 番号ズレ修正済み</text>
    </g>
    <g transform="translate(200, 48)">
      <g class="check-pop check-1">
        <circle cx="30" cy="30" r="24" fill="#2e855e"/>
        <text x="30" y="37" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">=</text>
      </g>
    </g>
    <g transform="translate(284, 18)">
      <rect x="0" y="0" width="144" height="114" rx="8" fill="#fffdf7" stroke="#2563a8" stroke-width="2.2"/>
      <rect x="0" y="0" width="144" height="24" rx="6" fill="#2563a8"/>
      <text x="72" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">投影スライド・台本</text>
      <text x="72" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d3557">P.1〜P.12</text>
      <text x="72" y="90" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563a8">✓ ページ完全一致！</text>
    </g>
    <g class="pop-badge">
      <rect x="134" y="142" width="192" height="24" rx="12" fill="#245746"/>
      <text x="230" y="158" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">ページ照合・細部チェック完了！</text>
    </g>
  </svg>`;
}

function readthroughBackupDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e9f3fa" stroke="#92b9d6" stroke-width="2"/>
    <g transform="translate(46, 22)">
      <rect x="0" y="0" width="224" height="132" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="224" height="26" rx="7" fill="#2563a8"/>
      <text x="112" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">端末保存＆進行キュー共有</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="8.5" fill="#2e855e"/>
        <path d="M20 52 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="56" font-size="11" font-weight="800" fill="#1d3557">複数PCへローカルPDF保存</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="8.5" fill="#2e855e"/>
        <path d="M20 84 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="88" font-size="11" font-weight="800" fill="#1d3557">通信断でも投影できる控えOK</text>
      </g>
      <g class="check-pop check-3">
        <circle cx="24" cy="116" r="8.5" fill="#2e855e"/>
        <path d="M20 116 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="120" font-size="11" font-weight="800" fill="#1d3557">合図と進行キューを全員共有</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="358" cy="88" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="358" cy="88" r="34" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="358" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#2563a8">控え万全</text>
      <text x="358" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">PDF SAVED</text>
    </g>
  </svg>`;
}

function readthroughOralDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f4e9" stroke="#cfc29e" stroke-width="2"/>
    <g transform="translate(46, 20)">
      <rect x="0" y="0" width="228" height="136" rx="9" fill="#fffdf7" stroke="#8c6239" stroke-width="2.4"/>
      <rect x="0" y="0" width="228" height="26" rx="7" fill="#8c6239"/>
      <text x="114" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">口頭進行＆役割の最終確認</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="54" r="8.5" fill="#2e855e"/>
        <path d="M20 54 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="58" font-size="11" font-weight="800" fill="#5e3e1e">自己紹介と質疑の順番を確認</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="86" r="8.5" fill="#2e855e"/>
        <path d="M20 86 l3 3 5.5-5.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="90" font-size="11" font-weight="800" fill="#5e3e1e">司会・タイムキーパー担当確定</text>
      </g>
      <text x="114" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#8c4a27">※ 資料なしでも声掛けで乗り切る準備</text>
    </g>
    <g class="stamp-slam">
      <circle cx="358" cy="88" r="42" fill="#fffdf7" stroke="#8c6239" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="358" cy="88" r="34" fill="#faf2e4" stroke="#8c6239" stroke-width="2"/>
      <text x="358" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#8c6239">役割確認</text>
      <text x="358" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5e3e1e">ORAL SYNC</text>
    </g>
  </svg>`;
}

function izakayaStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf3e6" stroke="#d4af7e" stroke-width="2"/>
    <g transform="translate(28, 12)">
      <ellipse cx="20" cy="24" rx="14" ry="18" fill="#d94f3d" stroke="#7d251c" stroke-width="1.8"/>
      <rect x="13" y="4" width="14" height="5" rx="2" fill="#3a2820"/>
      <rect x="13" y="41" width="14" height="5" rx="2" fill="#3a2820"/>
      <text x="20" y="28" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fffdf7">酒</text>
    </g>
    <g transform="translate(88, 42)">
      <g class="peer-sway">
        <circle cx="28" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 22 q0-17 17-17 t17 17" fill="#3a4c66"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q16-6 32 0 l4 24 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(202, 38)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 22 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q16-6 32 0 l4 26 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(316, 42)">
      <g class="peer-sway peer-sway-3">
        <circle cx="28" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 22 q0-17 17-17 t17 17" fill="#5e4334"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q16-6 32 0 l4 24 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <rect x="38" y="104" width="384" height="54" rx="10" fill="#c68f58" stroke="#7d522b" stroke-width="2.4"/>
    <ellipse cx="122" cy="132" rx="30" ry="11" fill="#fffdf7" stroke="#7d522b" stroke-width="1.8"/>
    <circle cx="114" cy="131" r="5" fill="#68a86b"/><circle cx="125" cy="130" r="5" fill="#68a86b"/><circle cx="132" cy="134" r="4.5" fill="#4f8f54"/>
    <ellipse cx="338" cy="132" rx="30" ry="11" fill="#fffdf7" stroke="#7d522b" stroke-width="1.8"/>
    <rect x="320" y="126" width="36" height="10" rx="3" fill="#d97a3a"/>
    <g transform="translate(196, 86)">
      <g class="token-hop">
        <rect x="4" y="14" width="20" height="30" rx="4" fill="#f4c44e" stroke="#7d522b" stroke-width="2"/>
        <rect x="4" y="12" width="20" height="6" rx="2.5" fill="#fffdf7"/>
        <rect x="40" y="14" width="20" height="30" rx="4" fill="#f0924e" stroke="#7d522b" stroke-width="2"/>
        <rect x="40" y="12" width="20" height="6" rx="2.5" fill="#fffdf7"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="122" y="12" width="216" height="26" rx="13" fill="#8f3d21"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">上級生だけの居酒屋班会！</text>
    </g>
  </svg>`;
}

function inokashiraWalkStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isDone ? "#eaf6f2" : "#eaf3fa"}" stroke="#98bdd4" stroke-width="2"/>
    <rect x="4" y="114" width="452" height="58" rx="8" fill="#d9dfd5"/>
    <line x1="16" y1="108" x2="444" y2="108" stroke="#6c7d8a" stroke-width="3"/>
    <line x1="16" y1="114" x2="444" y2="114" stroke="#6c7d8a" stroke-width="2"/>
    <g transform="translate(26, 46)">
      <rect x="0" y="18" width="154" height="40" rx="7" fill="#e8eef4" stroke="#3b536b" stroke-width="2.2"/>
      <rect x="2" y="34" width="150" height="10" fill="#4b9d93"/>
      <rect x="14" y="24" width="26" height="14" rx="2" fill="#c9e6fa"/>
      <rect x="50" y="24" width="26" height="14" rx="2" fill="#c9e6fa"/>
      <rect x="86" y="24" width="26" height="14" rx="2" fill="#c9e6fa"/>
      <rect x="122" y="24" width="22" height="14" rx="2" fill="#c9e6fa"/>
      <text x="77" y="12" text-anchor="middle" font-size="9" font-weight="800" fill="#2c486b">井の頭線沿い</text>
    </g>
    <g transform="translate(216, 56)">
      <g class="token-hop">
        <circle cx="28" cy="24" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 24 q0-16 16-16 t16 16" fill="#2b4852"/>
        <circle cx="23" cy="25" r="2" fill="#29404b"/><circle cx="33" cy="25" r="2" fill="#29404b"/>
        <path d="M23 32 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 42 q14-6 28 0 l4 36 H10 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
        <path d="M18 78 L10 96 M36 78 L46 96" stroke="#29404b" stroke-width="6" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(310, 48)">
      <rect x="0" y="0" width="120" height="54" rx="7" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="0" width="120" height="16" rx="5" fill="#245746"/>
      <text x="60" y="11.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">井の頭線</text>
      <text x="60" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#1d3557">${isDone ? "ゴール到着！" : "駒場東大前 →"}</text>
      <text x="60" y="48" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4b685c">${isDone ? "いい気分転換に！" : "てくてく歩く"}</text>
      <line x1="60" y1="54" x2="60" y2="108" stroke="#5c6e78" stroke-width="4"/>
    </g>
    <g class="pop-badge">
      <rect x="112" y="12" width="236" height="26" rx="13" fill="${isDone ? "#245746" : "#2563a8"}"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${isDone ? "線路沿いを歩き切ってリフレッシュ！" : "異常徒歩ch気分で井の頭線沿い散歩"}</text>
    </g>
  </svg>`;
}

function chinesePairStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f3f7f0" stroke="#a6c4ad" stroke-width="2"/>
    <rect x="34" y="118" width="392" height="40" rx="8" fill="#d9be95" stroke="#8f6e43" stroke-width="2.2"/>
    <g transform="translate(76, 46)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="24" cy="25" r="2" fill="#29404b"/><circle cx="36" cy="25" r="2" fill="#29404b"/>
        <path d="M25 33 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 30 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(174, 82)">
      <rect x="0" y="0" width="112" height="58" rx="6" fill="#fffdf7" stroke="#b84a27" stroke-width="2.2"/>
      <rect x="0" y="0" width="112" height="18" rx="4" fill="#c84b2c"/>
      <text x="56" y="12.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">中国語中級 テキスト</text>
      <text x="56" y="38" text-anchor="middle" font-size="12" font-weight="900" fill="#8f2d14">你好！ / 谢谢</text>
      <text x="56" y="52" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5e6e78">ペア発表の原稿メモ</text>
    </g>
    <g transform="translate(324, 46)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#5e4334"/>
        <circle cx="24" cy="25" r="2" fill="#29404b"/><circle cx="36" cy="25" r="2" fill="#29404b"/>
        <path d="M25 33 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 30 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="148" y="42" width="164" height="28" rx="14" fill="#fffdf7" stroke="#245746" stroke-width="2"/>
      <text x="230" y="60" text-anchor="middle" font-size="10.5" font-weight="900" fill="#184d36">${isDone ? "息ぴったりでペア発表OK！" : "発音と掛け合いを練習中…"}</text>
    </g>
    <g class="pop-badge">
      <rect x="128" y="12" width="204" height="24" rx="12" fill="${isDone ? "#245746" : "#2563a8"}"/>
      <text x="230" y="28" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${isDone ? "二外ペアワーク大成功！" : "図書館で中国語ペアワーク準備"}</text>
    </g>
  </svg>`;
}

function tutoringStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf7ec" stroke="#d8be8f" stroke-width="2"/>
    <rect x="34" y="118" width="392" height="40" rx="8" fill="#d9be95" stroke="#8f6e43" stroke-width="2.2"/>
    <g transform="translate(76, 46)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="24" cy="25" r="2" fill="#29404b"/><circle cx="36" cy="25" r="2" fill="#29404b"/>
        <path d="M25 33 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 30 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(174, 80)">
      <rect x="0" y="0" width="114" height="60" rx="6" fill="#fffdf7" stroke="#2563a8" stroke-width="2.2"/>
      <text x="57" y="20" text-anchor="middle" font-size="10" font-weight="900" fill="#2563a8">算数ドリル</text>
      <text x="57" y="40" text-anchor="middle" font-size="13" font-weight="900" fill="#1d3557">12 × 3 = ?</text>
      <text x="57" y="54" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6b7f92">ヒントを出しながら挑戦中</text>
    </g>
    <g transform="translate(328, 56)">
      <g class="head-bob">
        <circle cx="26" cy="22" r="15" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 22 q0-15 15-15 t15 15" fill="#604231"/>
        <circle cx="21" cy="23" r="1.9" fill="#29404b"/><circle cx="31" cy="23" r="1.9" fill="#29404b"/>
        <line x1="22" y1="30" x2="30" y2="30" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M12 39 q14-5 28 0 l4 26 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="298" y="24" width="128" height="28" rx="14" fill="#fffdf7" stroke="#85a2b8" stroke-width="2"/>
      <text x="362" y="42" text-anchor="middle" font-size="10.5" font-weight="900" fill="#3a5266">「うーん、どう解く？」</text>
    </g>
    <g class="pop-badge">
      <rect x="44" y="14" width="218" height="26" rx="13" fill="#b86b24"/>
      <text x="153" y="31" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">小学3年生への家庭教師バイト</text>
    </g>
  </svg>`;
}

function zoomStudentDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e7f5ee" stroke="#99c6ab" stroke-width="2"/>
    <g transform="translate(68, 22)">
      <rect x="0" y="0" width="212" height="132" rx="9" fill="#fffdf7" stroke="#366253" stroke-width="2.4"/>
      <rect x="0" y="0" width="212" height="26" rx="7" fill="#245746"/>
      <text x="106" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">打ち合わせ議事録 · 生徒重視</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="9" fill="#2e855e"/>
        <path d="M20 52 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="56" font-size="11" font-weight="800" fill="#1d352e">高校生の関心・悩みを優先確認</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="9" fill="#2e855e"/>
        <path d="M20 84 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="88" font-size="11" font-weight="800" fill="#1d352e">事前アンケート方針を合意</text>
      </g>
      <g class="check-pop check-3">
        <circle cx="24" cy="116" r="9" fill="#2e855e"/>
        <path d="M20 116 l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
        <text x="42" y="120" font-size="11" font-weight="800" fill="#1d352e">確認メール送信済み</text>
      </g>
    </g>
    <g transform="translate(306, 44)">
      <g class="chat-bubble">
        <rect x="0" y="0" width="110" height="72" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
        <path d="M4 6 L55 42 L106 6" fill="none" stroke="#245746" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="94" cy="10" r="13" fill="#2e855e"/>
        <path d="M88 10 l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="296" y="130" width="132" height="26" rx="13" fill="#245746"/>
      <text x="362" y="147" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">生徒目線で合意！</text>
    </g>
  </svg>`;
}

function surveyAnalysisDoneSVG(tone: Tone): string {
  const isNormal = tone === "normal";
  const accent = isNormal ? "#b86b24" : "#245746";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isNormal ? "#fbf5e8" : "#eaf6ee"}" stroke="${isNormal ? "#d8ba84" : "#96c7a8"}" stroke-width="2"/>
    <g transform="translate(40, 20)">
      <rect x="0" y="0" width="234" height="136" rx="9" fill="#fffdf7" stroke="${accent}" stroke-width="2.4"/>
      <rect x="0" y="0" width="234" height="26" rx="7" fill="${accent}"/>
      <text x="117" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${isNormal ? "手元データから仮説メモを整理" : "アンケート分析 · 傾向抽出完了"}</text>
      <g class="check-pop check-1">
        <rect x="18" y="40" width="${isNormal ? "112" : "178"}" height="18" rx="4" fill="#4b9d93"/>
        <text x="26" y="52.5" font-size="9.5" font-weight="800" fill="#fff">勉強・日常の悩み</text>
      </g>
      <g class="check-pop check-2">
        <rect x="18" y="68" width="${isNormal ? "92" : "148"}" height="18" rx="4" fill="#678cb9"/>
        <text x="26" y="80.5" font-size="9.5" font-weight="800" fill="#fff">大学生活・進路</text>
      </g>
      <g class="check-pop check-3">
        <rect x="18" y="96" width="${isNormal ? "132" : "194"}" height="18" rx="4" fill="#e8a24e"/>
        <text x="26" y="108.5" font-size="9.5" font-weight="800" fill="#fff">${isNormal ? "仮説ベースで次へ進む" : "コンセプトの軸が見えた！"}</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="362" cy="88" r="44" fill="#fffdf7" stroke="${accent}" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="362" cy="88" r="36" fill="${isNormal ? "#fff4e0" : "#e8f6ee"}" stroke="${accent}" stroke-width="2"/>
      <text x="362" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="${accent}">${isNormal ? "仮説整理" : "分析完了"}</text>
      <text x="362" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="${accent}">${isNormal ? "HYPOTHESIS" : "INSIGHT OK"}</text>
    </g>
  </svg>`;
}

function surveyUncollectedStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf3ea" stroke="#d9b28a" stroke-width="2"/>
    <g transform="translate(40, 22)">
      <rect x="0" y="0" width="224" height="132" rx="9" fill="#fffdf7" stroke="#b86b24" stroke-width="2.4"/>
      <rect x="0" y="0" width="224" height="26" rx="7" fill="#b86b24"/>
      <text x="112" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">事前アンケート · 回答不足</text>
      <rect x="18" y="42" width="188" height="32" rx="6" fill="#fff6eb" stroke="#d9a66c" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="112" y="62" text-anchor="middle" font-size="10.5" font-weight="900" fill="#9c4a18">集まった回答がまだ少ない…</text>
      <rect x="18" y="88" width="54" height="12" rx="3" fill="#e8b878"/>
      <rect x="18" y="108" width="38" height="12" rx="3" fill="#d9c6ad"/>
    </g>
    <g transform="translate(292, 46)">
      <g class="peer-sway">
        <circle cx="48" cy="28" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M28 28 q0-20 20-20 t20 20" fill="#2b4852"/>
        <circle cx="41" cy="29" r="2.2" fill="#29404b"/><circle cx="55" cy="29" r="2.2" fill="#29404b"/>
        <path d="M43 38 q5-2 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path class="sweat-drop" d="M72 16 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>
        <path d="M26 50 q22-7 44 0 l5 42 H21 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="282" y="134" width="154" height="24" rx="12" fill="#b86b24"/>
      <text x="359" y="150" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">仮説で進む？追加回収？</text>
    </g>
  </svg>`;
}

function resumeStudyStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eff5f8" stroke="#a1bcd0" stroke-width="2"/>
    <g transform="translate(36, 48)">
      <rect x="0" y="64" width="94" height="20" rx="4" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      <rect x="6" y="44" width="84" height="20" rx="4" fill="#e8a24e" stroke="#6e4b1f" stroke-width="2"/>
      <rect x="2" y="24" width="88" height="20" rx="4" fill="#4b9d93" stroke="#24524c" stroke-width="2"/>
      <text x="46" y="37" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">図書館文献</text>
    </g>
    <g transform="translate(154, 24)">
      <rect x="0" y="0" width="166" height="128" rx="8" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="166" height="24" rx="6" fill="#2563a8"/>
      <text x="83" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">発表レジュメ（大仏）</text>
      <line class="data-line data-line-1" x1="16" y1="44" x2="148" y2="44" stroke="#1d3557" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="64" x2="136" y2="64" stroke="#6c95c4" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="16" y1="84" x2="142" y2="84" stroke="#6c95c4" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="16" y="98" width="134" height="20" rx="6" fill="#ebf3fb"/>
      <text x="83" y="111.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">${isDone ? "発表＆質疑もバッチリ！" : "文献を引いて構成中…"}</text>
    </g>
    ${
      isDone
        ? `<g class="stamp-slam">
      <circle cx="386" cy="88" r="40" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="386" cy="88" r="32" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="386" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#2563a8">発表OK!</text>
      <text x="386" y="100" text-anchor="middle" font-size="9" font-weight="800" fill="#1d3557">GOOD Q&amp;A</text>
    </g>`
        : `<g class="pop-badge">
      <rect x="334" y="128" width="106" height="24" rx="12" fill="#2563a8"/>
      <text x="387" y="144" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">レジュメ作成中</text>
    </g>`
    }
  </svg>`;
}

function muskanCurryDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf4e7" stroke="#d8ad78" stroke-width="2"/>
    <g transform="translate(96, 42)">
      <g class="peer-sway">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M23 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 30 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q18-6 36 0 l4 26 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(296, 42)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#604231"/>
        <path d="M23 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 30 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q18-6 36 0 l4 26 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <rect x="34" y="106" width="392" height="52" rx="10" fill="#c99a6b" stroke="#7c542e" stroke-width="2.2"/>
    <ellipse cx="146" cy="132" rx="34" ry="12" fill="#f5d08a" stroke="#a66c2a" stroke-width="1.8"/>
    <circle cx="204" cy="132" r="16" fill="#fffdf7" stroke="#6c4d35" stroke-width="2"/>
    <circle cx="204" cy="132" r="12" fill="#d97228"/>
    <ellipse cx="308" cy="132" rx="40" ry="13" fill="#fffdf7" stroke="#455f6b" stroke-width="1.8"/>
    <path d="M276 132 Q308 106 340 132 Z" fill="#efc266" stroke="#b57a24" stroke-width="1.8"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="230,52 233,59 240,62 233,65 230,72 227,65 220,62 227,59"/>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="26" rx="13" fill="#c95b2b"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">ムスカンのカレー＆ビリヤニで打ち解けた！</text>
    </g>
  </svg>`;
}

function langQuizStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef5f7" stroke="#9ec0cc" stroke-width="2"/>
    <g transform="translate(46, 36)">
      <rect x="8" y="8" width="132" height="84" rx="8" fill="#dcebf2" stroke="#628aa6" stroke-width="2"/>
      <rect x="0" y="0" width="132" height="84" rx="8" fill="#fffdf7" stroke="#2563a8" stroke-width="2.2"/>
      <circle cx="16" cy="16" r="5" fill="#c9d6de" stroke="#4a6375" stroke-width="1.6"/>
      <text x="68" y="38" text-anchor="middle" font-size="12" font-weight="900" fill="#1d3557">単語帳・例文</text>
      <text x="68" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#46688f">英語・二外の暗記カード</text>
    </g>
    <g transform="translate(220, 26)">
      <rect x="0" y="0" width="194" height="124" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="0" width="194" height="24" rx="7" fill="#245746"/>
      <text x="97" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">語学小テスト対策シート</text>
      <line class="data-line data-line-1" x1="18" y1="46" x2="174" y2="46" stroke="#245746" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="18" y1="68" x2="156" y2="68" stroke="#62937f" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="18" y="86" width="158" height="24" rx="6" fill="${isDone ? "#e8f6ee" : "#eef3fb"}"/>
      <text x="97" y="102" text-anchor="middle" font-size="10" font-weight="900" fill="${isDone ? "#184d36" : "#1d3557"}">${isDone ? "小テストの手応えバッチリ！" : "頻出単語を総復習中…"}</text>
    </g>
  </svg>`;
}

function commutePracticeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf6f0" stroke="#92c2a3" stroke-width="2"/>
    <rect x="34" y="46" width="184" height="86" rx="6" fill="#1e4a3b" stroke="#8c6239" stroke-width="3.4"/>
    <text x="126" y="78" text-anchor="middle" font-size="11" font-weight="900" fill="#fffdf7">中級中国語 · 発表当番</text>
    <line class="data-line data-line-1" x1="56" y1="98" x2="194" y2="98" stroke="#f0c95c" stroke-width="2.8" stroke-linecap="round"/>
    <g transform="translate(248, 52)">
      <g class="peer-sway">
        <circle cx="34" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M16 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M26 24 q3-4 6 0 M37 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M28 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 45 q20-7 40 0 l5 52 H9 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="314" y="54" width="128" height="36" rx="14" fill="#fffdf7" stroke="#245746" stroke-width="2"/>
      <text x="378" y="76" text-anchor="middle" font-size="10.5" font-weight="900" fill="#184d36">スムーズに発表！</text>
    </g>
    <g class="pop-badge">
      <rect x="104" y="12" width="252" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">中国語中級の発表当番、無事クリア！</text>
    </g>
  </svg>`;
}

function walkHomeStationDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13StationSunset" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f7c894"/>
        <stop offset="100%" stop-color="#fbe7c6"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13StationSunset)" stroke="#d9a473" stroke-width="2"/>
    <rect x="4" y="132" width="452" height="40" rx="8" fill="#c9b49c"/>
    <g transform="translate(34, 48)">
      <rect x="0" y="0" width="118" height="84" rx="6" fill="#eef3f7" stroke="#536878" stroke-width="2.2"/>
      <rect x="14" y="10" width="90" height="20" rx="4" fill="#245746"/>
      <text x="59" y="24" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">駒場東大前駅</text>
      <rect x="34" y="42" width="50" height="42" fill="#7a94a8"/>
    </g>
    <g transform="translate(184, 56)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M23 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M25 32 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 43 q18-6 36 0 l4 34 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(310, 56)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 28 q2-21 19-21 t19 21 q-8-8-19-6 t-19 6z" fill="#593a32"/>
        <path d="M23 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M25 32 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 43 q18-6 36 0 l4 34 H8 z" fill="#e07a6b" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="242" y="46" width="92" height="24" rx="12" fill="#fffdf7" stroke="#245746" stroke-width="1.8"/>
      <text x="288" y="62" text-anchor="middle" font-size="10" font-weight="900" fill="#184d36">「また来週！」</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">駅前で見送り、信頼を確かめて解散</text>
    </g>
  </svg>`;
}

function conceptAxisDoneSVG(
  axisTitle: string,
  subText: string,
  color: string,
): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf6ee" stroke="#92c2a3" stroke-width="2"/>
    <g transform="translate(46, 22)">
      <rect x="0" y="0" width="234" height="132" rx="9" fill="#fffdf7" stroke="${color}" stroke-width="2.5"/>
      <rect x="0" y="0" width="234" height="26" rx="7" fill="${color}"/>
      <text x="117" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">企画コンセプト決定シート</text>
      <rect x="16" y="40" width="202" height="36" rx="7" fill="#f7faf7" stroke="${color}" stroke-width="1.8"/>
      <text x="117" y="63" text-anchor="middle" font-size="13" font-weight="900" fill="${color}">${axisTitle}</text>
      <text x="117" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3a5248">${subText}</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#c83e37" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#fef0ec" stroke="#c83e37" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="#c83e37">軸決定!</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9c2c26">CONCEPT OK</text>
    </g>
  </svg>`;
}

function reportRushStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef4fa" stroke="#a1bad4" stroke-width="2"/>
    <g transform="translate(40, 22)">
      <rect x="0" y="0" width="230" height="132" rx="9" fill="#fffdf7" stroke="#1d3557" stroke-width="2.4"/>
      <rect x="0" y="0" width="230" height="26" rx="7" fill="#1d3557"/>
      <text x="115" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Sセメレポート · 文献＆図表</text>
      <rect x="18" y="38" width="90" height="54" rx="5" fill="#ebf3fb" stroke="#6c95c4" stroke-width="1.6"/>
      <rect x="30" y="70" width="14" height="16" fill="#4b9d93"/>
      <rect x="52" y="56" width="14" height="30" fill="#2563a8"/>
      <rect x="74" y="46" width="14" height="40" fill="#e8a24e"/>
      <line class="data-line data-line-1" x1="122" y1="48" x2="210" y2="48" stroke="#1d3557" stroke-width="3" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="122" y1="66" x2="200" y2="66" stroke="#6c95c4" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-3" x1="122" y1="84" x2="192" y2="84" stroke="#6c95c4" stroke-width="2.6" stroke-linecap="round"/>
      <text x="115" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="${isDone ? "#2e855e" : "#1d3557"}">${isDone ? "余裕をもって提出完了！" : "文献と図表を丁寧に整理中…"}</text>
    </g>
    <g class="${isDone ? "stamp-slam" : "pop-badge"}">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="${isDone ? "#2e855e" : "#2563a8"}" stroke-width="4" stroke-dasharray="6 3"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="${isDone ? "#2e855e" : "#2563a8"}">${isDone ? "提出完了" : "執筆中…"}</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">${isDone ? "ON TIME" : "REPORT"}</text>
    </g>
  </svg>`;
}

function teamLunchStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f5eb" stroke="#cfc5a3" stroke-width="2"/>
    <g transform="translate(88, 42)">
      <g class="peer-sway">
        <circle cx="28" cy="22" r="16.5" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11.5 22 q0-16.5 16.5-16.5 t16.5 16.5" fill="#604231"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q16-6 32 0 l4 24 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(202, 38)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11 22 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q16-6 32 0 l4 26 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(316, 42)">
      <g class="peer-sway peer-sway-3">
        <circle cx="28" cy="22" r="16.5" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M11.5 22 q0-16.5 16.5-16.5 t16.5 16.5" fill="#3a4c66"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 4 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q16-6 32 0 l4 24 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <rect x="34" y="106" width="392" height="52" rx="10" fill="#e2cca3" stroke="#96784b" stroke-width="2.2"/>
    <rect x="76" y="116" width="84" height="32" rx="5" fill="#4b685e"/>
    <circle cx="104" cy="132" r="10" fill="#fffdf7"/><circle cx="136" cy="132" r="8" fill="#d97b38"/>
    <rect x="188" y="116" width="84" height="32" rx="5" fill="#4b685e"/>
    <circle cx="216" cy="132" r="10" fill="#fffdf7"/><circle cx="248" cy="132" r="8" fill="#6fb068"/>
    <rect x="300" y="116" width="84" height="32" rx="5" fill="#4b685e"/>
    <circle cx="328" cy="132" r="10" fill="#fffdf7"/><circle cx="360" cy="132" r="8" fill="#e07a52"/>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">班の仲間と駒場ランチでおしゃべり！</text>
    </g>
  </svg>`;
}

function rookieSlideStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf6f1" stroke="#98c4aa" stroke-width="2"/>
    <g transform="translate(46, 52)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M23 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 43 q18-6 36 0 l4 48 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(148, 48)">
      <rect x="0" y="0" width="164" height="104" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="164" height="22" rx="6" fill="#245746"/>
      <text x="82" y="14.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">見本スライド 1枚づくり</text>
      <line class="data-line data-line-1" x1="16" y1="42" x2="144" y2="42" stroke="#245746" stroke-width="3.2" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="62" x2="128" y2="62" stroke="#62937f" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="16" y="76" width="132" height="18" rx="5" fill="#e8f6ee"/>
      <text x="82" y="88.5" text-anchor="middle" font-size="9" font-weight="800" fill="#184d36">${isDone ? "「次もやってみます！」" : "見出しを2人で相談中…"}</text>
    </g>
    <g transform="translate(348, 52)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#604231"/>
        <path d="M23 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 43 q18-6 36 0 l4 48 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="114" y="12" width="232" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${isDone ? "見本1枚が完成！新入生も自信UP" : "新入生と一緒にスライド1枚を作成"}</text>
    </g>
  </svg>`;
}

function slackRemindStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eef3f8" stroke="#a4bad0" stroke-width="2"/>
    <g transform="translate(46, 18)">
      <rect x="0" y="0" width="368" height="140" rx="10" fill="#fffdf7" stroke="#3a2845" stroke-width="2.4"/>
      <rect x="0" y="0" width="84" height="140" rx="8" fill="#3a2845"/>
      <text x="42" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">Slack</text>
      <text x="42" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#c7b8d4"># 班チャンネル</text>
      <text x="42" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="#f0c95c">DM メンション</text>
      <rect x="100" y="18" width="248" height="44" rx="8" fill="#f4f6fa" stroke="#b5c6d8" stroke-width="1.6"/>
      <text x="112" y="36" font-size="10" font-weight="900" fill="#1d3557">@班員 締切と役割の確認お願いします！</text>
      <text x="112" y="52" font-size="9" font-weight="700" fill="#5c7080">個別にひと声かけてリマインド</text>
      ${
        isDone
          ? `<g class="chat-bubble">
        <rect x="100" y="74" width="248" height="48" rx="8" fill="#e8f6ee" stroke="#62a885" stroke-width="1.8"/>
        <text x="112" y="94" font-size="10.5" font-weight="900" fill="#184d36">「了解です！今夜中に送ります！」</text>
        <text x="112" y="112" font-size="9.5" font-weight="800" fill="#2e855e">👍 4   ✅ 確認しました！</text>
      </g>`
          : `<rect x="100" y="74" width="160" height="32" rx="8" fill="#fff6e8" stroke="#d9a66c" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="180" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#8f5414">既読が少なく返信待ち…</text>`
      }
    </g>
  </svg>`;
}

function examForceSoloDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf1e8" stroke="#d6a082" stroke-width="2"/>
    <g transform="translate(36, 46)">
      <rect x="0" y="0" width="174" height="106" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="0" width="174" height="22" rx="6" fill="#245746"/>
      <text x="87" y="14.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">企画資料（ひとりで完成）</text>
      <g class="check-pop check-1">
        <circle cx="87" cy="60" r="16" fill="#2e855e"/>
        <path d="M80 60 l5 5 9-9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
      </g>
      <text x="87" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">資料だけは形になった！</text>
    </g>
    <g transform="translate(248, 46)">
      <rect x="0" y="0" width="174" height="106" rx="8" fill="#fff5f2" stroke="#c83e37" stroke-width="2.2"/>
      <rect x="0" y="0" width="174" height="22" rx="6" fill="#c83e37"/>
      <text x="87" y="14.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">テスト・提出物にしわ寄せ…</text>
      <text x="87" y="64" text-anchor="middle" font-size="14" font-weight="900" fill="#c83e37">時間が足りない！</text>
      <text x="87" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#8f3d21">徹夜明けでぐったり</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#b84a27"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">資料は進んだが、試験勉強がピンチ！</text>
    </g>
  </svg>`;
}

function examForceMtgDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f1ea" stroke="#cfb49c" stroke-width="2"/>
    <rect x="52" y="108" width="356" height="44" rx="8" fill="#d9c09b" stroke="#8f6f44" stroke-width="2.2"/>
    <rect x="76" y="74" width="38" height="32" rx="5" fill="#e8dfd4" stroke="#9e8c78" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="95" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#7d6e5d">空席</text>
    <rect x="346" y="74" width="38" height="32" rx="5" fill="#e8dfd4" stroke="#9e8c78" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="365" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#7d6e5d">空席</text>
    <g transform="translate(148, 48)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#2b4852"/>
        <circle cx="24" cy="25" r="2" fill="#29404b"/><circle cx="36" cy="25" r="2" fill="#29404b"/>
        <path d="M25 34 q5-2 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path class="sweat-drop" d="M50 14 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>
        <path d="M12 43 q18-6 36 0 l4 24 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(244, 52)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 22 q0-16 16-16 t16 16" fill="#604231"/>
        <circle cx="23" cy="23" r="1.9" fill="#29404b"/><circle cx="33" cy="23" r="1.9" fill="#29404b"/>
        <path d="M12 40 q16-6 32 0 l4 22 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="86" y="12" width="288" height="26" rx="13" fill="#9c5432"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">来たのは1年生ひとり…試験休みの壁を痛感</text>
    </g>
  </svg>`;
}

function examBreakMeetingCardSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f2f4f6" stroke="#b6c2cc" stroke-width="2"/>
    <g transform="translate(96, 22)">
      <rect x="0" y="0" width="268" height="132" rx="10" fill="#fffdf7" stroke="#5c7080" stroke-width="2.4"/>
      <rect x="0" y="0" width="268" height="30" rx="8" fill="#5c7080"/>
      <text x="134" y="20" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">試験休み期間 · 班会はお休み</text>
      <text x="134" y="72" text-anchor="middle" font-size="14" font-weight="900" fill="#3a4c5e">今週は学業優先ウィーク</text>
      <text x="134" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6a7c8c">定例mtgはお休みして各自試験対策へ</text>
    </g>
  </svg>`;
}

function finalsForceStorySVG(tone: Tone): string {
  const isDone = tone === "good";
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="${isDone ? "#eef6f0" : "#f9f2e6"}" stroke="${isDone ? "#98c4aa" : "#d6b482"}" stroke-width="2"/>
    <rect x="18" y="132" width="424" height="30" rx="6" fill="#c7ab82" stroke="#856941" stroke-width="2"/>
    <g transform="translate(38, 28)">
      <rect x="0" y="0" width="150" height="104" rx="8" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="150" height="24" rx="6" fill="#2563a8"/>
      <text x="75" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">期末テスト対策</text>
      <line class="data-line data-line-1" x1="16" y1="48" x2="128" y2="48" stroke="#6c95c4" stroke-width="2.8" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="16" y1="68" x2="110" y2="68" stroke="#6c95c4" stroke-width="2.8" stroke-linecap="round"/>
      <text x="75" y="92" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1d3557">単位がかかる大事な週！</text>
    </g>
    <g transform="translate(272, 28)">
      <rect x="0" y="0" width="150" height="104" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="150" height="24" rx="6" fill="#245746"/>
      <text x="75" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">企画の直前追い込み</text>
      <rect x="16" y="38" width="118" height="36" rx="4" fill="#e5f2ea" stroke="#89b89c" stroke-width="1.6"/>
      <text x="75" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4a39">${isDone ? "連絡＆メモ整理完了！" : "徹夜する？短時間？"}</text>
      <text x="75" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="${isDone ? "#2e855e" : "#466358"}">${isDone ? "無理せず切り替えOK" : "判断が分かれる…"}</text>
    </g>
  </svg>`;
}

function soloRefreshDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf7f0" stroke="#9ac9ad" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="82,42 86,50 94,53 86,56 82,64 78,56 70,53 78,50"/>
    </g>
    <g class="sparkle sparkle-2" fill="#4b9d93">
      <polygon points="378,44 381,51 388,54 381,57 378,64 375,57 368,54 375,51"/>
    </g>
    <g transform="translate(190, 50)">
      <g class="peer-sway">
        <circle cx="40" cy="28" r="21" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M19 28 q0-21 21-21 t21 21" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <path d="M31 28 q3-4 6 0 M44 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M33 37 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M16 53 q24-8 48 0 l6 50 H10 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="energy-rise">
      <text x="108" y="116" font-size="12" font-weight="900" fill="#2e855e">✦ 体力回復！</text>
      <text x="292" y="116" font-size="12" font-weight="900" fill="#2563a8">♪ いい気分転換</text>
    </g>
    <g class="pop-badge">
      <rect x="122" y="14" width="216" height="28" rx="14" fill="#245746"/>
      <text x="230" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">リフレッシュして元気回復！</text>
    </g>
  </svg>`;
}

function surveyStructuredDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf6ee" stroke="#96c7a8" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="216" height="136" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="216" height="26" rx="7" fill="#245746"/>
      <text x="108" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">選択式フォーム（5分で回答）</text>
      <g class="check-pop check-1">
        <rect x="16" y="38" width="184" height="22" rx="5" fill="#e8f6ee" stroke="#62a885" stroke-width="1.4"/>
        <circle cx="30" cy="49" r="5" fill="#2e855e"/>
        <text x="44" y="53" font-size="10" font-weight="800" fill="#184d36">☑ 勉強法・受験の悩み</text>
      </g>
      <g class="check-pop check-2">
        <rect x="16" y="68" width="184" height="22" rx="5" fill="#ebf3fb" stroke="#6c95c4" stroke-width="1.4"/>
        <circle cx="30" cy="79" r="5" fill="#2563a8"/>
        <text x="44" y="83" font-size="10" font-weight="800" fill="#1d3557">☑ 大学生活・部活の両立</text>
      </g>
      <g class="check-pop check-3">
        <rect x="16" y="98" width="184" height="22" rx="5" fill="#fff4dc" stroke="#d49b46" stroke-width="1.4"/>
        <circle cx="30" cy="109" r="5" fill="#d49b46"/>
        <text x="44" y="113" font-size="10" font-weight="800" fill="#7c4a0a">☑ 聞きたいテーマを3つ選択</text>
      </g>
    </g>
    <g transform="translate(278, 34)">
      <g class="token-hop">
        <polygon points="10,48 118,12 78,76 58,52" fill="#2563a8" stroke="#183d6b" stroke-width="2"/>
        <polygon points="58,52 118,12 46,64" fill="#5e96d4"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="278" y="128" width="150" height="26" rx="13" fill="#245746"/>
      <text x="353" y="145" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">選択式で送付完了！</text>
    </g>
  </svg>`;
}

function surveyFreeformDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e8" stroke="#d8ba84" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="218" height="136" rx="9" fill="#fffdf7" stroke="#5e4b96" stroke-width="2.4"/>
      <rect x="0" y="0" width="218" height="26" rx="7" fill="#5e4b96"/>
      <text x="109" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">自由記述フォーム（生の声重視）</text>
      <rect x="16" y="38" width="186" height="42" rx="6" fill="#f7f4fc" stroke="#9e8cc4" stroke-width="1.6"/>
      <text x="24" y="54" font-size="9" font-weight="800" fill="#463578">Q. 気になっていることを自由に書いてね</text>
      <line class="data-line data-line-1" x1="24" y1="68" x2="180" y2="68" stroke="#8574ab" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="16" y="88" width="186" height="36" rx="6" fill="#fffaf0" stroke="#d4a65e" stroke-width="1.5"/>
      <text x="24" y="104" font-size="9" font-weight="800" fill="#7c4a0a">Q. 大学生に聞いてみたい本音は？</text>
      <line class="data-line data-line-2" x1="24" y1="115" x2="156" y2="115" stroke="#c4944e" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(278, 36)">
      <g class="peer-sway">
        <rect x="8" y="8" width="128" height="68" rx="10" fill="#fffdf7" stroke="#b87412" stroke-width="2.2"/>
        <text x="72" y="36" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7c4a0a">本音が返ってくるかな…</text>
        <text x="72" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8c6d42">少し長めだけど送付！</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="278" y="128" width="150" height="26" rx="13" fill="#b87412"/>
      <text x="353" y="145" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">自由記述で送付・待機中</text>
    </g>
  </svg>`;
}

function surveyInsightDailyDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf6ee" stroke="#92c2a3" stroke-width="2"/>
    <g transform="translate(34, 20)">
      <rect x="0" y="0" width="236" height="136" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="236" height="26" rx="7" fill="#245746"/>
      <text x="118" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">集計結果 · 勉強＆部活の悩みが最多</text>
      <g class="check-pop check-1">
        <rect x="16" y="40" width="204" height="24" rx="5" fill="#2e855e"/>
        <text x="26" y="56" font-size="10.5" font-weight="900" fill="#fff">★ 1位：勉強法・部活との両立 64%</text>
      </g>
      <rect x="16" y="74" width="118" height="18" rx="4" fill="#9fb8c9"/>
      <text x="24" y="86.5" font-size="9" font-weight="800" fill="#fff">大学生活 22%</text>
      <rect x="16" y="100" width="84" height="18" rx="4" fill="#c7b89c"/>
      <text x="24" y="112.5" font-size="9" font-weight="800" fill="#fff">進路 14%</text>
    </g>
    <g transform="translate(292, 34)">
      <g class="sticky-note sticky-1">
        <rect x="0" y="0" width="136" height="76" rx="7" fill="#fff4d6" stroke="#c89a3c" stroke-width="2"/>
        <text x="68" y="28" text-anchor="middle" font-size="10.5" font-weight="900" fill="#6b4f0f">等身大の悩みに</text>
        <text x="68" y="48" text-anchor="middle" font-size="10.5" font-weight="900" fill="#6b4f0f">寄り添うデータ！</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="292" y="128" width="136" height="26" rx="13" fill="#245746"/>
      <text x="360" y="145" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">日常悩み軸を抽出！</text>
    </g>
  </svg>`;
}

function surveyInsightCareerDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf4fa" stroke="#96bdd6" stroke-width="2"/>
    <g transform="translate(34, 20)">
      <rect x="0" y="0" width="236" height="136" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="236" height="26" rx="7" fill="#2563a8"/>
      <text x="118" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">集計結果 · 進路と将来像の全体整理</text>
      <g class="check-pop check-1">
        <rect x="16" y="40" width="194" height="24" rx="5" fill="#2563a8"/>
        <text x="26" y="56" font-size="10.5" font-weight="900" fill="#fff">★ 進路・学部選びの疑問</text>
      </g>
      <g class="check-pop check-2">
        <rect x="16" y="72" width="166" height="22" rx="5" fill="#4b9d93"/>
        <text x="26" y="86.5" font-size="9.5" font-weight="800" fill="#fff">将来の選択肢・ロールモデル</text>
      </g>
      <rect x="16" y="102" width="132" height="18" rx="4" fill="#e8a24e"/>
      <text x="24" y="114.5" font-size="9" font-weight="800" fill="#fff">勉強法との両立もカバー</text>
    </g>
    <g transform="translate(292, 34)">
      <g class="sticky-note sticky-2">
        <rect x="0" y="0" width="136" height="76" rx="7" fill="#e9f2fb" stroke="#5b88b8" stroke-width="2"/>
        <text x="68" y="28" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1d3557">視野を広げる</text>
        <text x="68" y="48" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1d3557">全体マップ完成！</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="292" y="128" width="136" height="26" rx="13" fill="#2563a8"/>
      <text x="360" y="145" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">進路の全体像を整理！</text>
    </g>
  </svg>`;
}

function surveyFreeformMeaningDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f3effa" stroke="#b5a3d4" stroke-width="2"/>
    <g transform="translate(36, 22)">
      <rect x="0" y="0" width="248" height="132" rx="9" fill="#fffdf7" stroke="#5e4b96" stroke-width="2.4"/>
      <rect x="0" y="0" width="248" height="26" rx="7" fill="#5e4b96"/>
      <text x="124" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">自由記述 · 芯を食った一行を深掘り</text>
      <rect x="16" y="42" width="216" height="44" rx="7" fill="#fff3dc" stroke="#d49b46" stroke-width="2"/>
      <text x="124" y="61" text-anchor="middle" font-size="11" font-weight="900" fill="#7c4a0a">「大学に行く意味がわかりません」</text>
      <text x="124" y="77" text-anchor="middle" font-size="9" font-weight="800" fill="#9c6218">→ この問いに真正面から向き合う！</text>
      <line class="data-line data-line-1" x1="20" y1="106" x2="224" y2="106" stroke="#5e4b96" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g transform="translate(310, 44)">
      <g class="scan-glass">
        <circle cx="48" cy="40" r="28" fill="#ede7f9" stroke="#5e4b96" stroke-width="4"/>
        <text x="48" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#463578">核心!</text>
        <line x1="68" y1="60" x2="90" y2="82" stroke="#5e4b96" stroke-width="6" stroke-linecap="round"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="296" y="132" width="142" height="24" rx="12" fill="#5e4b96"/>
      <text x="367" y="148" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">進路の問いを深掘り！</text>
    </g>
  </svg>`;
}

function surveyFreeformCampusDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf4ef" stroke="#d9b29e" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="248" height="136" rx="9" fill="#fffdf7" stroke="#c85a32" stroke-width="2.4"/>
      <rect x="0" y="0" width="248" height="26" rx="7" fill="#c85a32"/>
      <text x="124" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">自由記述 · 親しみやすい声をピックアップ</text>
      <g class="chat-bubble">
        <rect x="16" y="38" width="216" height="26" rx="10" fill="#fff3e8" stroke="#e08a58" stroke-width="1.6"/>
        <text x="124" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="#8f3d1e">「大学生活って実際楽しいですか？」</text>
      </g>
      <g class="chat-bubble chat-2">
        <rect x="16" y="72" width="216" height="26" rx="10" fill="#e8f6ee" stroke="#62a885" stroke-width="1.6"/>
        <text x="124" y="89" text-anchor="middle" font-size="10" font-weight="800" fill="#184d36">「サークルや恋愛、バイトの話も聞きたい！」</text>
      </g>
      <text x="124" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a25">距離が縮まるトークネタを整理！</text>
    </g>
    <g transform="translate(310, 48)">
      <g class="peer-sway">
        <circle cx="48" cy="28" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M28 28 q0-20 20-20 t20 20" fill="#2b4852"/>
        <path d="M39 28 q3-4 6 0 M51 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M41 37 q7 5 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 50 q22-7 44 0 l5 40 H21 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="296" y="132" width="142" height="24" rx="12" fill="#c85a32"/>
      <text x="367" y="148" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">等身大の話題を回収！</text>
    </g>
  </svg>`;
}

function surveyHypothesisDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e8" stroke="#d8ba84" stroke-width="2"/>
    <g transform="translate(38, 20)">
      <rect x="0" y="0" width="238" height="136" rx="9" fill="#efe2c4" stroke="#b99a67" stroke-width="2.4"/>
      <text x="119" y="20" text-anchor="middle" font-size="10.5" font-weight="900" fill="#6b4f0f">聞き取り＆班員経験の仮説ボード</text>
      <g class="sticky-note sticky-1">
        <rect x="16" y="34" width="96" height="40" rx="4" fill="#ffe694" stroke="#c8a23c" stroke-width="1.5"/>
        <text x="64" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6b4f0f">先生からの</text>
        <text x="64" y="65" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6b4f0f">聞き取りメモ</text>
      </g>
      <g class="sticky-note sticky-2">
        <rect x="126" y="34" width="96" height="40" rx="4" fill="#d8f0e4" stroke="#5a9c7c" stroke-width="1.5"/>
        <text x="174" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">班員の高校</text>
        <text x="174" y="65" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">時代の経験</text>
      </g>
      <rect x="24" y="88" width="190" height="34" rx="6" fill="#fffdf7" stroke="#b86b24" stroke-width="1.8"/>
      <text x="119" y="109" text-anchor="middle" font-size="10" font-weight="900" fill="#8f4a14">仮説ベースで企画案を組み立て！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#b86b24" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#fff4e0" stroke="#b86b24" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#b86b24">仮説整理</text>
      <text x="364" y="101" text-anchor="middle" font-size="9" font-weight="800" fill="#7c4a0a">HYPOTHESIS</text>
    </g>
  </svg>`;
}

function surveyFollowupSentDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf6ee" stroke="#92c2a3" stroke-width="2"/>
    <g transform="translate(36, 22)">
      <rect x="0" y="0" width="212" height="132" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="212" height="24" rx="7" fill="#2563a8"/>
      <text x="106" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">短縮アンケート · 追加回収！</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="50" r="8" fill="#2e855e"/>
        <path d="M20 50 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="40" y="54" font-size="10.5" font-weight="800" fill="#1d3557">先生へ急ぎの配布を依頼</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="82" r="8" fill="#2e855e"/>
        <path d="M20 82 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="40" y="86" font-size="10.5" font-weight="800" fill="#1d3557">3問の短縮版で回答が続々！</text>
      </g>
      <text x="106" y="116" text-anchor="middle" font-size="10" font-weight="900" fill="#2e855e">データ不足から見事に挽回！</text>
    </g>
    <g transform="translate(274, 34)">
      <g class="token-hop">
        <rect x="8" y="10" width="128" height="72" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
        <path d="M12 16 L72 52 L132 16" fill="none" stroke="#245746" stroke-width="2.2"/>
        <circle cx="122" cy="18" r="14" fill="#2e855e"/>
        <text x="122" y="22" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">+30</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="278" y="128" width="146" height="26" rx="13" fill="#245746"/>
      <text x="351" y="145" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">追加回答を回収！</text>
    </g>
  </svg>`;
}

function pdSpeakerRookieDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf5ea" stroke="#d9b27c" stroke-width="2"/>
    <g transform="translate(56, 48)">
      <g class="cheer-jump">
        <circle cx="38" cy="26" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M18 26 q0-20 20-20 t20 20" fill="#604231"/>
        <path d="M29 26 q3-4 6 0 M41 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M31 35 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M16 49 q22-8 44 0 l5 52 H11 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
        <rect x="54" y="34" width="7" height="22" rx="3" fill="#3a4c5e"/>
        <circle cx="57.5" cy="30" r="6" fill="#7d8f9e" stroke="#29404b" stroke-width="1.6"/>
      </g>
    </g>
    <g transform="translate(184, 52)">
      <rect x="0" y="0" width="234" height="100" rx="9" fill="#fffdf7" stroke="#d98a2b" stroke-width="2.4"/>
      <rect x="0" y="0" width="234" height="24" rx="7" fill="#d98a2b"/>
      <text x="117" y="16" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">PD登壇：フレッシュな新入生中心！</text>
      <text x="117" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#7c4a0a">直近の受験体験をリアルに届ける</text>
      <text x="117" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5e6e78">先輩が司会＆質問整理でしっかり伴走！</text>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#c86b24"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">新入生登壇の布陣で決定！</text>
    </g>
  </svg>`;
}

function pdSpeakerSeniorDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf3fa" stroke="#92b6d4" stroke-width="2"/>
    <g transform="translate(56, 48)">
      <g class="peer-sway">
        <circle cx="38" cy="26" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M18 26 q0-20 20-20 t20 20" fill="#3a4c66"/>
        <path d="M29 26 q3-4 6 0 M41 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M31 35 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M16 49 q22-8 44 0 l5 52 H11 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
        <rect x="54" y="34" width="7" height="22" rx="3" fill="#1d3557"/>
        <circle cx="57.5" cy="30" r="6" fill="#7d8f9e" stroke="#29404b" stroke-width="1.6"/>
      </g>
    </g>
    <g transform="translate(184, 52)">
      <rect x="0" y="0" width="234" height="100" rx="9" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
      <rect x="0" y="0" width="234" height="24" rx="7" fill="#2563a8"/>
      <text x="117" y="16" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">PD登壇：ベテラン上級生中心！</text>
      <text x="117" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#1d3557">学部・研究・進路の広い視野でトーク</text>
      <text x="117" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5e6e78">安定感ある掛け合いで高校生を引き込む！</text>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#2563a8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">上級生登壇の布陣で決定！</text>
    </g>
  </svg>`;
}

function contentMakeRushPrimarySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf2e6" stroke="#d9a578" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="246" height="136" rx="9" fill="#fffdf7" stroke="#c85a2b" stroke-width="2.4"/>
      <rect x="0" y="0" width="246" height="26" rx="7" fill="#c85a2b"/>
      <text x="123" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">突貫作成 · 本編スライド／案内(仮)</text>
      <rect x="16" y="38" width="214" height="28" rx="5" fill="#fff3e6" stroke="#d99a6c" stroke-width="1.5"/>
      <text x="123" y="56" text-anchor="middle" font-size="10" font-weight="900" fill="#8f3d1e">見出しとルート／構成の骨子だけ確保！</text>
      <rect x="16" y="74" width="102" height="24" rx="5" fill="#f7f7f7" stroke="#b8b8b8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="67" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#6b6b6b">写真・図はあとで</text>
      <rect x="126" y="74" width="104" height="24" rx="5" fill="#f7f7f7" stroke="#b8b8b8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="178" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#6b6b6b">台本は走り書き</text>
      <text x="123" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b84a27">⚠ まずはメイン1本目の白紙を回避！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#c85a2b" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#fff3e6" stroke="#c85a2b" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#c85a2b">本編(仮)</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#8f3d1e">RUSH DRAFT</text>
    </g>
  </svg>`;
}

function contentMakeRushWSSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf3e4" stroke="#d9b070" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="246" height="136" rx="9" fill="#fffdf7" stroke="#b86b24" stroke-width="2.4"/>
      <rect x="0" y="0" width="246" height="26" rx="7" fill="#b86b24"/>
      <text x="123" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">突貫作成 · WSワークシート案(仮)</text>
      <rect x="16" y="38" width="136" height="62" rx="5" fill="#fffaf0" stroke="#c99c62" stroke-width="1.6"/>
      <text x="84" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">記入用紙(仮)</text>
      <line class="data-line data-line-1" x1="26" y1="72" x2="138" y2="72" stroke="#b86b24" stroke-width="2.6" stroke-linecap="round"/>
      <line class="data-line data-line-2" x1="26" y1="88" x2="122" y2="88" stroke="#d49b46" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="162" y="42" width="68" height="54" rx="5" fill="#ffe694" stroke="#c8a23c" stroke-width="1.5"/>
      <text x="196" y="64" text-anchor="middle" font-size="9.5" font-weight="900" fill="#6b4f0f">問いだけ</text>
      <text x="196" y="80" text-anchor="middle" font-size="9.5" font-weight="900" fill="#6b4f0f">急ぎ確定!</text>
      <text x="123" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9c4d14">⚠ 体験型WSの枠を突貫で死守！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="364" cy="88" r="42" fill="#fffdf7" stroke="#b86b24" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="364" cy="88" r="34" fill="#fff4e0" stroke="#b86b24" stroke-width="2"/>
      <text x="364" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#b86b24">WS案(仮)</text>
      <text x="364" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c4a0a">RUSH WS</text>
    </g>
  </svg>`;
}

function practiceProvStudentDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e8" stroke="#d8ba84" stroke-width="2"/>
    <g transform="translate(52, 54)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#3a4c66"/>
        <circle cx="26" cy="25" r="2" fill="#29404b"/><circle cx="38" cy="25" r="2" fill="#29404b"/>
        <line x1="27" y1="34" x2="37" y2="34" stroke="#29404b" stroke-width="2"/>
        <path d="M12 45 q20-7 40 0 l5 48 H7 z" fill="#4f6d94" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="134" y="54" width="112" height="34" rx="12" fill="#fffdf7" stroke="#b86b24" stroke-width="2"/>
      <text x="190" y="75" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f4a14">「……（沈黙）」</text>
    </g>
    <g transform="translate(264, 48)">
      <rect x="0" y="0" width="164" height="106" rx="8" fill="#fffdf7" stroke="#9c5e24" stroke-width="2.2"/>
      <rect x="0" y="0" width="164" height="22" rx="6" fill="#9c5e24"/>
      <text x="82" y="14.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">仮リハ · 引っかかり発見</text>
      <text x="82" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#7c4a0a">声掛けのコツをメモ！</text>
      <text x="82" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#8f5414">2本目は(仮)のまま残作業</text>
      <text x="82" y="92" text-anchor="middle" font-size="9" font-weight="800" fill="#2e855e">✓ 当日の沈黙を事前回避</text>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="26" rx="13" fill="#9c5e24"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">照れ屋な高校生役で進行の難所を発見！</text>
    </g>
  </svg>`;
}

function practiceProvTimingDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e8" stroke="#d8ba84" stroke-width="2"/>
    <g transform="translate(38, 46)">
      <g class="token-hop">
        <circle cx="48" cy="50" r="40" fill="#fffdf7" stroke="#c84b2c" stroke-width="3.4"/>
        <line x1="48" y1="50" x2="48" y2="24" stroke="#1d3557" stroke-width="3" stroke-linecap="round"/>
        <line x1="48" y1="50" x2="70" y2="56" stroke="#c84b2c" stroke-width="3" stroke-linecap="round"/>
        <rect x="14" y="66" width="68" height="18" rx="9" fill="#c84b2c"/>
        <text x="48" y="78.5" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">+12分超過!</text>
      </g>
    </g>
    <g transform="translate(154, 46)">
      <rect x="0" y="0" width="268" height="108" rx="9" fill="#fffdf7" stroke="#9c5e24" stroke-width="2.2"/>
      <rect x="0" y="0" width="268" height="24" rx="7" fill="#9c5e24"/>
      <text x="134" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">仮リハ計測 · 巻き位置に赤線メモ</text>
      <text x="20" y="50" font-size="10.5" font-weight="800" fill="#7c4a0a">• 12分オーバーした箇所を特定</text>
      <text x="20" y="74" font-size="10.5" font-weight="800" fill="#c84b2c">• 削るスライド＆巻き位置を全員共有</text>
      <text x="20" y="96" font-size="9.5" font-weight="700" fill="#8f5414">※ 2本目の(仮)仕上げは引き続き急ぐ</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#b85428"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">仮資料のまま時間計測＆巻き位置確定！</text>
    </g>
  </svg>`;
}

function practiceHybridDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(36, 48)">
      <rect x="0" y="0" width="152" height="104" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="0" width="152" height="22" rx="6" fill="#245746"/>
      <text x="76" y="14.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">現地会場マイク</text>
      <text x="76" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#184d36">ハウリング対策OK</text>
      <text x="76" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2e855e">✓ 音量バランス確認</text>
    </g>
    <path class="data-line data-line-1" d="M194 98 H266" stroke="#2e855e" stroke-width="4" stroke-dasharray="6 4" stroke-linecap="round"/>
    <g transform="translate(272, 48)">
      <rect x="0" y="0" width="152" height="104" rx="8" fill="#fffdf7" stroke="#2563a8" stroke-width="2.2"/>
      <rect x="0" y="0" width="152" height="22" rx="6" fill="#2563a8"/>
      <text x="76" y="14.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">東京オンライン組</text>
      <text x="76" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#1d3557">掛け合いキューOK</text>
      <text x="76" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563a8">✓ 音声遅延も確認済み</text>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">現地×オンライン音声＆掛け合いリハ完了！</text>
    </g>
  </svg>`;
}

function practiceOfflineDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(46, 46)">
      <rect x="0" y="0" width="224" height="108" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="224" height="24" rx="7" fill="#245746"/>
      <text x="112" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">山間出張 · オフライン動作チェック</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="50" r="8" fill="#2e855e"/>
        <path d="M20 50 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="40" y="54" font-size="10.5" font-weight="800" fill="#184d36">Wi-FiオフでもPDF投影OK</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="82" r="8" fill="#2e855e"/>
        <path d="M20 82 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="40" y="86" font-size="10.5" font-weight="800" fill="#184d36">予備USB＆紙資料もパッキング</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="358" cy="100" r="42" fill="#fffdf7" stroke="#2e855e" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="358" cy="100" r="34" fill="#e8f6ee" stroke="#2e855e" stroke-width="2"/>
      <text x="358" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#2e855e">不通対策</text>
      <text x="358" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">OFFLINE OK</text>
    </g>
    <g class="pop-badge">
      <rect x="104" y="12" width="252" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">出張先の通信不通に備えたリハ完了！</text>
    </g>
  </svg>`;
}

function practiceOnlineDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf4fa" stroke="#92b9d6" stroke-width="2"/>
    <g transform="translate(40, 46)">
      <rect x="0" y="0" width="234" height="108" rx="9" fill="#233647" stroke="#16222e" stroke-width="2.4"/>
      <rect x="10" y="10" width="214" height="88" rx="5" fill="#fffdf7"/>
      <rect x="10" y="10" width="214" height="22" rx="4" fill="#2563a8"/>
      <text x="117" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Zoom画面共有＆質問通しテスト</text>
      <g class="check-pop check-1">
        <rect x="20" y="40" width="194" height="20" rx="5" fill="#e8f6ee"/>
        <text x="117" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">✓ 画面共有＆ブレイクアウト切替OK</text>
      </g>
      <g class="check-pop check-2">
        <rect x="20" y="68" width="194" height="20" rx="5" fill="#ebf3fb"/>
        <text x="117" y="82" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">✓ 高校生役の鋭い質問も通し練習OK</text>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="362" cy="100" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="362" cy="100" r="34" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="362" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#2563a8">共有OK</text>
      <text x="362" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">ONLINE SET</text>
    </g>
    <g class="pop-badge">
      <rect x="104" y="12" width="252" height="26" rx="13" fill="#2563a8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">画面共有と質問対応のリハ完了！</text>
    </g>
  </svg>`;
}

function practiceTimingDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(36, 46)">
      <g class="token-hop">
        <circle cx="48" cy="50" r="40" fill="#fffdf7" stroke="#2563a8" stroke-width="3.4"/>
        <line x1="48" y1="50" x2="48" y2="24" stroke="#1d3557" stroke-width="3" stroke-linecap="round"/>
        <line x1="48" y1="50" x2="72" y2="50" stroke="#2e855e" stroke-width="3" stroke-linecap="round"/>
        <rect x="16" y="66" width="64" height="18" rx="9" fill="#245746"/>
        <text x="48" y="78.5" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">70:00 ピタ</text>
      </g>
    </g>
    <g transform="translate(152, 46)">
      <rect x="0" y="0" width="272" height="108" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="272" height="24" rx="7" fill="#1d3557"/>
      <text x="136" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">全パート計測 · 巻き位置マップ確定</text>
      <g class="check-pop check-1">
        <rect x="14" y="34" width="244" height="20" rx="5" fill="#e8f6ee"/>
        <text x="24" y="47.5" font-size="10" font-weight="800" fill="#184d36">✓ 12分超過ポイントを特定して短縮調整</text>
      </g>
      <g class="check-pop check-2">
        <rect x="14" y="62" width="244" height="20" rx="5" fill="#ebf3fb"/>
        <text x="24" y="75.5" font-size="10" font-weight="800" fill="#1d3557">✓ 押した時の巻き位置を全員で合意！</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="104" y="12" width="252" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">時間計測＆巻き位置共有でリハ完了！</text>
    </g>
  </svg>`;
}

function chinesePairDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <rect x="34" y="44" width="180" height="92" rx="7" fill="#1e4a3b" stroke="#8c6239" stroke-width="3.6"/>
    <text x="124" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#fffdf7">中国語 ペア発表</text>
    <text x="124" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#f6d870">「太好了！よくできた！」</text>
    <g transform="translate(242, 52)">
      <g class="cheer-jump">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M23 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 32 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 43 q18-6 36 0 l4 50 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(332, 52)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="30" cy="24" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 24 q0-17 17-17 t17 17" fill="#5e4334"/>
        <path d="M23 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 32 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 43 q18-6 36 0 l4 50 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="414,42 417,49 424,52 417,55 414,62 411,55 404,52 411,49"/>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">教室でスムーズにペア発表成功！</text>
    </g>
  </svg>`;
}

function tutoringDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf7ef" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(36, 46)">
      <rect x="0" y="0" width="166" height="106" rx="9" fill="#fffdf7" stroke="#2e855e" stroke-width="2.4"/>
      <rect x="0" y="0" width="166" height="24" rx="7" fill="#2e855e"/>
      <text x="83" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">100点 花丸ドリル！</text>
      <text x="68" y="58" text-anchor="middle" font-size="15" font-weight="900" fill="#184d36">12 × 3 = 36</text>
      <circle cx="144" cy="54" r="14" fill="none" stroke="#c83e37" stroke-width="2.8" stroke-dasharray="5 3"/>
      <text x="83" y="90" text-anchor="middle" font-size="10" font-weight="900" fill="#c83e37">◎ ばっちり解けた！</text>
    </g>
    <g transform="translate(232, 54)">
      <g class="cheer-jump">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 22 q0-16 16-16 t16 16" fill="#604231"/>
        <path d="M21 22 q3-4 6 0 M31 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 30 q5 5 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 40 q16-6 32 0 l4 44 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(316, 48)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 48 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="218" y="132" width="128" height="26" rx="12" fill="#fffdf7" stroke="#d98a2b" stroke-width="2"/>
      <text x="282" y="149" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f4a14">「あ、わかった！」</text>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="398,46 402,54 410,57 402,60 398,68 394,60 386,57 394,54"/>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">教えながら自分の基礎までスッキリ復習！</text>
    </g>
  </svg>`;
}

function clubChatDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf7f0" stroke="#92c2a3" stroke-width="2"/>
    <rect class="confetti" x="52" y="20" width="10" height="6" rx="2" fill="#e87a5d"/>
    <rect class="confetti confetti-2" x="400" y="20" width="10" height="6" rx="2" fill="#f2c14e"/>
    <g transform="translate(88, 52)">
      <g class="cheer-jump">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#604231"/>
        <path d="M22 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 33 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 48 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(198, 48)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="32" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M13 24 q0-19 19-19 t19 19" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M25 33 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 46 q20-7 40 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(310, 52)">
      <g class="cheer-jump cheer-jump-3">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#3a4c66"/>
        <path d="M22 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 33 q6 6 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 48 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="24" y="130" width="128" height="26" rx="12" fill="#fffdf7" stroke="#d98a2b" stroke-width="1.8"/>
      <text x="88" y="147" text-anchor="middle" font-size="10" font-weight="900" fill="#8f4a14">「緊張ほぐれた！」</text>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="308" y="130" width="128" height="26" rx="12" fill="#fffdf7" stroke="#245746" stroke-width="1.8"/>
      <text x="372" y="147" text-anchor="middle" font-size="10" font-weight="900" fill="#184d36">「班が楽しい！」</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">新入生とすっかり打ち解けて笑顔の輪！</text>
    </g>
  </svg>`;
}

function resumeStudyDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf4fa" stroke="#92b9d6" stroke-width="2"/>
    <rect x="34" y="46" width="176" height="90" rx="7" fill="#fffdf7" stroke="#2563a8" stroke-width="2.4"/>
    <rect x="34" y="46" width="176" height="22" rx="5" fill="#2563a8"/>
    <text x="122" y="60.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">ゼミ発表＆質疑応答</text>
    <text x="122" y="92" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1d3557">「なるほど、鋭い視点！」</text>
    <text x="122" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2e855e">✓ レジュメ発表＆質問クリア</text>
    <g transform="translate(242, 54)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 50 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="stamp-slam">
      <circle cx="378" cy="100" r="42" fill="#fffdf7" stroke="#2563a8" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="378" cy="100" r="34" fill="#ebf3fb" stroke="#2563a8" stroke-width="2"/>
      <text x="378" y="96" text-anchor="middle" font-size="13.5" font-weight="900" fill="#2563a8">発表OK!</text>
      <text x="378" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d3557">GOOD Q&amp;A</text>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#2563a8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">レジュメ発表＆質疑を堂々クリア！</text>
    </g>
  </svg>`;
}

function langQuizDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(54, 22)">
      <rect x="0" y="0" width="218" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="218" height="26" rx="7" fill="#245746"/>
      <text x="109" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">語学 小テスト返却</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="8" fill="#c83e37"/>
        <text x="24" y="56" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">○</text>
        <text x="42" y="56" font-size="11" font-weight="800" fill="#184d36">単語・熟語セクション満点！</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="8" fill="#c83e37"/>
        <text x="24" y="88" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">○</text>
        <text x="42" y="88" font-size="11" font-weight="800" fill="#184d36">例文穴埋めもスラスラ解答</text>
      </g>
      <text x="109" y="118" text-anchor="middle" font-size="10.5" font-weight="900" fill="#2e855e">期末前の手応えバッチリ！</text>
    </g>
    <g class="stamp-slam">
      <circle cx="358" cy="88" r="44" fill="#fffdf7" stroke="#c83e37" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="358" cy="88" r="36" fill="#fef0ec" stroke="#c83e37" stroke-width="2"/>
      <text x="358" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#c83e37">花丸◎</text>
      <text x="358" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#9c2c26">QUIZ CLEAR</text>
    </g>
  </svg>`;
}

function boulderingDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <rect class="confetti" x="52" y="20" width="10" height="6" rx="2" fill="#e87a5d"/>
    <rect class="confetti confetti-2" x="148" y="18" width="10" height="6" rx="2" fill="#f2c14e"/>
    <rect class="confetti confetti-3" x="394" y="22" width="10" height="6" rx="2" fill="#4b9d93"/>
    <polygon points="104,14 356,14 374,154 86,154" fill="#f7f2e6" stroke="#b8a88d" stroke-width="2.4"/>
    <rect x="206" y="24" width="48" height="22" rx="10" fill="#d94f3d" stroke="#7d2217" stroke-width="2"/>
    <text x="230" y="39" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">TOP!</text>
    <g transform="translate(198, 42)">
      <g class="cheer-jump">
        <path d="M18 46 L4 14 M46 46 L60 14" stroke="#4b9d93" stroke-width="9" stroke-linecap="round"/>
        <circle cx="32" cy="28" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 28 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 28 q3-4 6 0 M35 28 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M25 36 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 48 q18-7 36 0 l4 44 H10 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="164,46 168,54 176,57 168,60 164,68 160,60 152,57 160,54"/>
    </g>
    <g class="pop-badge">
      <rect x="122" y="138" width="216" height="26" rx="13" fill="#245746"/>
      <text x="230" y="155" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">足順を変えて見事完登！爽快！</text>
    </g>
  </svg>`;
}

function reportRushDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(38, 22)">
      <rect x="0" y="0" width="222" height="132" rx="9" fill="#233647" stroke="#16222e" stroke-width="2.4"/>
      <rect x="10" y="10" width="202" height="112" rx="5" fill="#fffdf7"/>
      <rect x="10" y="10" width="202" height="24" rx="4" fill="#245746"/>
      <text x="111" y="25.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">ITC-LMS · 課題提出完了</text>
      <g class="check-pop check-1">
        <circle cx="111" cy="68" r="20" fill="#2e855e"/>
        <path d="M101 68 l7 7 14-14" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <text x="111" y="108" text-anchor="middle" font-size="10.5" font-weight="900" fill="#184d36">締切より早めに提出完了！</text>
    </g>
    <g transform="translate(292, 54)">
      <g class="peer-sway">
        <circle cx="52" cy="26" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M33 26 q0-19 19-19 t19 19" fill="#2b4852"/>
        <path d="M44 26 q3-4 6 0 M55 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M46 35 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M32 48 q20-7 40 0 l5 44 H27 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="282" y="16" width="150" height="26" rx="13" fill="#245746"/>
      <text x="357" y="33" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">余裕の提出でひと安心！</text>
    </g>
  </svg>`;
}

function clubBreakStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f3e8" stroke="#cfc09e" stroke-width="2"/>
    <rect x="28" y="122" width="404" height="36" rx="8" fill="#d9be95" stroke="#8f6e43" stroke-width="2.2"/>
    <g transform="translate(54, 62)">
      <ellipse cx="32" cy="50" rx="22" ry="18" fill="#f2d7b6" stroke="#7c5636" stroke-width="2"/>
      <circle cx="32" cy="24" r="17" fill="#f2d7b6" stroke="#7c5636" stroke-width="2"/>
      <ellipse cx="16" cy="18" rx="6" ry="11" fill="#c99663" stroke="#7c5636" stroke-width="1.8"/>
      <ellipse cx="48" cy="18" rx="6" ry="11" fill="#c99663" stroke="#7c5636" stroke-width="1.8"/>
      <circle cx="26" cy="22" r="2" fill="#29404b"/><circle cx="38" cy="22" r="2" fill="#29404b"/>
      <circle cx="32" cy="27" r="2.2" fill="#4f331d"/>
    </g>
    <g transform="translate(178, 48)">
      <g class="peer-sway">
        <ellipse cx="52" cy="64" rx="34" ry="26" fill="#fff3db" stroke="#7c5636" stroke-width="2.4"/>
        <circle cx="52" cy="30" r="24" fill="#fff3db" stroke="#7c5636" stroke-width="2.4"/>
        <ellipse cx="28" cy="22" rx="8" ry="15" fill="#d4a068" stroke="#7c5636" stroke-width="2"/>
        <ellipse cx="76" cy="22" rx="8" ry="15" fill="#d4a068" stroke="#7c5636" stroke-width="2"/>
        <circle cx="44" cy="28" r="2.5" fill="#29404b"/><circle cx="60" cy="28" r="2.5" fill="#29404b"/>
        <ellipse cx="52" cy="35" rx="3.4" ry="2.4" fill="#4f331d"/>
        <path d="M40 62 l6 5 l6-5 l6 5 l6-5" fill="none" stroke="#c83e37" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="50" cy="70" r="5" fill="#fffdf7" stroke="#d4c6b2" stroke-width="1.4"/>
        <circle cx="58" cy="72" r="4" fill="#fffdf7" stroke="#d4c6b2" stroke-width="1.4"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="292" y="54" width="142" height="44" rx="14" fill="#fffdf7" stroke="#c85a32" stroke-width="2"/>
      <text x="363" y="72" text-anchor="middle" font-size="10.5" font-weight="900" fill="#9e3d28">いぬはしのお腹が</text>
      <text x="363" y="88" text-anchor="middle" font-size="10.5" font-weight="900" fill="#9e3d28">破れてる…！</text>
    </g>
    <g class="pop-badge">
      <rect x="122" y="12" width="216" height="26" rx="13" fill="#6e5638"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">部室のぬいぐるみコーナーで発見</text>
    </g>
  </svg>`;
}

function clubBreakDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbf5e8" stroke="#d8ba84" stroke-width="2"/>
    <rect x="36" y="124" width="388" height="34" rx="8" fill="#d9be95" stroke="#8f6e43" stroke-width="2.2"/>
    <g transform="translate(88, 62)">
      <rect x="0" y="28" width="92" height="42" rx="7" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="28" width="92" height="15" rx="5" fill="#245746"/>
      <text x="46" y="39" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff">簡易裁縫セット</text>
      <circle cx="24" cy="56" r="8" fill="#e06d53" stroke="#8a3220" stroke-width="1.6"/>
      <circle cx="48" cy="56" r="8" fill="#4b9d93" stroke="#1e5c55" stroke-width="1.6"/>
      <line x1="66" y1="50" x2="80" y2="62" stroke="#5d7280" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(216, 46)">
      <g class="cheer-jump">
        <ellipse cx="52" cy="64" rx="34" ry="26" fill="#fff3db" stroke="#7c5636" stroke-width="2.4"/>
        <circle cx="52" cy="30" r="24" fill="#fff3db" stroke="#7c5636" stroke-width="2.4"/>
        <ellipse cx="28" cy="22" rx="8" ry="15" fill="#d4a068" stroke="#7c5636" stroke-width="2"/>
        <ellipse cx="76" cy="22" rx="8" ry="15" fill="#d4a068" stroke="#7c5636" stroke-width="2"/>
        <path d="M40 28 q4-4 8 0 M56 28 q4-4 8 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="52" cy="35" rx="3.4" ry="2.4" fill="#4f331d"/>
        <path d="M40 64 h24 M45 60 v8 M52 60 v8 M59 60 v8" stroke="#245746" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="348,54 352,63 361,66 352,69 348,78 344,69 335,66 344,63"/>
    </g>
    <g class="pop-badge">
      <rect x="98" y="12" width="264" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">いぬはしのお腹を裁縫で綺麗に修復！</text>
    </g>
  </svg>`;
}

function teamLunchDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#eaf6ee" stroke="#92c2a3" stroke-width="2"/>
    <g transform="translate(76, 52)">
      <g class="cheer-jump">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#604231"/>
        <path d="M23 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 30 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q18-6 36 0 l4 48 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(198, 48)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M25 33 q7 5 14 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(322, 52)">
      <g class="cheer-jump cheer-jump-3">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#3a4c66"/>
        <path d="M23 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 30 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q18-6 36 0 l4 48 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="26" y="130" width="136" height="26" rx="12" fill="#fffdf7" stroke="#d98a2b" stroke-width="1.8"/>
      <text x="94" y="147" text-anchor="middle" font-size="10" font-weight="900" fill="#8f4a14">「そんな趣味あったの!?」</text>
    </g>
    <g class="chat-bubble chat-2">
      <rect x="298" y="130" width="136" height="26" rx="12" fill="#fffdf7" stroke="#245746" stroke-width="1.8"/>
      <text x="366" y="147" text-anchor="middle" font-size="10" font-weight="900" fill="#184d36">「本番も頑張ろう！」</text>
    </g>
    <g class="pop-badge">
      <rect x="102" y="12" width="256" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">食後の雑談で大盛り上がり・結束UP！</text>
    </g>
  </svg>`;
}

function cafeteriaMenuDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf6e8" stroke="#d9ba84" stroke-width="2"/>
    <g transform="translate(84, 48)">
      <g class="cheer-jump">
        <circle cx="34" cy="26" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 26 q0-20 20-20 t20 20" fill="#2b4852"/>
        <path d="M25 26 q3-4 6 0 M37 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M27 35 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 48 q22-8 44 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(212, 66)">
      <rect x="0" y="34" width="184" height="44" rx="8" fill="#5e7f74" stroke="#2a3f38" stroke-width="2.2"/>
      <ellipse cx="64" cy="56" rx="34" ry="12" fill="#fffdf7" stroke="#85968e" stroke-width="2"/>
      <circle cx="136" cy="56" r="14" fill="#fffdf7" stroke="#85968e" stroke-width="2"/>
      <text x="92" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="#c85a32">ごちそうさま！</text>
    </g>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="184,48 188,56 196,59 188,62 184,70 180,62 172,59 180,56"/>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#d96b43"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">150円丼ゲット！午後のやる気チャージ</text>
    </g>
  </svg>`;
}

function snacksVisitStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f7f3ea" stroke="#d4c09e" stroke-width="2"/>
    <rect x="34" y="46" width="64" height="114" rx="4" fill="#d9be95" stroke="#8f6e43" stroke-width="2.4"/>
    <circle cx="86" cy="102" r="4" fill="#5c4223"/>
    <g transform="translate(106, 52)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#3a4c66"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#678cb9" stroke="#29404b" stroke-width="2.2"/>
        <rect x="48" y="54" width="32" height="32" rx="4" fill="#f2d6a7" stroke="#8f6435" stroke-width="2"/>
        <text x="64" y="74" text-anchor="middle" font-size="8.5" font-weight="900" fill="#7c4a0a">差入</text>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="200" y="54" width="136" height="34" rx="14" fill="#fffdf7" stroke="#c85a32" stroke-width="2"/>
      <text x="268" y="75" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f3d21">「お疲れ！お菓子だよ」</text>
    </g>
    <g transform="translate(348, 56)">
      <g class="head-bob">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#2b4852"/>
        <circle cx="24" cy="23" r="2" fill="#29404b"/><circle cx="36" cy="23" r="2" fill="#29404b"/>
        <path d="M12 42 q18-6 36 0 l4 48 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#c85a32"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">部室のドアから先輩が差し入れ！</text>
    </g>
  </svg>`;
}

function romanceNightTalkDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13NightDoneSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#192847"/>
        <stop offset="100%" stop-color="#354b75"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13NightDoneSky)" stroke="#627ca6" stroke-width="2"/>
    <circle cx="394" cy="36" r="14" fill="#fff2b2"/>
    <circle cx="401" cy="32" r="12" fill="#213559"/>
    <g transform="translate(158, 50)">
      <g class="peer-sway">
        <circle cx="32" cy="26" r="18" fill="#f6d3b4" stroke="#182233" stroke-width="2.2"/>
        <path d="M14 26 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 26 q3-4 6 0 M35 26 q3-4 6 0" fill="none" stroke="#182233" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 35 q6 5 12 0" fill="none" stroke="#182233" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 47 q20-7 40 0 l5 48 H7 z" fill="#4b9d93" stroke="#182233" stroke-width="2.2"/>
      </g>
    </g>
    <g class="energy-rise">
      <path d="M230 78 c-4-6-12-4-12 2 c0 5 12 12 12 12 s12-7 12-12 c0-6-8-8-12-2z" fill="#ff8fab"/>
    </g>
    <g transform="translate(238, 50)">
      <g class="peer-sway peer-sway-2">
        <circle cx="32" cy="26" r="18" fill="#f6d3b4" stroke="#182233" stroke-width="2.2"/>
        <path d="M12 32 q2-24 20-24 t20 24 q-8-9-20-7 t-20 7z" fill="#593a32"/>
        <path d="M24 26 q3-4 6 0 M35 26 q3-4 6 0" fill="none" stroke="#182233" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 35 q6 5 12 0" fill="none" stroke="#182233" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 47 q20-7 40 0 l5 48 H7 z" fill="#e07a6b" stroke="#182233" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="116" y="14" width="228" height="26" rx="13" fill="#7d3650" stroke="#ffe4bd" stroke-width="1.6"/>
      <text x="230" y="31" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">本音を話せて、ぐっと距離が縮まった</text>
    </g>
  </svg>`;
}

function finalsForceShortDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf6f0" stroke="#92c2a3" stroke-width="2"/>
    <g transform="translate(46, 22)">
      <rect x="0" y="0" width="224" height="132" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="224" height="26" rx="7" fill="#245746"/>
      <text x="112" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">短時間整理 · メリハリ切替！</text>
      <g class="check-pop check-1">
        <circle cx="24" cy="52" r="8" fill="#2e855e"/>
        <path d="M20 52 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="42" y="56" font-size="10.5" font-weight="800" fill="#184d36">連絡とファイル整理だけ完了</text>
      </g>
      <g class="check-pop check-2">
        <circle cx="24" cy="84" r="8" fill="#2563a8"/>
        <path d="M20 84 l3 3 5-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        <text x="42" y="88" font-size="10.5" font-weight="800" fill="#1d3557">すぐ期末テスト対策へ復帰！</text>
      </g>
      <text x="112" y="118" text-anchor="middle" font-size="10" font-weight="900" fill="#2e855e">徹夜を回避して両立キープ</text>
    </g>
    <g class="stamp-slam">
      <circle cx="358" cy="88" r="42" fill="#fffdf7" stroke="#245746" stroke-width="4" stroke-dasharray="6 3"/>
      <circle cx="358" cy="88" r="34" fill="#e8f6ee" stroke="#245746" stroke-width="2"/>
      <text x="358" y="84" text-anchor="middle" font-size="13.5" font-weight="900" fill="#245746">整理完了</text>
      <text x="358" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="#184d36">SMART CUT</text>
    </g>
  </svg>`;
}

function readthroughOralStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf3ea" stroke="#d9b28a" stroke-width="2"/>
    <rect x="64" y="112" width="332" height="44" rx="8" fill="#d9be95" stroke="#8f6e43" stroke-width="2.2"/>
    <rect x="184" y="120" width="92" height="28" rx="5" fill="#fffdf7" stroke="#b86b24" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="230" y="138" text-anchor="middle" font-size="9.5" font-weight="900" fill="#9c4a18">資料ゼロ…</text>
    <g transform="translate(106, 48)">
      <g class="peer-sway">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="24" cy="25" r="2" fill="#29404b"/><circle cx="36" cy="25" r="2" fill="#29404b"/>
        <path class="sweat-drop" d="M50 14 q4 7 0 11 q-4-4 0-11z" fill="#5aa9d6"/>
        <path d="M12 45 q18-6 36 0 l4 24 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(292, 48)">
      <g class="peer-sway peer-sway-2">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#604231"/>
        <circle cx="24" cy="25" r="2" fill="#29404b"/><circle cx="36" cy="25" r="2" fill="#29404b"/>
        <path d="M12 45 q18-6 36 0 l4 24 H8 z" fill="#e8a24e" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="92" y="12" width="276" height="26" rx="13" fill="#b85428"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">資料なしの本番前夜…急ぎ口頭で作戦会議！</text>
    </g>
  </svg>`;
}

function eveRallyStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf4e6" stroke="#d9b27c" stroke-width="2"/>
    <g transform="translate(96, 52)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="172" y="54" width="144" height="36" rx="14" fill="#fffdf7" stroke="#c85a32" stroke-width="2"/>
      <text x="244" y="76" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f3d21">「統括、今までありがとう！」</text>
    </g>
    <g transform="translate(328, 52)">
      <g class="peer-sway peer-sway-2">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 30 q2-22 20-22 t20 22 q-8-8-20-6 t-20 6z" fill="#593a32"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#e07a6b" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#b85428"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">本番前夜の決起会 · 感謝を伝える</text>
    </g>
  </svg>`;
}

function romanceSealStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f6eff6" stroke="#c9adc9" stroke-width="2"/>
    <g transform="translate(116, 52)">
      <g class="head-bob">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="26" cy="25" r="2" fill="#29404b"/><circle cx="38" cy="25" r="2" fill="#29404b"/>
        <path d="M27 34 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="192" y="64" width="76" height="28" rx="14" fill="#fffdf7" stroke="#8f3d57" stroke-width="1.8"/>
      <text x="230" y="82" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f3d57">明日だね…</text>
    </g>
    <g transform="translate(284, 52)">
      <g class="head-bob">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M12 30 q2-22 20-22 t20 22 q-8-8-20-6 t-20 6z" fill="#593a32"/>
        <circle cx="26" cy="25" r="2" fill="#29404b"/><circle cx="38" cy="25" r="2" fill="#29404b"/>
        <path d="M27 34 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#e07a6b" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="122" y="12" width="216" height="26" rx="13" fill="#6b446e"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">本番前夜、2人で静かに向き合う</text>
    </g>
  </svg>`;
}

function inokashiraWalkDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(42, 46)">
      <rect x="0" y="0" width="136" height="106" rx="8" fill="#fffdf7" stroke="#245746" stroke-width="2.2"/>
      <rect x="0" y="0" width="136" height="24" rx="6" fill="#245746"/>
      <text x="68" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">井の頭線 お散歩達成</text>
      <text x="68" y="60" text-anchor="middle" font-size="15" font-weight="900" fill="#184d36">目的駅 到着！</text>
      <text x="68" y="86" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2e855e">歩数も気分もスッキリ</text>
    </g>
    <g transform="translate(214, 52)">
      <g class="cheer-jump">
        <circle cx="34" cy="24" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 24 q0-19 19-19 t19 19" fill="#2b4852"/>
        <path d="M25 24 q3-4 6 0 M37 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M27 33 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 46 q20-7 40 0 l5 52 H9 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(316, 74)">
      <rect x="0" y="42" width="102" height="28" rx="6" fill="#b88450" stroke="#6e4b28" stroke-width="2"/>
      <rect x="34" y="8" width="26" height="34" rx="5" fill="#77bee0" stroke="#2563a8" stroke-width="2"/>
      <rect x="42" y="2" width="10" height="6" rx="2" fill="#2563a8"/>
      <text x="48" y="60" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fffdf7">ベンチで一息</text>
    </g>
    <g class="pop-badge">
      <rect x="112" y="12" width="236" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">沿線を歩き切って頭スッキリ！</text>
    </g>
  </svg>`;
}

function karaokeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#243352" stroke="#5c76a3" stroke-width="2"/>
    <g class="sparkle" fill="#ffd166">
      <polygon points="62,36 66,44 74,47 66,50 62,58 58,50 50,47 58,44"/>
    </g>
    <g class="sparkle sparkle-2" fill="#80d4ff">
      <polygon points="398,36 402,44 410,47 402,50 398,58 394,50 386,47 394,44"/>
    </g>
    <g transform="translate(88, 56)">
      <g class="cheer-jump">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#162033" stroke-width="2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#604231"/>
        <path d="M22 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#162033" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 33 q6 6 12 0" fill="none" stroke="#162033" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 50 H8 z" fill="#e8a24e" stroke="#162033" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(198, 48)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="32" cy="24" r="19" fill="#f6d3b4" stroke="#162033" stroke-width="2"/>
        <path d="M13 24 q0-19 19-19 t19 19" fill="#2b4852"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#162033" stroke-width="2" stroke-linecap="round"/>
        <path d="M25 33 q7 6 14 0" fill="none" stroke="#162033" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 46 q20-7 40 0 l5 54 H7 z" fill="#4b9d93" stroke="#162033" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(310, 56)">
      <g class="cheer-jump cheer-jump-3">
        <circle cx="30" cy="24" r="18" fill="#f6d3b4" stroke="#162033" stroke-width="2"/>
        <path d="M12 24 q0-18 18-18 t18 18" fill="#3a4c66"/>
        <path d="M22 24 q3-4 6 0 M33 24 q3-4 6 0" fill="none" stroke="#162033" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 33 q6 6 12 0" fill="none" stroke="#162033" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q18-7 36 0 l4 50 H8 z" fill="#678cb9" stroke="#162033" stroke-width="2"/>
      </g>
    </g>
    <text x="156" y="70" font-size="18" font-weight="900" fill="#ffd166">♪</text>
    <text x="292" y="68" font-size="20" font-weight="900" fill="#8ce0c5">♫</text>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#d97a3a" stroke="#ffe49e" stroke-width="1.8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">マイクを回して大合唱・一気に仲良し！</text>
    </g>
  </svg>`;
}

function homeSlackDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf4e6" stroke="#d6bc92" stroke-width="2"/>
    <rect x="34" y="64" width="246" height="72" rx="16" fill="#d9976c" stroke="#8a5634" stroke-width="2.4"/>
    <rect x="46" y="86" width="222" height="44" rx="10" fill="#e6ac83" stroke="#8a5634" stroke-width="1.8"/>
    <g transform="translate(64, 52)">
      <rect x="46" y="34" width="136" height="36" rx="14" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      <g class="head-bob">
        <circle cx="34" cy="34" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M15 34 q0-19 19-19 t19 19" fill="#2b4852"/>
        <path d="M25 36 h7 M37 36 h7" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M29 44 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
      </g>
    </g>
    <g class="energy-rise">
      <text x="148" y="76" font-size="15" font-weight="900" fill="#8f5414">Zzz…</text>
    </g>
    <g transform="translate(306, 98)">
      <rect x="0" y="24" width="118" height="32" rx="6" fill="#c9a374" stroke="#7d5c35" stroke-width="2"/>
      <rect x="18" y="14" width="82" height="10" rx="3" fill="#465c70" stroke="#233240" stroke-width="1.8"/>
      <text x="59" y="8" text-anchor="middle" font-size="9" font-weight="900" fill="#245746">PCパタン（返信済）</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">返信してPCを閉じ、ソファでもう一眠り！</text>
    </g>
  </svg>`;
}

function rookieSlideDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(36, 46)">
      <rect x="0" y="0" width="184" height="108" rx="9" fill="#fffdf7" stroke="#245746" stroke-width="2.4"/>
      <rect x="0" y="0" width="184" height="24" rx="7" fill="#245746"/>
      <text x="92" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">見本スライド 1枚完成！</text>
      <g class="check-pop check-1">
        <circle cx="92" cy="64" r="18" fill="#2e855e"/>
        <path d="M84 64 l6 6 12-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      </g>
      <text x="92" y="96" text-anchor="middle" font-size="9.5" font-weight="900" fill="#184d36">見出しも図もバッチリ！</text>
    </g>
    <g transform="translate(248, 52)">
      <g class="cheer-jump">
        <path d="M52 50 L68 20" stroke="#e8a24e" stroke-width="8" stroke-linecap="round"/>
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#604231"/>
        <path d="M24 24 q3-4 6 0 M35 24 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 33 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 50 H7 z" fill="#e8a24e" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="314" y="64" width="128" height="32" rx="14" fill="#fffdf7" stroke="#d98a2b" stroke-width="2"/>
      <text x="378" y="84" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8f4a14">「次もやってみます！」</text>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">1枚完成して新入生が自信たっぷり挙手！</text>
    </g>
  </svg>`;
}

function driveDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13KamakuraSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9ad8fa"/>
        <stop offset="100%" stop-color="#e3f6ff"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13KamakuraSea)" stroke="#7db5d4" stroke-width="2"/>
    <circle cx="396" cy="36" r="18" fill="#ffd44f"/>
    <rect x="4" y="92" width="452" height="44" fill="#4da3d4"/>
    <path d="M18 106 q26-5 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0" fill="none" stroke="#d8f4ff" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="4" y="132" width="452" height="40" rx="8" fill="#5c6870"/>
    <line x1="20" y1="152" x2="440" y2="152" stroke="#fff7d6" stroke-width="3" stroke-dasharray="18 14"/>
    <g transform="translate(148, 86)">
      <g class="peer-sway">
        <path d="M22 36 L40 10 H126 L146 36 Z" fill="#3b8c7e" stroke="#243a42" stroke-width="2.4"/>
        <rect x="8" y="34" width="152" height="24" rx="8" fill="#3b8c7e" stroke="#243a42" stroke-width="2.4"/>
        <rect x="44" y="14" width="36" height="20" rx="3" fill="#e6f5fa"/>
        <rect x="86" y="14" width="36" height="20" rx="3" fill="#e6f5fa"/>
        <circle cx="62" cy="24" r="7" fill="#f6d3b4"/>
        <circle cx="104" cy="24" r="7" fill="#f6d3b4"/>
        <circle cx="42" cy="58" r="11" fill="#2e3b42" stroke="#fffdf7" stroke-width="2.2"/>
        <circle cx="126" cy="58" r="11" fill="#2e3b42" stroke="#fffdf7" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="26" rx="13" fill="#2563a8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">鎌倉で快晴！窓を開けて海沿いドライブ！</text>
    </g>
  </svg>`;
}

function slackRemindDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f6ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(36, 20)">
      <rect x="0" y="0" width="256" height="136" rx="10" fill="#fffdf7" stroke="#3a2845" stroke-width="2.4"/>
      <rect x="0" y="0" width="256" height="26" rx="8" fill="#3a2845"/>
      <text x="16" y="17" font-size="10.5" font-weight="900" fill="#fff">Slack · 返信が続々到着！</text>
      <g class="chat-bubble">
        <rect x="14" y="36" width="228" height="26" rx="8" fill="#e8f6ee" stroke="#62a885" stroke-width="1.6"/>
        <text x="24" y="53" font-size="10" font-weight="800" fill="#184d36">「了解です！今夜中に送ります！」</text>
      </g>
      <g class="chat-bubble chat-2">
        <rect x="14" y="70" width="228" height="26" rx="8" fill="#ebf3fb" stroke="#6c95c4" stroke-width="1.6"/>
        <text x="24" y="87" font-size="10" font-weight="800" fill="#1d3557">「リマインド助かりました！」</text>
      </g>
      <text x="24" y="120" font-size="10.5" font-weight="900" fill="#2e855e">👍 5   ✅ 確認完了   🙌 了解!</text>
    </g>
    <g transform="translate(316, 54)">
      <g class="cheer-jump">
        <circle cx="48" cy="26" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M28 26 q0-20 20-20 t20 20" fill="#2b4852"/>
        <path d="M39 26 q3-4 6 0 M51 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M41 35 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 48 q22-8 44 0 l5 48 H21 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="306" y="16" width="136" height="26" rx="13" fill="#245746"/>
      <text x="374" y="33" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">班の動きが復活！</text>
    </g>
  </svg>`;
}

function sleepInStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f4f2eb" stroke="#c7bfa8" stroke-width="2"/>
    <g transform="translate(328, 16)">
      <rect x="0" y="0" width="106" height="70" rx="6" fill="#d9e8f5" stroke="#85a6bd" stroke-width="2.2"/>
      <line x1="53" y1="0" x2="53" y2="70" stroke="#85a6bd" stroke-width="1.8"/>
    </g>
    <g transform="translate(28, 26)">
      <circle cx="44" cy="40" r="32" fill="#fffdf7" stroke="#5c7080" stroke-width="3"/>
      <line x1="44" y1="40" x2="30" y2="46" stroke="#29404b" stroke-width="3" stroke-linecap="round"/>
      <line x1="44" y1="40" x2="44" y2="58" stroke="#c85a32" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="16" y="66" width="56" height="18" rx="9" fill="#5c7080"/>
      <text x="44" y="78.5" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">08:30</text>
    </g>
    <g transform="translate(126, 68)">
      <rect x="18" y="48" width="186" height="46" rx="16" fill="#d7eaf7" stroke="#628aa6" stroke-width="2.4"/>
      <g class="head-bob">
        <circle cx="72" cy="38" r="19" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M53 38 q0-19 19-19 t19 19" fill="#2b4852"/>
        <path d="M64 40 h6 M76 40 h6" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M68 47 q4 2 8 0" fill="none" stroke="#29404b" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <path d="M24 64 q90-14 174 0 v24 a12 12 0 0 1 -12 12 H36 a12 12 0 0 1 -12 -12 z" fill="#eaf4fc" stroke="#628aa6" stroke-width="2.2"/>
    </g>
    <g class="energy-rise">
      <text x="234" y="88" font-size="15" font-weight="900" fill="#5c7080">Zzz…</text>
    </g>
    <g class="pop-badge">
      <rect x="116" y="14" width="214" height="26" rx="13" fill="#5c7080"/>
      <text x="223" y="31" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">試験明けの朝…もう少しだけ二度寝</text>
    </g>
  </svg>`;
}

function netCafeDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f5ee" stroke="#8ec2a1" stroke-width="2"/>
    <g transform="translate(36, 44)">
      <rect x="0" y="0" width="224" height="110" rx="8" fill="#233647" stroke="#16222e" stroke-width="2.4"/>
      <rect x="10" y="10" width="96" height="42" rx="4" fill="#e8f6ee"/>
      <rect x="118" y="10" width="96" height="42" rx="4" fill="#ebf3fb"/>
      <rect x="10" y="58" width="204" height="42" rx="4" fill="#fffdf7"/>
      <text x="58" y="35" text-anchor="middle" font-size="10" font-weight="900" fill="#184d36">班員A (接続OK)</text>
      <text x="166" y="35" text-anchor="middle" font-size="10" font-weight="900" fill="#1d3557">班員B (音声クリア)</text>
      <text x="112" y="84" text-anchor="middle" font-size="11" font-weight="900" fill="#2e855e">✓ 防音個室から最終確認に合流！</text>
    </g>
    <g transform="translate(292, 54)">
      <g class="cheer-jump">
        <circle cx="48" cy="26" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M28 26 q0-20 20-20 t20 20" fill="#2b4852"/>
        <path d="M24 28 q0-24 24-24 t24 24" fill="none" stroke="#1d3557" stroke-width="3.2"/>
        <path d="M39 26 q3-4 6 0 M51 26 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M41 35 q7 6 14 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M26 48 q22-8 44 0 l5 48 H21 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="112" y="12" width="236" height="26" rx="13" fill="#2563a8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">旅先のネットカフェから無事合流！</text>
    </g>
  </svg>`;
}

function syncCampStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#e8f3eb" stroke="#96be9e" stroke-width="2"/>
    <path d="M4 130 Q120 112 240 126 T456 122 L456 172 L4 172 Z" fill="#c2e0c4"/>
    <g transform="translate(26, 46)">
      <polygon points="56,12 6,96 106,96" fill="#d97b38" stroke="#803d14" stroke-width="2.4"/>
      <polygon points="56,36 38,96 74,96" fill="#3a2c24"/>
      <text x="56" y="88" text-anchor="middle" font-size="10" font-weight="900" fill="#ffe7b3">Zzz…</text>
    </g>
    <g transform="translate(162, 66)">
      <rect x="0" y="42" width="144" height="36" rx="7" fill="#c49a6c" stroke="#7d5932" stroke-width="2"/>
      <rect x="14" y="16" width="52" height="28" rx="4" fill="#1d3557" stroke="#29404b" stroke-width="2"/>
      <text x="40" y="33" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">レポート</text>
      <rect x="78" y="16" width="54" height="28" rx="4" fill="#245746" stroke="#163b2f" stroke-width="2"/>
      <text x="105" y="33" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">参加要項</text>
    </g>
    <g class="chat-bubble">
      <rect x="316" y="54" width="122" height="44" rx="13" fill="#fffdf7" stroke="#9e5a2b" stroke-width="2"/>
      <text x="377" y="72" text-anchor="middle" font-size="10" font-weight="900" fill="#7c3e16">キャンプなのに</text>
      <text x="377" y="88" text-anchor="middle" font-size="10" font-weight="900" fill="#7c3e16">みんなヘトヘト…</text>
    </g>
    <g class="pop-badge">
      <rect x="112" y="12" width="236" height="26" rx="13" fill="#5e6b3b"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">試験明けの同期キャンプ、日程ミス!?</text>
    </g>
  </svg>`;
}

function syncCampDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13StarSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#14223b"/>
        <stop offset="100%" stop-color="#284166"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13StarSky)" stroke="#4c6b94" stroke-width="2"/>
    <g class="sparkle" fill="#ffe680">
      <circle cx="56" cy="48" r="2.6"/><circle cx="104" cy="36" r="2"/><circle cx="164" cy="58" r="2.5"/>
      <circle cx="296" cy="44" r="2.6"/><circle cx="364" cy="56" r="2.2"/><circle cx="410" cy="40" r="2.6"/>
      <polygon points="230,44 233,51 240,54 233,57 230,64 227,57 220,54 227,51"/>
    </g>
    <path d="M4 134 Q160 116 320 128 T456 124 L456 172 L4 172 Z" fill="#1b332b"/>
    <g transform="translate(86, 86)">
      <polygon points="44,8 4,68 84,68" fill="#d97b38" stroke="#ffd89e" stroke-width="1.8"/>
    </g>
    <g transform="translate(216, 102)">
      <g class="energy-rise">
        <path d="M16 46 Q4 26 16 10 Q28 26 16 46 Z" fill="#ff9636"/>
        <path d="M16 46 Q10 32 16 20 Q22 32 16 46 Z" fill="#ffe066"/>
      </g>
      <line x1="2" y1="48" x2="30" y2="44" stroke="#7c4e24" stroke-width="4" stroke-linecap="round"/>
      <line x1="2" y1="44" x2="30" y2="48" stroke="#5e3918" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(286, 86)">
      <g class="peer-sway">
        <circle cx="26" cy="24" r="14" fill="#f6d3b4" stroke="#1b2a32" stroke-width="1.8"/>
        <circle cx="62" cy="26" r="14" fill="#f6d3b4" stroke="#1b2a32" stroke-width="1.8"/>
        <path d="M12 40 q14-5 28 0 l4 30 H8 z" fill="#4b9d93"/>
        <path d="M48 42 q14-5 28 0 l4 28 H44 z" fill="#678cb9"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="114" y="12" width="232" height="26" rx="13" fill="#f0b93c"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#1b2a32">満天の星空は最高！心が軽くなった</text>
    </g>
  </svg>`;
}

function liveAutographSceneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fff7e8" stroke="#e2ba74" stroke-width="2"/>
    <g class="sparkle" fill="#f0b93c">
      <polygon points="48,48 52,56 60,59 52,62 48,70 44,62 36,59 44,56"/>
      <polygon points="412,50 415,57 422,60 415,63 412,70 409,63 402,60 409,57"/>
    </g>
    <g transform="translate(70, 50)">
      <g class="cheer-jump">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#3b4d63"/>
        <path d="M23 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 30 q6 5 12 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q18-6 36 0 l4 50 H8 z" fill="#2563a8" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(166, 54)">
      <rect x="0" y="0" width="128" height="96" rx="8" fill="#fffdf7" stroke="#d49b38" stroke-width="2.4"/>
      <text x="64" y="22" text-anchor="middle" font-size="9.5" font-weight="800" fill="#8f5416">即席サイン色紙</text>
      <path class="data-line data-line-1" d="M22 52 Q42 30 58 54 T96 48 Q106 46 110 62" fill="none" stroke="#1b2a32" stroke-width="3" stroke-linecap="round"/>
      <text x="64" y="82" text-anchor="middle" font-size="10" font-weight="900" fill="#245746">FairWind ☆</text>
    </g>
    <g transform="translate(324, 52)">
      <g class="peer-sway">
        <circle cx="30" cy="22" r="17" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M13 22 q0-17 17-17 t17 17" fill="#2b4852"/>
        <path d="M23 22 q3-4 6 0 M33 22 q3-4 6 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 42 q18-6 36 0 l4 48 H8 z" fill="#245746" stroke="#29404b" stroke-width="2"/>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#c85a32"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">「サインください！」スター気分！</text>
    </g>
  </svg>`;
}

function livePhotoFlipSceneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#edf4fb" stroke="#99b6d6" stroke-width="2"/>
    <rect x="52" y="44" width="356" height="114" rx="10" fill="#fffdf7" stroke="#2f4d66" stroke-width="2.6"/>
    <g transform="translate(92, 62)">
      <g class="peer-sway">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 42 q16-6 32 0 l4 44 H8 z" fill="#4b9d93" stroke="#29404b" stroke-width="2"/>
        <text x="28" y="68" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">K</text>
      </g>
    </g>
    <g transform="translate(202, 58)">
      <g class="cheer-jump">
        <circle cx="28" cy="22" r="17" fill="#f6d3b4" stroke="#c85a32" stroke-width="2.4"/>
        <path d="M11 42 q17-6 34 0 l4 46 H7 z" fill="#c85a32" stroke="#29404b" stroke-width="2"/>
        <text x="28" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">ꓘ</text>
      </g>
    </g>
    <g transform="translate(312, 62)">
      <g class="peer-sway peer-sway-2">
        <circle cx="28" cy="22" r="16" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 42 q16-6 32 0 l4 44 H8 z" fill="#678cb9" stroke="#29404b" stroke-width="2"/>
        <text x="28" y="68" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">K</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="86" y="12" width="288" height="26" rx="13" fill="#2563a8"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">記念写真！統括のイニシャルポーズだけ反転</text>
    </g>
  </svg>`;
}

function liveAkamonRamenSceneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf0e8" stroke="#dfa288" stroke-width="2"/>
    <rect x="26" y="116" width="408" height="44" rx="9" fill="#e6cfa8" stroke="#9e7f52" stroke-width="2.2"/>
    <g transform="translate(132, 60)">
      <path d="M14 52 Q14 96 74 96 Q134 96 134 52 Z" fill="#29404b" stroke="#182730" stroke-width="2.4"/>
      <ellipse cx="74" cy="52" rx="60" ry="18" fill="#c83e2b" stroke="#801d12" stroke-width="2"/>
      <ellipse cx="74" cy="52" rx="48" ry="12" fill="#df5a32"/>
      <circle cx="56" cy="50" r="6" fill="#6fb068"/>
      <circle cx="92" cy="52" r="7" fill="#ffe699"/>
      <g class="energy-rise">
        <path d="M52 24 q-5-9 0-18 M74 20 q-5-9 0-18 M96 24 q-5-9 0-18" fill="none" stroke="#d95a38" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="288" y="54" width="144" height="44" rx="14" fill="#fffdf7" stroke="#c83e2b" stroke-width="2"/>
      <text x="360" y="72" text-anchor="middle" font-size="10.5" font-weight="900" fill="#a82616">「か、辛い〜！」</text>
      <text x="360" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6e3a28">学食ランチで大盛り上がり</text>
    </g>
    <g class="pop-badge">
      <rect x="104" y="12" width="252" height="26" rx="13" fill="#b83b24"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">本郷の学食で名物・赤門ラーメン！</text>
    </g>
  </svg>`;
}

function livePhoneCallSceneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fbece8" stroke="#d99684" stroke-width="2"/>
    <g transform="translate(56, 48)">
      <rect x="0" y="0" width="160" height="106" rx="9" fill="#fffdf7" stroke="#4a3154" stroke-width="2.4"/>
      <rect x="0" y="0" width="160" height="24" rx="7" fill="#4a154b"/>
      <text x="80" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff"># おはようスレッド</text>
      <text x="14" y="46" font-size="9.5" font-weight="800" fill="#29404b">班長：班わけ変更確認！</text>
      <rect x="14" y="56" width="132" height="22" rx="6" fill="#fbe7df" stroke="#d89279" stroke-width="1.4"/>
      <text x="80" y="71" text-anchor="middle" font-size="9.5" font-weight="900" fill="#9e3d28">コン担：未反応…</text>
      <text x="80" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#6b5647">既読・スタンプなし</text>
    </g>
    <g transform="translate(274, 48)">
      <g class="peer-sway">
        <rect x="16" y="4" width="76" height="104" rx="12" fill="#29404b" stroke="#182730" stroke-width="2.4"/>
        <rect x="24" y="16" width="60" height="74" rx="6" fill="#fffdf7"/>
        <circle cx="54" cy="44" r="14" fill="#c83e37"/>
        <text x="54" y="49" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">CALL</text>
        <text x="54" y="74" text-anchor="middle" font-size="9.5" font-weight="900" fill="#9e3d28">発信中…</text>
      </g>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#b83b24"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">当日コン担から返信なし！急いで鬼電</text>
    </g>
  </svg>`;
}

function liveFastFoodSlackSceneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f2f6ef" stroke="#9ec0a8" stroke-width="2"/>
    <g transform="translate(46, 46)">
      <rect x="0" y="0" width="236" height="110" rx="10" fill="#fffdf7" stroke="#4a154b" stroke-width="2.4"/>
      <rect x="0" y="0" width="236" height="24" rx="8" fill="#4a154b"/>
      <text x="118" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff"># 雑談スレッド（出張組より）</text>
      <rect x="18" y="34" width="200" height="64" rx="7" fill="#fff6e0" stroke="#e0b662" stroke-width="1.8"/>
      <circle cx="72" cy="68" r="18" fill="#e69f38" stroke="#8f4e14" stroke-width="2"/>
      <rect x="52" y="64" width="40" height="8" rx="3" fill="#6fb068"/>
      <rect x="116" y="50" width="26" height="34" rx="4" fill="#d94b38" stroke="#801d12" stroke-width="1.8"/>
      <rect x="122" y="42" width="4" height="10" fill="#f5cf42"/><rect x="129" y="40" width="4" height="12" fill="#f5cf42"/><rect x="136" y="43" width="4" height="9" fill="#f5cf42"/>
      <rect x="162" y="52" width="22" height="32" rx="4" fill="#678cb9" stroke="#29404b" stroke-width="1.8"/>
    </g>
    <g class="chat-bubble">
      <rect x="302" y="58" width="132" height="46" rx="14" fill="#fffdf7" stroke="#245746" stroke-width="2"/>
      <text x="368" y="76" text-anchor="middle" font-size="10" font-weight="900" fill="#184d36">地方まで来て</text>
      <text x="368" y="92" text-anchor="middle" font-size="10" font-weight="900" fill="#184d36">ファストフード!?(笑)</text>
    </g>
    <g class="pop-badge">
      <rect x="98" y="12" width="264" height="26" rx="13" fill="#245746"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">出張組から楽しそうな写真が届いた！</text>
    </g>
  </svg>`;
}

function afterpartyYukariDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fcf5e6" stroke="#d9b478" stroke-width="2"/>
    <g transform="translate(26, 46)">
      <rect x="0" y="0" width="66" height="44" rx="5" fill="#1d3557" stroke="#0f2038" stroke-width="2"/>
      <text x="33" y="28" text-anchor="middle" font-size="14" font-weight="900" fill="#fffdf7">ゆかり</text>
    </g>
    <g transform="translate(114, 48)">
      <g class="cheer-jump">
        <circle cx="28" cy="20" r="15" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 38 q16-6 32 0 l4 38 H8 z" fill="#245746" stroke="#163b2f" stroke-width="2"/>
        <text x="28" y="60" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">FW</text>
      </g>
    </g>
    <g transform="translate(202, 46)">
      <g class="cheer-jump cheer-jump-2">
        <circle cx="28" cy="20" r="15" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 38 q16-6 32 0 l4 38 H8 z" fill="#245746" stroke="#163b2f" stroke-width="2"/>
        <text x="28" y="60" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">FW</text>
      </g>
    </g>
    <g transform="translate(290, 48)">
      <g class="cheer-jump cheer-jump-3">
        <circle cx="28" cy="20" r="15" fill="#f6d3b4" stroke="#29404b" stroke-width="2"/>
        <path d="M12 38 q16-6 32 0 l4 38 H8 z" fill="#245746" stroke="#163b2f" stroke-width="2"/>
        <text x="28" y="60" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">FW</text>
      </g>
    </g>
    <rect x="46" y="120" width="368" height="38" rx="8" fill="#d9b482" stroke="#8f6632" stroke-width="2.2"/>
    <rect x="92" y="128" width="84" height="22" rx="4" fill="#fffdf7" stroke="#8f6632" stroke-width="1.6"/>
    <rect x="196" y="128" width="84" height="22" rx="4" fill="#fffdf7" stroke="#8f6632" stroke-width="1.6"/>
    <rect x="300" y="128" width="84" height="22" rx="4" fill="#fffdf7" stroke="#8f6632" stroke-width="1.6"/>
    <g class="pop-badge">
      <rect x="96" y="12" width="268" height="26" rx="13" fill="#c85a32"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">お揃いTシャツで定番「ゆかり」の打ち上げ！</text>
    </g>
  </svg>`;
}

function epilogueNightBusSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#1e2d47" stroke="#5c769e" stroke-width="2"/>
    <rect x="4" y="126" width="452" height="46" rx="6" fill="#3a4554"/>
    <line x1="20" y1="148" x2="440" y2="148" stroke="#f0d57a" stroke-width="3" stroke-dasharray="18 14"/>
    <g transform="translate(86, 56)">
      <g class="peer-sway">
        <rect x="0" y="10" width="236" height="68" rx="12" fill="#e8eef5" stroke="#29404b" stroke-width="2.4"/>
        <rect x="0" y="54" width="236" height="14" fill="#2563a8"/>
        <rect x="18" y="22" width="40" height="24" rx="4" fill="#1b2a32"/>
        <rect x="68" y="22" width="40" height="24" rx="4" fill="#1b2a32"/>
        <rect x="118" y="22" width="40" height="24" rx="4" fill="#1b2a32"/>
        <rect x="168" y="22" width="52" height="24" rx="4" fill="#283d54"/>
        <circle cx="52" cy="80" r="13" fill="#1b2a32" stroke="#cbd5e1" stroke-width="3"/>
        <circle cx="186" cy="80" r="13" fill="#1b2a32" stroke="#cbd5e1" stroke-width="3"/>
      </g>
    </g>
    <g class="chat-bubble">
      <rect x="334" y="54" width="102" height="42" rx="12" fill="#fffdf7" stroke="#c85a32" stroke-width="2"/>
      <text x="385" y="72" text-anchor="middle" font-size="10.5" font-weight="900" fill="#9e3d28">渋滞12時間…</text>
      <text x="385" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#245746">無事帰着！</text>
    </g>
    <g class="pop-badge">
      <rect x="116" y="12" width="228" height="26" rx="13" fill="#f0b93c"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#1b2a32">出張帰りの夜行バス、長い旅路の締め</text>
    </g>
  </svg>`;
}

function romanceChoiceStorySVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="v13RomChoiceSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f5b895"/>
        <stop offset="100%" stop-color="#fde4cc"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="452" height="168" rx="12" fill="url(#v13RomChoiceSky)" stroke="#d99a74" stroke-width="2"/>
    <path d="M4 134 Q230 120 456 134 L456 172 L4 172 Z" fill="#d9b492"/>
    <g transform="translate(132, 50)">
      <g class="peer-sway">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#2b4852"/>
        <circle cx="26" cy="25" r="2.1" fill="#29404b"/><circle cx="38" cy="25" r="2.1" fill="#29404b"/>
        <path d="M27 33 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#4b9d93" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g transform="translate(264, 50)">
      <g class="peer-sway peer-sway-2">
        <circle cx="32" cy="24" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.2"/>
        <path d="M14 24 q0-18 18-18 t18 18" fill="#604231"/>
        <circle cx="26" cy="25" r="2.1" fill="#29404b"/><circle cx="38" cy="25" r="2.1" fill="#29404b"/>
        <path d="M27 33 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 45 q20-7 40 0 l5 52 H7 z" fill="#e88a68" stroke="#29404b" stroke-width="2.2"/>
      </g>
    </g>
    <g class="sparkle" fill="#e05a7a">
      <path d="M230 68 c-4-7 -14-5 -14 3 c0 7 14 14 14 14 s14-7 14-14 c0-8 -10-10 -14-3 z"/>
    </g>
    <g class="pop-badge">
      <rect x="108" y="12" width="244" height="26" rx="13" fill="#b84a62"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">合宿の帰り道、統括と2人きり…</text>
    </g>
  </svg>`;
}

function escapeSvgText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeTeamLabel(teamName?: string): string {
  const trimmed = (teamName ?? "").trim();
  if (!trimmed) return "FairWind";
  return trimmed.length > 10 ? `${trimmed.slice(0, 10)}…` : trimmed;
}

function livePhoneCallGoodDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#ebf8f0" stroke="#9fd3b6" stroke-width="2"/>
    <rect x="14" y="136" width="432" height="28" rx="6" fill="#d7e6dc" stroke="#9ab5a4" stroke-width="1.8"/>
    <rect x="24" y="20" width="112" height="26" rx="6" fill="#1c533f"/>
    <text x="80" y="37" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">本郷三丁目 改札</text>
    <rect x="28" y="88" width="20" height="58" rx="4" fill="#4f6d61" stroke="#29404b" stroke-width="2"/>
    <rect x="108" y="88" width="20" height="58" rx="4" fill="#4f6d61" stroke="#29404b" stroke-width="2"/>
    <path d="M48 112h60" stroke="#76b898" stroke-width="4" stroke-dasharray="6 4"/>
    <g transform="translate(178, 22)">
      <g class="head-bob">
        <circle cx="44" cy="36" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M22 38 q-3-24 22-24 q24 0 22 24 q-9-11-19-9 q-9 9-25 9z" fill="#2c4452" stroke="#29404b" stroke-width="2"/>
        <circle cx="37" cy="38" r="2.4" fill="#29404b"/>
        <circle cx="52" cy="38" r="2.4" fill="#29404b"/>
        <path d="M38 46 q6 6 13 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="31" cy="44" rx="4" ry="2" fill="#e9988566"/>
        <ellipse cx="57" cy="44" rx="4" ry="2" fill="#e9988566"/>
      </g>
      <path d="M20 62 q24-8 48 0 l8 46 H12 z" fill="#1f7a52" stroke="#29404b" stroke-width="2.3"/>
      <path d="M18 72 l-22-14" stroke="#1f7a52" stroke-width="8" stroke-linecap="round"/>
      <path d="M68 72 l20-16" stroke="#1f7a52" stroke-width="8" stroke-linecap="round"/>
      <rect x="82" y="38" width="16" height="26" rx="3" fill="#24322d" stroke="#1f7a52" stroke-width="2"/>
    </g>
    <rect x="292" y="22" width="148" height="44" rx="10" fill="#ffffff" stroke="#1f7a52" stroke-width="2"/>
    <text x="366" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#135e3c">もう駅に着いてます！</text>
    <text x="366" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#48755f">2コールで即応答</text>
    <g transform="translate(332, 84)">
      <g class="sparkle-pop">
        <path d="M18 0 L22 12 L34 16 L22 20 L18 32 L14 20 L2 16 L14 12 Z" fill="#f3c14b" stroke="#c08a1d" stroke-width="1.5"/>
      </g>
    </g>
    <text x="366" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#1c533f">余裕で合流 · 開会準備バッチリ！</text>
  </svg>`;
}

function livePhoneCallNormalDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fff7e8" stroke="#e2be84" stroke-width="2"/>
    <rect x="14" y="136" width="432" height="28" rx="6" fill="#eadcc4" stroke="#b99c6b" stroke-width="1.8"/>
    <rect x="24" y="102" width="114" height="40" rx="8" fill="#c7d8e6" stroke="#5c7488" stroke-width="2"/>
    <path d="M24 102 Q81 80 138 102" fill="#e5eff8" stroke="#5c7488" stroke-width="2"/>
    <g transform="translate(172, 20)">
      <g class="head-bob">
        <circle cx="44" cy="36" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M22 36 q-4-24 22-24 q24 0 22 24 q-8-10-18-8 q-10 8-26 8z" fill="#324854" stroke="#29404b" stroke-width="2"/>
        <circle cx="37" cy="36" r="2.6" fill="#29404b"/>
        <circle cx="52" cy="36" r="2.6" fill="#29404b"/>
        <ellipse cx="44" cy="46" rx="4.5" ry="5.5" fill="#c44133"/>
      </g>
      <path d="M20 62 q24-8 48 0 l8 46 H12 z" fill="#d07b1f" stroke="#29404b" stroke-width="2.3"/>
      <path d="M8 22 l10-10 M4 38 l12-4" stroke="#c87419" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(72, 22)">
        <g class="sweat-drop">
          <path d="M4 0 C8 6 8 11 4 11 C0 11 0 6 4 0 Z" fill="#4ea3e3"/>
        </g>
      </g>
    </g>
    <g transform="translate(302, 74)">
      <g class="peer-sway">
        <rect x="0" y="0" width="38" height="60" rx="7" fill="#1e2a25" stroke="#c87419" stroke-width="2.4"/>
        <rect x="5" y="8" width="28" height="38" rx="3" fill="#fff2d4"/>
        <text x="19" y="31" text-anchor="middle" font-size="11" font-weight="800" fill="#a85708">着信5</text>
      </g>
    </g>
    <rect x="278" y="18" width="164" height="44" rx="10" fill="#ffffff" stroke="#c87419" stroke-width="2"/>
    <text x="360" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#8b4d08">今すぐ飛び出します！！</text>
    <text x="360" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#a06928">鬼電5回目で飛び起きた</text>
    <text x="360" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#8b4d08">開会ギリギリ滑り込みセーフ！</text>
  </svg>`;
}

function livePhoneCallBadDoneSVG(): string {
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf0f0" stroke="#dfb0b0" stroke-width="2"/>
    <rect x="14" y="136" width="432" height="28" rx="6" fill="#ebd5d5" stroke="#bd8f8f" stroke-width="1.8"/>
    <rect x="28" y="24" width="92" height="122" rx="12" fill="#202523" stroke="#b43333" stroke-width="2.5"/>
    <rect x="36" y="36" width="76" height="92" rx="5" fill="#361c1c"/>
    <text x="74" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#ff9e9e">応答なし</text>
    <text x="74" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffd2d2">留守番電話</text>
    <g transform="translate(74, 110)">
      <g class="sparkle-pop">
        <circle cx="0" cy="0" r="8" fill="none" stroke="#ff7c7c" stroke-width="2"/>
      </g>
    </g>
    <g transform="translate(166, 26)">
      <g class="head-bob">
        <circle cx="40" cy="34" r="20" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M20 36 q-3-22 20-22 q22 0 20 22 q-8-10-17-8 q-8 8-23 8z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="33" cy="35" r="2.4" fill="#29404b"/>
        <circle cx="47" cy="35" r="2.4" fill="#29404b"/>
        <path d="M33 44 h14" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <path d="M18 58 q22-8 44 0 l7 48 H11 z" fill="#1c533f" stroke="#29404b" stroke-width="2.3"/>
    </g>
    <g transform="translate(242, 34)">
      <g class="peer-sway">
        <circle cx="34" cy="30" r="18" fill="#f6d3b4" stroke="#29404b" stroke-width="2.1"/>
        <path d="M16 32 q-3-19 18-19 q19 0 18 19 q-7-8-15-6 q-7 6-21 6z" fill="#5b4636" stroke="#29404b" stroke-width="1.8"/>
        <circle cx="28" cy="31" r="2.1" fill="#29404b"/>
        <circle cx="40" cy="31" r="2.1" fill="#29404b"/>
        <path d="M29 39 q5 3 10 0" fill="none" stroke="#29404b" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 52 q20-7 40 0 l6 44 H8 z" fill="#3d7392" stroke="#29404b" stroke-width="2.1"/>
      </g>
    </g>
    <rect x="304" y="20" width="140" height="44" rx="10" fill="#ffffff" stroke="#b43333" stroke-width="2"/>
    <text x="374" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#8d2121">冒頭は自分が回す！</text>
    <text x="374" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#9a4949">班長＆班員で緊急代打</text>
    <text x="346" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#8d2121">ヒヤッとしたが団結力で乗り切った！</text>
  </svg>`;
}

function liveAutographCursiveDoneSVG(_tone: Tone, teamName?: string): string {
  const label = escapeSvgText(normalizeTeamLabel(teamName));
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#fdf9ee" stroke="#d8be82" stroke-width="2"/>
    <rect x="136" y="16" width="298" height="144" rx="12" fill="#fffdf6" stroke="#c89a4b" stroke-width="2.4"/>
    <path d="M158 118 Q278 96 410 112" fill="none" stroke="#1c533f" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.5"/>
    <text x="285" y="72" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="25" font-weight="700" fill="#1c533f">${label} ★</text>
    <text x="285" y="102" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="16" font-weight="700" fill="#2c6b53">Hancho Signature</text>
    <text x="285" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8b6220">即席スター風・筆記体サイン！</text>
    <g transform="translate(26, 30)">
      <g class="head-bob">
        <circle cx="42" cy="36" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M20 38 q-3-24 22-24 q24 0 22 24 q-9-11-19-9 q-9 9-25 9z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="35" cy="38" r="2.4" fill="#29404b"/>
        <circle cx="49" cy="38" r="2.4" fill="#29404b"/>
        <path d="M36 46 q6 6 13 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <path d="M18 62 q24-8 48 0 l8 50 H10 z" fill="#1c533f" stroke="#29404b" stroke-width="2.3"/>
      <g transform="translate(76, 12)">
        <g class="sparkle-pop">
          <path d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z" fill="#f2bf48" stroke="#be881a" stroke-width="1.3"/>
        </g>
      </g>
    </g>
  </svg>`;
}

function liveAutographKaishoDoneSVG(_tone: Tone, teamName?: string): string {
  const label = escapeSvgText(normalizeTeamLabel(teamName));
  return `<svg class="v13-anim-svg" viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="452" height="168" rx="12" fill="#f4f6f1" stroke="#b9c9bf" stroke-width="2"/>
    <rect x="132" y="16" width="302" height="144" rx="10" fill="#fffdf8" stroke="#2a3d34" stroke-width="2.4"/>
    <rect x="142" y="25" width="282" height="126" rx="5" fill="none" stroke="#d8ceb7" stroke-width="1.5"/>
    <text x="272" y="72" text-anchor="middle" font-family="'Yu Mincho', 'Hiragino Mincho ProN', serif" font-size="22" font-weight="800" fill="#17231f">${label} 班長</text>
    <text x="272" y="106" text-anchor="middle" font-family="'Yu Mincho', 'Hiragino Mincho ProN', serif" font-size="14.5" font-weight="700" fill="#3a5248">「応援してます！」</text>
    <rect x="378" y="108" width="34" height="34" rx="4" fill="none" stroke="#b43333" stroke-width="2.2"/>
    <text x="395" y="130" text-anchor="middle" font-family="'Yu Mincho', serif" font-size="13" font-weight="800" fill="#b43333">班長</text>
    <text x="252" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#5a6c64">一文字ずつ真っ直ぐ硬派な楷書</text>
    <g transform="translate(24, 30)">
      <g class="head-bob">
        <circle cx="42" cy="36" r="22" fill="#f6d3b4" stroke="#29404b" stroke-width="2.3"/>
        <path d="M20 38 q-3-24 22-24 q24 0 22 24 q-9-11-19-9 q-9 9-25 9z" fill="#2b4852" stroke="#29404b" stroke-width="2"/>
        <circle cx="35" cy="38" r="2.4" fill="#29404b"/>
        <circle cx="49" cy="38" r="2.4" fill="#29404b"/>
        <path d="M36 47 q6 4 12 0" fill="none" stroke="#29404b" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <path d="M18 62 q24-8 48 0 l8 50 H10 z" fill="#245746" stroke="#29404b" stroke-width="2.3"/>
    </g>
  </svg>`;
}

export interface V13SceneRenderOptions {
  teamName?: string;
}

const extraBuilders: Record<
  V13ExtraSceneKey,
  (tone: Tone, options?: V13SceneRenderOptions) => string
> = {
  analysisStory: analysisStorySVG,
  analysisDone: analysisDoneSVG,
  rumorMap: rumorMapSVG,
  zoomStory: zoomStorySVG,
  zoomDone: zoomDoneSVG,
  surveyStory: surveyStorySVG,
  surveyDone: surveyDoneSVG,
  boardGameStory: boardGameStorySVG,
  celebration: celebrationSVG,
  iceCream: iceCreamSVG,
  iceCreamDone: iceCreamDoneSVG,
  studyDone: studyDoneSVG,
  examForceStory: examForceStorySVG,
  examClear: examClearSVG,
  examPanic: examPanicSVG,
  coldRest: coldRestSVG,
  surveyAnalysisStory: surveyAnalysisStorySVG,
  conceptStory: conceptStorySVG,
  conceptDone: conceptDoneSVG,
  walkHomeStory: walkHomeStorySVG,
  romanceDinnerDone: romanceDinnerDoneSVG,
  clubChatStory: clubChatStorySVG,
  wikiReadStory: wikiReadStorySVG,
  wikiReadDone: wikiReadDoneSVG,
  contentMakeStory: contentMakeStorySVG,
  contentMakeDone: contentMakeDoneSVG,
  jointMeetingStory: jointMeetingStorySVG,
  jointMeetingDone: jointMeetingDoneSVG,
  clubChairStory: clubChairStorySVG,
  mediationStory: mediationStorySVG,
  mediationDone: mediationDoneSVG,
  sendaiTripStory: sendaiTripStorySVG,
  sendaiTripDone: sendaiTripDoneSVG,
  polishStory: polishStorySVG,
  polishDone: polishDoneSVG,
  rookieDmStory: rookieDmStorySVG,
  rookieDmDone: rookieDmDoneSVG,
  practiceStory: practiceStorySVG,
  practiceDone: practiceDoneSVG,
  provisionalPracticeStory: provisionalPracticeStorySVG,
  snacksBreakDone: snacksBreakDoneSVG,
  romanceNightTalk: romanceNightTalkSVG,
  finalsClear: finalsClearSVG,
  finalsPanic: finalsPanicSVG,
  readthroughStory: readthroughStorySVG,
  readthroughDone: readthroughDoneSVG,
  netCafeStory: netCafeStorySVG,
  romanceSealDone: romanceSealDoneSVG,
  liveStageReady: liveStageReadySVG,
  liveStageDone: liveStageDoneSVG,
  summerCampDone: summerCampDoneSVG,
  romanceEnding: romanceEndingSVG,
  epilogueDigest: epilogueDigestSVG,
  rookieWaitDone: rookieWaitDoneSVG,
  polishTextDone: polishTextDoneSVG,
  polishTimeDone: polishTimeDoneSVG,
  komabaWalkStory: komabaWalkStorySVG,
  komabaWalkDone: komabaWalkDoneSVG,
  sleepInDone: sleepInDoneSVG,
  liveFormatScene: liveFormatSceneSVG,
  liveContentScene: liveContentSceneSVG,
  livePrepCheckScene: livePrepCheckSceneSVG,
  liveExtraScene: liveExtraSceneSVG,
  afterpartyDone: afterpartyDoneSVG,
  summerCampAllDone: summerCampAllDoneSVG,
  clubLocalInfoDone: clubLocalInfoDoneSVG,
  bicycleParkStory: bicycleParkStorySVG,
  boulderingStory: boulderingStorySVG,
  cafeteriaMenuStory: cafeteriaMenuStorySVG,
  napSunsetDone: napSunsetDoneSVG,
  runningStory: runningStorySVG,
  commutePracticeStory: commutePracticeStorySVG,
  homeSlackStory: homeSlackStorySVG,
  muskanCurryStory: muskanCurryStorySVG,
  liveFormatTour: liveFormatTourSVG,
  liveFormatTrip: liveFormatTripSVG,
  liveFormatOnline: liveFormatOnlineSVG,
  liveContentZero: liveContentZeroSVG,
  livePrepCheckZero: livePrepCheckZeroSVG,
  liveExtraLocal: liveExtraLocalSVG,
  epilogueSurvey: epilogueSurveySVG,
  epilogueReport: epilogueReportSVG,
  epilogueWiki: epilogueWikiSVG,
  epilogueShinkansen: epilogueShinkansenSVG,
  contentMakeCT: contentMakeCTSVG,
  contentMakePT: contentMakePTSVG,
  contentMakePD: contentMakePDSVG,
  contentMakeWS: contentMakeWSSVG,
  contentMakeRush: contentMakeRushSVG,
  pdSpeakerStory: pdSpeakerStorySVG,
  pdSpeakerDone: pdSpeakerDoneSVG,
  practiceZeroFrameDone: practiceZeroFrameDoneSVG,
  practiceZeroOralDone: practiceZeroOralDoneSVG,
  practiceProvisionalDone: practiceProvisionalDoneSVG,
  readthroughPagesDone: readthroughPagesDoneSVG,
  readthroughBackupDone: readthroughBackupDoneSVG,
  readthroughOralDone: readthroughOralDoneSVG,
  izakayaStory: izakayaStorySVG,
  inokashiraWalkStory: inokashiraWalkStorySVG,
  chinesePairStory: chinesePairStorySVG,
  tutoringStory: tutoringStorySVG,
  zoomStudentDone: zoomStudentDoneSVG,
  surveyAnalysisDone: surveyAnalysisDoneSVG,
  surveyUncollectedStory: surveyUncollectedStorySVG,
  resumeStudyStory: resumeStudyStorySVG,
  muskanCurryDone: muskanCurryDoneSVG,
  langQuizStory: langQuizStorySVG,
  commutePracticeDone: commutePracticeDoneSVG,
  walkHomeStationDone: walkHomeStationDoneSVG,
  conceptDoneTodai: () =>
    conceptAxisDoneSVG(
      "「いざ行こう、東大へ！」",
      "東大の魅力をまっすぐ伝える軸",
      "#c85a32",
    ),
  conceptDoneDaily: () =>
    conceptAxisDoneSVG(
      "「日常の悩みに寄り添う」",
      "勉強法・部活との両立に寄り添う軸",
      "#2563a8",
    ),
  conceptDoneCareer: () =>
    conceptAxisDoneSVG(
      "「進路の選択肢を広げる」",
      "東大の魅力と等身大の悩みの折衷軸",
      "#245746",
    ),
  reportRushStory: reportRushStorySVG,
  teamLunchStory: teamLunchStorySVG,
  rookieSlideStory: rookieSlideStorySVG,
  slackRemindStory: slackRemindStorySVG,
  examForceSoloDone: examForceSoloDoneSVG,
  examForceMtgDone: examForceMtgDoneSVG,
  examBreakMeetingCard: examBreakMeetingCardSVG,
  finalsForceStory: finalsForceStorySVG,
  soloRefreshDone: soloRefreshDoneSVG,
  surveyStructuredDone: surveyStructuredDoneSVG,
  surveyFreeformDone: surveyFreeformDoneSVG,
  surveyInsightDailyDone: surveyInsightDailyDoneSVG,
  surveyInsightCareerDone: surveyInsightCareerDoneSVG,
  surveyFreeformMeaningDone: surveyFreeformMeaningDoneSVG,
  surveyFreeformCampusDone: surveyFreeformCampusDoneSVG,
  surveyHypothesisDone: surveyHypothesisDoneSVG,
  surveyFollowupSentDone: surveyFollowupSentDoneSVG,
  pdSpeakerRookieDone: pdSpeakerRookieDoneSVG,
  pdSpeakerSeniorDone: pdSpeakerSeniorDoneSVG,
  contentMakeRushPrimary: contentMakeRushPrimarySVG,
  contentMakeRushWS: contentMakeRushWSSVG,
  practiceProvStudentDone: practiceProvStudentDoneSVG,
  practiceProvTimingDone: practiceProvTimingDoneSVG,
  practiceHybridDone: practiceHybridDoneSVG,
  practiceOfflineDone: practiceOfflineDoneSVG,
  practiceOnlineDone: practiceOnlineDoneSVG,
  practiceTimingDone: practiceTimingDoneSVG,
  chinesePairDone: chinesePairDoneSVG,
  tutoringDone: tutoringDoneSVG,
  clubChatDone: clubChatDoneSVG,
  resumeStudyDone: resumeStudyDoneSVG,
  langQuizDone: langQuizDoneSVG,
  boulderingDone: boulderingDoneSVG,
  reportRushDone: reportRushDoneSVG,
  clubBreakStory: clubBreakStorySVG,
  clubBreakDone: clubBreakDoneSVG,
  teamLunchDone: teamLunchDoneSVG,
  cafeteriaMenuDone: cafeteriaMenuDoneSVG,
  snacksVisitStory: snacksVisitStorySVG,
  romanceNightTalkDone: romanceNightTalkDoneSVG,
  finalsForceShortDone: finalsForceShortDoneSVG,
  readthroughOralStory: readthroughOralStorySVG,
  eveRallyStory: eveRallyStorySVG,
  romanceSealStory: romanceSealStorySVG,
  inokashiraWalkDone: inokashiraWalkDoneSVG,
  karaokeDone: karaokeDoneSVG,
  homeSlackDone: homeSlackDoneSVG,
  rookieSlideDone: rookieSlideDoneSVG,
  driveDone: driveDoneSVG,
  slackRemindDone: slackRemindDoneSVG,
  sleepInStory: sleepInStorySVG,
  netCafeDone: netCafeDoneSVG,
  syncCampStory: syncCampStorySVG,
  syncCampDone: syncCampDoneSVG,
  liveAutographScene: liveAutographSceneSVG,
  liveAutographCursiveDone: (tone, options) =>
    liveAutographCursiveDoneSVG(tone, options?.teamName),
  liveAutographKaishoDone: (tone, options) =>
    liveAutographKaishoDoneSVG(tone, options?.teamName),
  livePhotoFlipScene: livePhotoFlipSceneSVG,
  liveAkamonRamenScene: liveAkamonRamenSceneSVG,
  livePhoneCallScene: livePhoneCallSceneSVG,
  livePhoneCallGoodDone: livePhoneCallGoodDoneSVG,
  livePhoneCallNormalDone: livePhoneCallNormalDoneSVG,
  livePhoneCallBadDone: livePhoneCallBadDoneSVG,
  liveFastFoodSlackScene: liveFastFoodSlackSceneSVG,
  afterpartyYukariDone: afterpartyYukariDoneSVG,
  epilogueNightBus: epilogueNightBusSVG,
  romanceChoiceStory: romanceChoiceStorySVG,
  ...poolSceneBuilders,
};

function isExtraSceneKey(key: V13SceneKey): key is V13ExtraSceneKey {
  return key in extraBuilders;
}

export function renderV13SceneSVG(
  sceneKey: V13SceneKey,
  tone: Tone,
  options?: V13SceneRenderOptions,
): string {
  if (isExtraSceneKey(sceneKey)) {
    return extraBuilders[sceneKey](tone, options);
  }
  return storySceneSVG(sceneKey, tone);
}
