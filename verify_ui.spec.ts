import { test, expect } from '@playwright/test';
import path from 'path';

const filesToVerify = [
  'stitch_my_life_health_companion/dashboard/code.html',
  'stitch_my_life_health_companion/education_center/code.html'
];

for (const filePath of filesToVerify) {
  const absolutePath = `file://${path.resolve(filePath)}`;
  const fileName = path.basename(path.dirname(filePath));

  test(`verify rendering of ${fileName}`, async ({ page }) => {
    await page.goto(absolutePath);
    // Wait for fonts to load (approximation)
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `screenshot_${fileName}.png`, fullPage: true });

    // Check if at least one material icon is visible
    const materialIcon = page.locator('.material-symbols-outlined').first();
    await expect(materialIcon).toBeVisible();
  });
}
