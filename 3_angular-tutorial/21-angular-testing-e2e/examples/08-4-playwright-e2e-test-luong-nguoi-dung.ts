// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login flow', () => {
  test('login thanh cong roi redirect ve dashboard', async ({ page }) => {
    await page.goto('http://localhost:4200/login');

    await page.getByLabel('Email').fill('admin@example.com');
    await page.getByLabel('Mat khau').fill('secret123');
    await page.getByRole('button', { name: 'Dang nhap' }).click();

    // Cho redirect + assert URL
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByText('Chao mung admin')).toBeVisible();
  });
});
test.describe('CRUD users', () => {
  test('them user moi roi xoa', async ({ page }) => {
    await page.goto('http://localhost:4200/users');

    // Them user
    await page.getByPlaceholder('Ten').fill('Test User');
    await page.getByPlaceholder('Email').fill('test@example.com');
    await page.getByRole('button', { name: 'Them' }).click();
    await expect(page.getByText('Test User')).toBeVisible();

    // Xoa user
    const row = page.locator('tr', { hasText: 'Test User' });
    await row.getByRole('button', { name: 'Xoa' }).click();
    await expect(row).not.toBeVisible();
  });
});
