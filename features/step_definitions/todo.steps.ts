import { Given, When, Then, Before, After, AfterStep, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';

let browser: Browser;
let page: Page;

if (process.env.DEBUG_CUCUMBER) {
  setDefaultTimeout(1000 * 60 * 10);
}

Before(async () => {
  browser = await chromium.launch({
    headless: false,
    slowMo: 200
  });
  const context = await browser.newContext();
  page = await context.newPage();
});

After(async () => {
  if (process.env.DEBUG_CUCUMBER) {
    const finalMs = Number(process.env.DEBUG_FINAL_MS) || 5000;
    await page.waitForTimeout(finalMs);
  }
  await browser.close();
});

AfterStep(async () => {
  if (process.env.DEBUG_CUCUMBER) {
    const pauseMs = Number(process.env.DEBUG_STEP_MS) || 5000;
    await page.waitForTimeout(pauseMs);
  }
});

Given('je suis sur la page TodoMVC', async () => {
  await page.goto('https://demo.playwright.dev/todomvc');
  await page.waitForLoadState('load');
});

When('j\'ajoute la tâche {string}', async (task: string) => {
  await page.getByPlaceholder('What needs to be done?').fill(task);
  await page.keyboard.press('Enter');
});

When('je supprime la tâche {string}', async (task: string) => {
  const todoItem = page.locator('li', { hasText: task });
  await todoItem.hover();
  await todoItem.locator('button.destroy').click();
});

When('je coche la tâche {string}', async (task: string) => {
  const todoItem = page.locator('li', { hasText: task });
  await todoItem.locator('input.toggle').check();
});

Then('la tâche {string} est visible dans la liste', { timeout: 15000 }, async (task: string) => {
  const todoItem = page.locator('li', { hasText: task });
  await todoItem.waitFor({ state: 'visible' });
  await expect(todoItem).toBeVisible();
});

Then('la tâche {string} n\'est plus visible dans la liste', { timeout: 15000 }, async (task: string) => {
  const todoItem = page.locator('li', { hasText: task });
  await todoItem.waitFor({ state: 'detached' });
  await expect(todoItem).toHaveCount(0);
});

Then('la tâche {string} apparaît comme terminée', async (task: string) => {
  const todoItem = page.locator('li', { hasText: task });
  await expect(todoItem).toHaveClass(/completed/);
});
