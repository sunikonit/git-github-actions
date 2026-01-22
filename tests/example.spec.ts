import { test } from "@playwright/test";
test(`leaftaps login sample`, async ({ page }) => {
  await page.goto(`http://leaftaps.com/opentaps/control/main`);
  await page.fill(`//input[@id="username"]`, `demosalesmanager`);
  await page.fill(`//input[@id="password"]`, `crmsfa`);
  await page.click(`//input[@type="submit"]`);
  await page.click(`//a[contains(text(),"CRM/SFA")]`);
});