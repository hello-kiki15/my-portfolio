
import { test, expect } from '@playwright/test';

test('Portfolio homepage loads successfully', async ({ page }) => {
  await page.goto('https://krishamaharjan.vercel.app/');

  await expect(page).toHaveTitle(/Portfolio/i);

  await expect(
    page.getByRole('heading', { name: 'Krisha Maharjan' })
  ).toBeVisible();
});

test('Email contact link has the correct email address', async ({ page }) => {
  await page.goto('https://krishamaharjan.vercel.app/');

  const emailLink = page.getByRole('link', {
    name: 'maharjankresa@gmail.com',
  });

  await expect(emailLink).toBeVisible();
  await expect(emailLink).toHaveAttribute(
    'href',
    'mailto:maharjankresa@gmail.com'
  );
});

test('Phone contact link has the correct number', async ({ page }) => {
  await page.goto('https://krishamaharjan.vercel.app/');

  const phoneLink = page.getByRole('link', {
    name: '+977 9869489860',
  });

  await expect(phoneLink).toBeVisible();
  await expect(phoneLink).toHaveAttribute(
    'href',
    'tel:+9779869489860'
  );
});

test('Resume download link is configured correctly', async ({ page }) => {
  await page.goto('https://krishamaharjan.vercel.app/');

  const resumeLink = page.getByRole('link', {
    name: /download my resume/i,
  });

  await expect(resumeLink).toBeVisible();
  await expect(resumeLink).toHaveAttribute(
    'href',
    '/KrishaMaharjan.pdf'
  );
  await expect(resumeLink).toHaveAttribute('download', '');
});
