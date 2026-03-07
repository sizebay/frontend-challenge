import { test, expect, type Locator } from "@playwright/test";

/**
 * E2E Tests - Real browser testing with Playwright
 * Focus on user behavior, not implementation details
 */

/**
 * Helper to type text into an input - simulates real user typing
 * Playwright's fill() doesn't trigger React onChange correctly
 */
async function typeIntoInput(locator: Locator, text: string) {
  await locator.click();
  await locator.pressSequentially(text, { delay: 30 });
}

test.describe("Todo App - User Flows", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("adds task and completes it", async ({ page }) => {
    await page.goto("/");

    // Add task
    await typeIntoInput(page.getByPlaceholder("Add new item…"), "Buy bread");
    await page.getByLabel("Add task").click();

    // Task appears
    await expect(page.getByText("Buy bread")).toBeVisible();

    // Progress shows 0%
    const progressBar = page.getByRole("progressbar");
    await expect(progressBar).toHaveAttribute("aria-valuenow", "0");

    // Complete task
    await page.getByText("Buy bread").click();
    await page.getByLabel("Mark task as complete: Buy bread").click();

    // Progress shows 100%
    await expect(progressBar).toHaveAttribute("aria-valuenow", "100");
  });

  test("filters tasks by status", async ({ page }) => {
    await page.goto("/");

    // Add 2 tasks
    const input = page.getByPlaceholder("Add new item…");
    const addButton = page.getByLabel("Add task");

    await typeIntoInput(input, "Active task");
    await addButton.click();

    await typeIntoInput(input, "Task to complete");
    await addButton.click();

    // Complete one
    await page.getByText("Task to complete").click();
    await page.getByLabel("Mark task as complete: Task to complete").click();

    // Filter by completed
    await page
      .getByRole("button", { name: "Show completed tasks only" })
      .click();

    // Only completed visible
    await expect(page.getByText("Task to complete")).toBeVisible();
    await expect(page.getByText("Active task")).not.toBeVisible();

    // Filter by active
    await page.getByRole("button", { name: "Show pending tasks only" }).click();

    // Only active visible
    await expect(page.getByText("Active task")).toBeVisible();
    await expect(page.getByText("Task to complete")).not.toBeVisible();
  });

  test("searches tasks", async ({ page }) => {
    await page.goto("/");

    // Add tasks
    const input = page.getByPlaceholder("Add new item…");
    const addButton = page.getByLabel("Add task");

    await typeIntoInput(input, "Buy groceries");
    await addButton.click();

    await typeIntoInput(input, "Clean house");
    await addButton.click();

    // Search
    await typeIntoInput(page.getByPlaceholder("search items"), "buy");

    // Only matching visible
    await expect(page.getByText("Buy groceries")).toBeVisible();
    await expect(page.getByText("Clean house")).not.toBeVisible();
  });

  test("edits task title", async ({ page }) => {
    await page.goto("/");

    // Add task
    await typeIntoInput(page.getByPlaceholder("Add new item…"), "Original");
    await page.getByLabel("Add task").click();

    // Double-click to edit
    await page.getByText("Original").dblclick();

    // Edit
    const editInput = page.getByLabel("Edit task title");
    await editInput.clear();
    await typeIntoInput(editInput, "Updated");
    await editInput.press("Enter");

    // New title visible
    await expect(page.getByText("Updated")).toBeVisible();
    await expect(page.getByText("Original")).not.toBeVisible();
  });

  test("deletes task", async ({ page }) => {
    await page.goto("/");

    // Add task
    await typeIntoInput(page.getByPlaceholder("Add new item…"), "To delete");
    await page.getByLabel("Add task").click();

    // Delete
    await page.getByText("To delete").click();
    await page.getByLabel("Delete task: To delete").click();

    // Task gone
    await expect(page.getByText("To delete")).not.toBeVisible();
  });

  test("validates empty input", async ({ page }) => {
    await page.goto("/");

    const addButton = page.getByLabel("Add task");

    // Button disabled when empty
    await expect(addButton).toBeDisabled();

    // Still disabled with whitespace
    await typeIntoInput(page.getByPlaceholder("Add new item…"), "   ");
    await expect(addButton).toBeDisabled();

    // Enabled with text
    await page.getByPlaceholder("Add new item…").clear();
    await typeIntoInput(page.getByPlaceholder("Add new item…"), "Valid");
    await expect(addButton).toBeEnabled();
  });

  test("persists tasks after reload", async ({ page }) => {
    await page.goto("/");

    // Add task
    await typeIntoInput(page.getByPlaceholder("Add new item…"), "Persistent");
    await page.getByLabel("Add task").click();

    await expect(page.getByText("Persistent")).toBeVisible();

    // Reload
    await page.reload();

    // Still there
    await expect(page.getByText("Persistent")).toBeVisible();
  });
});
