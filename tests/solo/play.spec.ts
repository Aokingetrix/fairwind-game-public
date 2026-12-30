import { readFile } from "node:fs/promises";
import { expect, test as base, type Page } from "@playwright/test";
import { checkpoint, type CheckpointWeek } from "./checkpoint";

const key = "fairwind-solo:v13-saves:v1";
const query = "/?mode=v13&view=host&dev=1&room=ABC123&variant=energy";

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (
        url.origin !== baseURL ||
        url.pathname.startsWith("/api/") ||
        ["fetch", "xhr"].includes(request.resourceType())
      ) {
        errors.push(request.url());
      }
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});

async function saved(page: Page) {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "{}").SOLO,
    key,
  );
}

test("公開URLではイベント用の指定を無視して開始・再開できる", async ({
  page,
}) => {
  await page.goto(query);
  await page.getByRole("button", { name: "閉じる", exact: true }).click();
  await expect(page.getByRole("textbox")).toHaveCount(1);
  await expect(
    page.getByText(/ルームコード|進行役|ゲート|試遊モード切替/),
  ).toHaveCount(0);
  await page.getByLabel("班の名前").fill("春風班");
  await page.getByRole("button", { name: /担当する高校を選ぶ/ }).click();
  await page.getByRole("button", { name: /潮風高校/ }).click();
  await page.getByRole("button", { name: /で始める/ }).click();
  await page.getByRole("button", { name: "今週の予定を選ぶ" }).click();
  const plans = page.getByRole("heading", {
    name: /今週の予定を.*選んでください/,
  });
  await expect(plans).toBeVisible();
  await expect
    .poll(() => saved(page))
    .toMatchObject({
      roomCode: "",
      waitingGate: null,
      variant: "climax",
      teamName: "春風班",
      schoolId: "oshima_hybrid",
      game: { phase: "choose_actions", week: 1 },
    });
  await page.reload();
  await page.getByRole("button", { name: /第1週の続きから再開/ }).click();
  await expect(plans).toBeVisible();
  expect(
    await page.evaluate(() =>
      localStorage.getItem("fairwind-playtest:v13-saves:v1"),
    ),
  ).toBeNull();
});

async function openCheckpoint(page: Page, week: CheckpointWeek) {
  const game = checkpoint(week);
  const slot = {
    version: 1,
    slotKey: "SOLO",
    roomCode: "",
    savedAt: new Date().toISOString(),
    variant: game.variant,
    schoolId: game.schoolId,
    teamName: game.teamName,
    waitingGate: null,
    game,
  };
  await page.addInitScript(
    ({ key, slot }) =>
      localStorage.setItem(key, JSON.stringify({ SOLO: slot })),
    { key, slot },
  );
  await page.goto("/");
  await page.getByRole("button", { name: "閉じる", exact: true }).click();
}

for (const week of [4, 9] as const) {
  test(`第${week}週からゲート待ちなしで翌週へ進める`, async ({ page }) => {
    await openCheckpoint(page, week);
    await page
      .getByRole("button", { name: `第${week}週の続きから再開する` })
      .click();
    await page.getByRole("button", { name: `第${week + 1}週へ進む` }).click();
    await expect
      .poll(() => saved(page))
      .toMatchObject({ waitingGate: null, game: { week: week + 1 } });
    await expect(page.getByRole("dialog")).toBeVisible();
  });
}

test("完走セーブから記念カードを保存・印刷し、第1週から再プレイできる", async ({
  page,
}) => {
  await openCheckpoint(page, 13);
  const click = async (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("前回の結果をもう一度見る");
  await click("選択の結果と称号を見る");
  await click("結果を保存・印刷する");
  await expect(
    page.getByText(/ルーム|進行役|ゲート|QR|共有リンク/),
  ).toHaveCount(0);

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: /SVG/ }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/\.svg$/);
  const svg = await readFile(await download.path(), "utf8");
  expect(svg).toContain("春風班の13週間");

  // Verify print dispatch and the actual print layout without opening a system dialog.
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.printed = "yes";
    };
  });
  await page.getByRole("button", { name: /PDF/ }).click();
  await expect(page.locator("body")).toHaveAttribute("data-printed", "yes");
  await page.emulateMedia({ media: "print" });
  const card = page.getByAltText("春風班の記念カード");
  await expect(card).toBeVisible();
  expect(
    await card.evaluate((img: HTMLImageElement) =>
      decodeURIComponent(img.src.split(",")[1]),
    ),
  ).toEqual(svg);
  await page.emulateMedia({ media: "screen" });
  await click("閉じる");
  await click("全13週のダイジェストを見る");
  await click("今の設定でもう一度遊ぶ");
  await click("今週の予定を選ぶ");
  await expect
    .poll(() => saved(page))
    .toMatchObject({
      teamName: "春風班",
      schoolId: "hongo_ct",
      roomCode: "",
      waitingGate: null,
      game: { week: 1, phase: "choose_actions", logs: [] },
    });
});
