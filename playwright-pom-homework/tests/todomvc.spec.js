import { test, expect } from "../fixtures/todo.fixture.js";

import {
  todosArray,
  completedTasks,
  oldTask,
  updatedTask,
  persistentTasks,
} from "../test-data/todos.js";

test.describe("TodoMVC tests with POM", () => {
  //task 1
  test("Task 1. Checking loading TodoMVC", async ({ todoPage }) => {
    await expect(todoPage.header.title).toHaveText("todos");
    await expect(todoPage.header.todoInput).toBeVisible();
    await expect(todoPage.header.todoInput).toHaveAttribute(
      "placeholder",
      "What needs to be done?",
    );
  });
  //task 2
  test("Task 2.Adding multiple tasks", async ({ todoPage }) => {
    await todoPage.header.addTodoList(todosArray);
    await expect(todoPage.list.todoItem).toHaveCount(todosArray.length);
    for (let i = 0; i < todosArray.length; i++) {
      await expect(todoPage.list.todoItem.nth(i)).toHaveText(
        todosArray[i].text,
      );
    }
    await expect(todoPage.footer.todosCounter).toHaveText(
      todosArray.length.toString(),
    );
  });
  //task 3
  test("Task 3. Marking task as completed and filter", async ({ todoPage }) => {
    await todoPage.header.addTodoList(todosArray);
    await todoPage.list.completeTodo(todosArray[0].text);
    await todoPage.footer.selectFilter("Active");
    await expect(todoPage.list.todoList).not.toContainText(todosArray[0].text);
    await todoPage.footer.selectFilter("Completed");
    await expect(todoPage.list.todoList).toContainText(todosArray[0].text);
    await todoPage.footer.selectFilter("All");
    await expect(todoPage.list.todoItem).toHaveCount(todosArray.length);
  });
  //task 4
  test("Task 4. Editing a task", async ({ todoPage }) => {
    await todoPage.header.addSingleTodo(oldTask);
    await todoPage.list.editTodo(oldTask, updatedTask);
    await expect(todoPage.list.todoList).not.toContainText(oldTask);
    await expect(todoPage.list.todoList).toContainText(updatedTask);
  });
  //task 5
  test("Task 5. Deleting a task and clearing completed tasks", async ({
    todoPage,
  }) => {
    await todoPage.header.addTodoList(todosArray);
    await todoPage.list.deleteTodo(todosArray[0].text);
    await expect(todoPage.list.todoItem).toHaveCount(todosArray.length - 1);
    await todoPage.list.completeTodo(todosArray[1].text);
    await todoPage.footer.clearCompleted();
    await expect(todoPage.list.todoItem).not.toContainText(todosArray[1].text);
    await expect(todoPage.list.todoItem).toHaveCount(todosArray.length - 2);
  });
  //task 6
  test("Task 6. Application state persistence ", async ({ todoPage }) => {
    await todoPage.header.addTodoList(persistentTasks);
    await todoPage.list.completeTodo(persistentTasks[0].text);
    await todoPage.page.context().storageState({ path: "storageState.json" });
    await todoPage.page.reload();
    await expect(todoPage.list.todoItem).toHaveCount(persistentTasks.length);
    await expect(todoPage.list.todoItem.nth(0)).toHaveClass(/completed/);
  });

  //task7
  test("Task 7. Screenshot testing", async ({ todoPage }) => {
    await todoPage.header.addTodoList(todosArray);
    await todoPage.list.completeTodo(todosArray[0].text);
    await expect(todoPage.list.todoList).toHaveScreenshot();
  });
  //Доп задание
  test.describe("Mobile tests", () => {
    test.use({
      viewport: { width: 390, height: 844 },
    });
    test("Task 8. Mobile screenshot testing", async ({ todoPage }) => {
      await todoPage.header.addTodoList(todosArray);
      await expect(todoPage.footer.todosCounter).toHaveText(
        todosArray.length.toString(),
      );
      await expect(todoPage.list.todoList).toHaveScreenshot();
    });
  });
});
