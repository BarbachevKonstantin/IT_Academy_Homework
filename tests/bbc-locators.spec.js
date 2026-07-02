import { test, expect } from "@playwright/test";

test("Should display main BBC page elements", async ({ page }) => {
  const openMenuButton = await page.getByRole("button", { name: "Open menu" });

  await page.goto("https://bbc.com/", { waitUntil: "domcontentloaded" });
  await expect(page.locator('svg[icon="bbc"]').first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Register" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign In" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Register" })).toContainText(
    "Register",
  );
  await expect(page.getByRole("button", { name: "Sign in" })).toContainText(
    "Sign In",
  );
  await expect(
    page.getByTestId("westminster-card").locator("img"),
  ).toBeVisible();
  await expect(page.getByTestId("westminster-card").locator("img")).toHaveCount(
    1,
  );
  await expect(
    page.getByTestId("westminster-card").getByTestId("card-headline"),
  ).toBeVisible();
  await expect(openMenuButton).toBeVisible();
  await openMenuButton.click();
  await expect(page.getByTestId("level0NavButton-/news")).toBeVisible();
  await expect(page.getByTestId("search-input-field")).toBeVisible();
  await expect(page.getByRole("button", { name: "Search" })).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(
    page.locator('//h2[@data-testid="virginia-title"]'),
  ).toBeVisible();
});
