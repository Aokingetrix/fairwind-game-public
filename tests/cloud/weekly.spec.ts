import { test, expect } from "@playwright/test";
import { checkpoint } from "../solo/checkpoint";

test("同意後、週の切り替えで最新の端末セーブを自動送信する", async ({
  page,
}) => {
  const game = checkpoint(4);
  const slot = {
    version: 1,
    slotKey: "SOLO",
    roomCode: "",
    savedAt: new Date(Date.now() - 60000).toISOString(),
    variant: game.variant,
    schoolId: game.schoolId,
    teamName: game.teamName,
    waitingGate: null,
    game,
  };
  await page.addInitScript(
    (slot) =>
      localStorage.setItem(
        "fairwind-solo:v13-saves:v1",
        JSON.stringify({ SOLO: slot }),
      ),
    slot,
  );
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await page.goto("/");
  await button("閉じる").click();
  await button("保存・感想").click();
  await button("同意して有効にする").click();
  await expect(button("今すぐ保存")).toBeEnabled();
  await button("閉じる").click();
  await button("第4週の続きから再開する").click();
  const written = page.waitForResponse(
    (r) =>
      r.url().endsWith("/api/save") &&
      r.request().method() === "PUT" &&
      r.request().postDataJSON().save.game.week === 5,
  );
  await button("第5週へ進む").click();
  expect((await written).status()).toBe(200);
  const result = await page.evaluate(async () =>
    (await fetch("/api/save")).json(),
  );
  expect(result.save.game.week).toBe(5);
  expect(result.save.game.logs).toEqual(game.logs);
});
