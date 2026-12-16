import { test, expect } from "@playwright/test";
import ko from "../../src/i18n/dictionaries/ko.json";
import en from "../../src/i18n/dictionaries/en.json";
import zh from "../../src/i18n/dictionaries/zh.json";
import ja from "../../src/i18n/dictionaries/ja.json";

for (const [locale, d] of Object.entries({ ko, en, zh, ja })) {
  test(`${locale}: chief profile, team profiles and shared hours`, async ({ page }) => {
    await page.goto(`/${locale}/about`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(d.aboutMedical.heading);
    await expect(page.locator("#chief-doctor")).toContainText(d.doctors[0].name);
    for (const field of ["education", "career", "publications"] as const) {
      await expect(page.locator("#chief-doctor").getByRole("heading", { name: d.aboutMedical[field], exact: true })).toBeVisible();
    }
    const team = page.locator("#affiliated-doctors ul.grid > li");
    await expect(team).toHaveCount(2);
    await expect(team.nth(0)).toContainText(d.doctors[1].name);
    await expect(team.nth(1)).toContainText(d.doctors[2].name);
    // 사진이 없는 의료진 소개: 이미지가 하나도 없어야 한다.
    await expect(page.locator("#chief-doctor img, #affiliated-doctors img")).toHaveCount(0);
    await page.locator("#location").scrollIntoViewIfNeeded();
    await expect(page.locator("#location dt")).toHaveCount(d.clinic.hours.length + d.clinic.location.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
