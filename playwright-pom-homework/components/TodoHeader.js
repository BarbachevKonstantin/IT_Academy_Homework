export class TodoHeader {
  constructor(page) {
    this.page = page;

    this.todoInput = page.getByRole("textbox");
    this.title = page.locator("h1");
  }
  async addSingleTodo(text) {
    await this.todoInput.fill(text);
    await this.page.keyboard.press("Enter");
  }
  async addTodoList(arr) {
    for (const item of arr) {
      await this.addSingleTodo(item.text);
    }
  }
}
