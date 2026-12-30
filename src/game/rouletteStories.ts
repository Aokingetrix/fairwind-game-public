export type Story = { title: string; story: string };
export type Outcome = Story & { change: number };

export const weekCount = 4;
export const faces = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type Face = (typeof faces)[number];
export type Tone = "bad" | "normal" | "good";
export type WheelLayout = readonly [
  Tone,
  Tone,
  Tone,
  Tone,
  Tone,
  Tone,
  Tone,
  Tone,
  Tone,
  Tone,
];

export const tones: Record<
  Tone,
  { mark: string; label: string; expression: number }
> = {
  bad: { mark: "×", label: "失敗", expression: 35 },
  normal: { mark: "〇", label: "ふつうの結果", expression: 70 },
  good: { mark: "◎", label: "いい結果", expression: 85 },
};

export const activities = ["preparation", "meeting", "study"] as const;
export type Activity = (typeof activities)[number];

export const stories = {
  preparation: {
    label: "企画準備",
    status: "企画準備",
    person: "solo",
  },
  meeting: {
    label: "班会",
    status: "班員の仲",
    person: "rookie",
  },
  study: {
    label: "各自勉強",
    status: "学業",
    person: "team",
  },
} satisfies Record<
  Activity,
  {
    label: string;
    status: string;
    person: "solo" | "rookie" | "team";
  }
>;
