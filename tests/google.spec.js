import { test, expect } from '@playwright/test';

/* ==============================
   1️⃣ Valid Login Test
============================== */
test('Valid Login Test', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.fill('#username', 'student');
  await page.fill('#password', 'Password123');
  await page.click('#submit');
  await expect(page).toHaveURL(/logged-in-successfully/);
});


/* ==============================
   2️⃣ Invalid Login Test
============================== */
test('Invalid Login Test', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.fill('#username', 'wrong');
  await page.fill('#password', 'wrong');
  await page.click('#submit');
  await expect(page.locator('#error')).toBeVisible();
});


/* ==============================
   3️⃣ Navigation Test
============================== */
test('Navigation Test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});


/* ==============================
   4️⃣ Form Submission Test
============================== */
test('Form Submission Test', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');
  await page.fill('#userName', 'Amitha');
  await page.fill('#userEmail', 'amitha@test.com');
  await page.click('#submit');
  await expect(page.locator('#output')).toBeVisible();
});


/* ==============================
   5️⃣ Page Title Test
============================== */
test('Page Title Test', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});