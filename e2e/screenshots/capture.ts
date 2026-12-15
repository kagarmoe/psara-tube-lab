import { test } from "@playwright/test";

const only = process.env.SHOTS?.split(",").map((s) => s.trim()).filter(Boolean);

function wanted(name: string): boolean {
  return !only || only.includes(name);
}

test("capture login", async ({ page }, testInfo) => {
  if (!wanted("login")) return;
  await page.goto("/login");
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(300);
  await page.screenshot({
    path: `pr-screenshots/psara-tube-lab-login-${testInfo.project.name}.png`,
    fullPage: true,
  });
});

test("capture signed-in surfaces", async ({ page }, testInfo) => {
  if (only && only.every((s) => s === "login")) return;
  await page.goto("/login");
  await page.getByRole("button", { name: /Enter as Demo Member/ }).click();
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(500);
  for (
    const [name, path] of [
      ["home", "/"],
      ["search-6sn7", "/?q=6SN7"],
      ["mystery-tube", "/mystery-tube"],
      ["pull-sheets", "/pull-sheets"],
    ] as [string, string][]
  ) {
    if (!wanted(name)) continue;
    await page.goto(path);
    await page.waitForLoadState("networkidle").catch(() => {});
    await page.waitForTimeout(400);
    await page.screenshot({
      path: `pr-screenshots/psara-tube-lab-${name}-${testInfo.project.name}.png`,
      fullPage: true,
    });
  }
});
