import { test, expect } from "@playwright/test";

test.describe("Playwright TodoMVC Test", () => {
  let toDoList;
  let toDoItem;
  let checkbox;

  async function addToDoItems(page, arr) {
    for (const item of arr) {
      await page.locator('input[class="new-todo"]').fill(item.text);
      await page.keyboard.press("Enter");
    }
  }
  test.beforeEach(async ({ page }) => {
    toDoList = [
      { text: "Learn Playwright" },
      { text: "Write API tests" },
      { text: "Review homework" },
    ];

    await page.goto("https://demo.playwright.dev/todomvc/", {
      waitUntil: "domcontentloaded",
    });

    toDoItem = page.getByTestId("todo-item");
    checkbox = toDoItem.getByRole("checkbox");
  });
  //task 1
  test("Task 1. Checking loading TodoMVC", async ({ page }) => {
    await expect(page.locator("h1")).toHaveText("todos");
    await expect(page.getByRole("textbox")).toBeVisible();
    await expect(page.locator(".new-todo")).toHaveAttribute(
      "placeholder",
      "What needs to be done?",
    );
  });
  //task 2
  test("Task 2.Adding multiple tasks", async ({ page }) => {
    await addToDoItems(page, toDoList);
    await expect(toDoItem).toHaveCount(toDoList.length);
    for (let i = 0; i < toDoList.length; i++) {
      await expect(toDoItem.nth(i)).toHaveText(toDoList[i].text);
    }
    await expect(page.getByTestId("todo-count").locator("strong")).toHaveText(
      toDoList.length.toString(),
    );
  });
  //task 3
  test("Task 3. Marking task as completed and filter", async ({ page }) => {
    const completedTasks = [];
    await addToDoItems(page, toDoList);
    completedTasks.push(
      await page.getByTestId("todo-item").nth(0).locator("label").innerText(),
    );
    await checkbox.nth(0).click();
    await expect(toDoItem.nth(0)).toHaveClass(/completed/);
    await page.getByRole("link", { name: "Active" }).click();
    await expect(page.locator(".todo-list")).not.toContainText(
      completedTasks[0].toString(),
    );
    await page.getByRole("link", { name: "Completed" }).click();
    await expect(page.locator(".todo-list")).toContainText(
      completedTasks[0].toString(),
    );
    await page.getByRole("link", { name: "All" }).click();
    await expect(
      page.locator(".todo-list").getByTestId("todo-item"),
    ).toHaveCount(toDoList.length);
  });
  //task 4
  test("Task 4. Editing a task", async ({ page }) => {
    const completedTasks = [];
    const newText = "Updated task name";
    await addToDoItems(page, toDoList);
    await toDoItem.nth(0).dblclick();
    await page.getByLabel("Edit").nth(0).fill(newText);
    //await page.toDoItem.nth(0).getByLabel("Edit").fill(newText);
    await page.keyboard.press("Enter");
    await expect(page.locator(".todo-list")).not.toContainText(
      toDoList[0].text,
    );
    console.log(toDoList[0].toString());
    await expect(page.locator(".todo-list")).toContainText(newText);
  });
  //task 5
  test("Task 5. Deleting a task and clearing completed tasks", async ({
    page,
  }) => {
    const deletedTask = 1;
    await addToDoItems(page, toDoList);
    await toDoItem.nth(deletedTask).click();
    await toDoItem
      .nth(deletedTask)
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(toDoItem).toHaveCount(toDoList.length - 1);
    await checkbox.nth(0).click();
    await page.getByRole("button", { name: "Clear completed" }).click();
    await expect(page.locator(".todo-list")).not.toContainText(
      toDoList[deletedTask].text,
    );
    await expect(
      page.locator(".todo-list").getByTestId("todo-item"),
    ).toHaveCount(toDoList.length - 2);
  });
  //task 6
  test("Task 6. Application state persistence ", async ({ page }) => {
    const persistentTasks = [
      { text: "Persistent task 1" },
      { text: "Persistent task 2" },
    ];
    await addToDoItems(page, persistentTasks);
    await checkbox.nth(0).click();
    await page.context().storageState({ path: "storageState.json" });
    await page.reload();
    await expect(
      page.locator(".todo-list").getByTestId("todo-item"),
    ).toHaveCount(persistentTasks.length);
    await expect(toDoItem.nth(0)).toHaveClass(/completed/);
  });
  //task7
  test("Task 7. Screenshot testing", async ({ page }) => {
    await addToDoItems(page, toDoList);
    await checkbox.nth(0).click();
    await page.getByRole("link", { name: "All" }).click();
    await expect(page.locator(".todo-list")).toHaveScreenshot();
  });
  //Доп задание
  test.describe("Mobile tests", () => {
    test.use({
      viewport: { width: 390, height: 844 },
    });
    test("Task 8. Mobile screenshot testing", async ({ page }) => {
      await addToDoItems(page, toDoList);
      await expect(
        page.locator(".todo-list").getByTestId("todo-item"),
      ).toHaveCount(toDoList.length);
      await expect(page.locator(".todo-list")).toHaveScreenshot();
    });
  });
});
