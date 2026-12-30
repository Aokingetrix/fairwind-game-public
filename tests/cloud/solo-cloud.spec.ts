import { expect, test, type Page } from "@playwright/test";

const saveKey = "fairwind-solo:v13-saves:v1";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

async function startGame(page: Page) {
  await page.getByLabel("班の名前").fill("春風班");
  await page.getByRole("button", { name: /担当する高校を選ぶ/ }).click();
  await page.getByRole("button", { name: /潮風高校/ }).click();
  await page.getByRole("button", { name: /で始める/ }).click();
  await button(page, "今週の予定を選ぶ").click();
  await expect(
    page.getByRole("heading", { name: /今週の予定を.*選んでください/ }),
  ).toBeVisible();
}

async function localSave(page: Page) {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "{}").SOLO,
    saveKey,
  );
}

async function expectWrite(
  page: Page,
  method: string,
  path: string,
  label: string,
) {
  const [response] = await Promise.all([
    page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname === path &&
        response.request().method() === method,
    ),
    button(page, label).click(),
  ]);
  expect(response.status()).toBe(200);
  return response;
}

function recordCalls(page: Page) {
  const calls: string[] = [];
  page.on("request", (request) => {
    const { pathname } = new URL(request.url());
    if (pathname.startsWith("/api/"))
      calls.push(request.method() + " " + pathname);
  });
  return calls;
}

test("未同意・拒否後は通信せずに開始・再開できる", async ({ page }) => {
  const calls = recordCalls(page);
  await page.goto("/");
  await button(page, "閉じる").click();
  await button(page, "保存・感想").click();
  await button(page, "送信せずに遊ぶ").click();
  await startGame(page);
  await page.reload();
  await page.getByRole("button", { name: /第1週の続きから再開/ }).click();
  await expect(
    page.getByRole("heading", { name: /今週の予定を.*選んでください/ }),
  ).toBeVisible();
  expect(calls).toEqual([]);
});

test("同意後にD1へ保存し、感想を送り、同じブラウザーで復元・削除できる", async ({
  page,
  request,
  baseURL,
}) => {
  const headers = { Origin: new URL(baseURL!).origin };
  const calls = recordCalls(page);
  await page.goto("/");
  await button(page, "閉じる").click();
  await startGame(page);
  const original = await localSave(page);
  expect(original).toMatchObject({
    teamName: "春風班",
    game: { week: 1, phase: "choose_actions" },
  });

  await button(page, "保存・感想").click();
  expect(calls).toEqual([]);
  await expectWrite(page, "PUT", "/api/save", "同意して有効にする");
  const backup = await page.request.get("/api/save", { headers });
  expect(backup.status()).toBe(200);
  expect((await backup.json()).save.game).toEqual(original.game);
  // The request fixture uses another cookie jar, unlike page.request.
  expect((await request.get("/api/save", { headers })).status()).toBe(401);

  const text = "第1週の予定を選びやすかったです。";
  await page.getByLabel("感想（任意）").fill(text);
  expect(calls).not.toContain("POST /api/feedback");
  const feedback = await expectWrite(
    page,
    "POST",
    "/api/feedback",
    "感想を送る",
  );
  expect(feedback.request().postDataJSON()).toEqual({ text });

  // Lose both the local game and consent preference, retaining only the cookie.
  calls.length = 0;
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await button(page, "閉じる").click();
  expect(await localSave(page)).toBeUndefined();
  await button(page, "保存・感想").click();
  expect(calls).toEqual([]);
  await expectWrite(page, "POST", "/api/consent", "同意して有効にする");
  page.once("dialog", (dialog) => dialog.accept());
  await button(page, "クラウドから復元").click();
  await expect(
    page.getByRole("button", { name: /第1週の続きから再開/ }),
  ).toBeVisible();
  expect((await localSave(page)).game).toEqual(original.game);

  await button(page, "保存・感想").click();
  page.once("dialog", (dialog) => dialog.accept());
  await expectWrite(page, "DELETE", "/api/data", "送信を停止して削除");
  expect((await page.request.get("/api/save", { headers })).status()).toBe(401);
  expect((await localSave(page)).game).toEqual(original.game);
});

test("クラウド保存に失敗しても、端末内で今週の予定を確定できる", async ({
  page,
}) => {
  await page.route("**/api/save", (route) =>
    route.request().method() === "PUT"
      ? route.abort("internetdisconnected")
      : route.continue(),
  );
  await page.goto("/");
  await button(page, "閉じる").click();
  await startGame(page);
  await button(page, "保存・感想").click();
  await Promise.all([
    page.waitForEvent(
      "requestfailed",
      (request) =>
        request.method() === "PUT" &&
        new URL(request.url()).pathname === "/api/save",
    ),
    button(page, "同意して有効にする").click(),
  ]);
  await expect(page.getByRole("dialog").getByRole("status")).toContainText(
    "通信に失敗しました",
  );
  await button(page, "閉じる").click();
  await page.locator('[data-action="preparation"]').click();
  await page.locator('[data-action="study"]').click();
  await button(page, "この予定で今週を進める").click();
  await expect
    .poll(() => localSave(page))
    .toMatchObject({
      game: { phase: "event_play", week: 1 },
    });
});
