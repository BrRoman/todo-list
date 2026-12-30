import { test, expect } from "@playwright/test";

test("should load the homepage and display the correct content", async ({
  page,
}) => {
  await page.goto("/");

  // Check if the page title is correct
  await expect(page).toHaveTitle(/Todo List/);

  // Check if a specific element is visible
  const header = page.getByRole("heading", { level: 1, name: "Todo List" });
  await expect(header).toBeVisible();

  // Simulate a user interaction
  const btnAbout = page.getByRole("button", { name: "Acerca de Todo List" });
  await btnAbout.click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Acerca de Todo List" }),
  ).toBeVisible();
});
