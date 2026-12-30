# 技術ガイド

[ゲーム紹介に戻る](../README.md)

| 知りたいこと | 読み始める場所 |
|---|---|
| 13週間のゲームがどう進むか | [構成と状態遷移](architecture.md) |
| 同意から保存・分析・削除まで | [ローカル D1 での検証](cloud.md) |
| 安全なセーブをどう判定するか | [不具合の再現と修正](decisions/2026-12-30-game-state.md) |
| モックや制作ツールをどう使ったか | [試作の振り返り](experiments/2026-12-29-retrospective.md) |

## 実行環境

Node.js 24 と npm を使用します。下のどちらかを選び、リポジトリのルートから実行します。本番の認証情報やプレイデータは不要です。

## D1 と感想フォームを試す

Node.js 24 を推奨します。Wrangler は初回実行時に npm から取得します。

```sh
npm ci
npm run build:cloud
npm run db:local
npm run preview:cloud
```

[ローカルD1版](http://127.0.0.1:4196/) の「保存・感想」で同意すると、進行を保存し、任意の感想を送れます。別のターミナルで `npm run analysis:local` を実行すると集計結果を確認できます。[確認手順と実装の対応表](cloud.md)

## ゲームだけを試す

```sh
npm ci
npm run dev
```

ターミナルに表示されたローカルURLを開きます。遊び方を確認し、班名を入力して担当高校を選んでください。セーブは同じブラウザーとオリジンで再開できます。クリア後は記念カードを SVG で保存したり、印刷画面から PDF にしたりできます。

配信用ビルドは `npm run build`、確認は `npm run preview` で [4176番ポート](http://127.0.0.1:4176/) を開きます。

## コードを読む

1. [React の入口](../src/solo/main.tsx) → [プレイヤー画面](../src/player/V13Mode.tsx) で、操作と進行の対応を確認できます。
2. [ゲームエンジン](../src/game/v13Engine.ts) の `commitWeeklyActions` から、予定の確定、[イベント](../src/game/v13Events.ts)の選択、状態変化を追えます。
3. [端末保存](../src/storage/v13Save.ts) が再開用データを検査し、[結果出力](../src/results/v13Souvenir.ts) が完走データから記念カードを作ります。
4. [同意画面](../src/solo/CloudPanel.tsx) → [Worker](../src/worker/solo.ts) → [D1のテーブル定義](../migrations/solo/0001_cloud.sql) で、送信から保存・削除までを追えます。

[設計と開発の経緯](architecture.md) · [試作の振り返り](experiments/2026-12-29-retrospective.md) · [データの扱い](../SECURITY.md)

[設計の検討記録 ― 学業と体調の取り違えをどう防ぐか](decisions/2026-12-30-game-state.md)

## 検証する

```sh
npm run typecheck
npm run format:check
npm test
npx playwright install chromium
npm run test:e2e
npm run test:cloud
```

[単体テスト](../tests/v13-engine.test.ts)でゲームの進行と評価を検査します。[ブラウザーテスト](../tests/solo/play.spec.ts)は PC とスマホ相当の Chromium で実行します。第4週・第9週・完走画面にはエンジンで生成したセーブを使います。テスト時は手動プレビューを止めてください。
