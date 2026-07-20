export class TodoList {
  constructor(page) {
    this.page = page;

    this.todoItem = page.getByTestId("todo-item");
    this.todoList = page.locator(".todo-list");
  }

  async completeTodo(text) {
    const todo = this.todoItem.filter({
      hasText: text,
    });
    await todo.getByRole("checkbox").click();
    await this.page.mouse.move(0, 0);
  }

  async editTodo(oldText, newText) {
    const todo = this.todoItem.filter({
      hasText: oldText,
    });
    await todo.dblclick();
    await todo.getByLabel("Edit").fill(newText);
    await this.page.keyboard.press("Enter");
  }

  async deleteTodo(text) {
    const todo = this.todoItem.filter({
      hasText: text,
    });
    await todo.hover(); // ранее использовал click(), только так мог обойти display: none
    await todo.getByRole("button", { name: "Delete" }).click();
  }
}
