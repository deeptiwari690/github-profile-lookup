import { test, expect } from "@playwright/test";
import { ERRORS } from "../src/ts/modules/validation";

test("has correct page title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("GitHub Profile Lookup");
});
test("shows profile card on valid username submit", async ({ page }) => {
  await page.goto("/");
  await page.fill("[data-lookup-input]", "torvalds");
  await page.getByRole("button", { name: "Look up" }).click();
  await expect(page.locator("[data-profile-card]")).toBeVisible();
});
test("shows validation error on invalid username submit", async ({ page }) => {
  await page.goto("/");
  await page.fill("[data-lookup-input]", "invalid--user");
  await page.getByRole("button", { name: "look up" }).click();
  await expect(page.locator("[data-username-error]")).toHaveText(ERRORS.invalidFormat);
});
test("updates validation error in real time after invalid submit", async ({ page }) => {
  await page.goto("/");
  await page.fill("[data-lookup-input]", "invalid--user");
  await page.getByRole("button", { name: "look up" }).click();
  await page.fill("[data-lookup-input]", " ");
  await expect(page.locator("[data-username-error]")).toHaveText(ERRORS.blank);
});
test("shows error message when user is not found", async ({ page }) => {
  await page.goto("/");
  await page.fill("[data-lookup-input]", "nonexisting-user-404");
  await page.getByRole("button", { name: "look up" }).click();
  await expect(page.locator("[data-profile-card-error-outer]")).toBeVisible();
});
test("serves cached profile without showing loading state", async ({ page }) => {
  await page.goto("/");
  await page.fill("[data-lookup-input]", "torvalds");
  await page.getByRole("button", { name: "Look up" }).click();
  await expect(page.locator("[data-profile-card-loading]")).toBeVisible();
  await expect(page.locator("[data-profile-card-success]")).toBeVisible();
  await page.fill("[data-lookup-input]", "torvalds");
  await page.getByRole("button", { name: "Look up" }).click();
  await expect(page.locator("[data-profile-card-loading]")).toBeHidden();
  await expect(page.locator("[data-profile-card-success]")).toBeVisible();
});
test("clears profile card when input change", async ({ page }) => {
  await page.goto("/");
  await page.fill("[data-lookup-input]", "torvalds");
  await page.getByRole("button", { name: "Look up" }).click();
  await expect(page.locator("[data-profile-card-success]")).toBeVisible();
  await page.fill("[data-lookup-input]", "torvald");
  await expect(page.locator("[data-profile-card-success]")).toBeHidden();
});
