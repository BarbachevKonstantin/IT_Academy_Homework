export class TodoFooter {
  constructor(page) {
    this.page = page;

    this.todosCounter = page.getByTestId("todo-count").locator("strong");
    this.filter = page.getByRole("link");
  }

  async selectFilter(name) {
    await this.filter.getByText(name).click();
  }

  /* я заменил 3 разных функции одной selectFilter. 
  Нюанс может быть в том, чтоб корректо искало по иимени кнопки
  async filterByAll() {
  await this.page.getByRole("link", { name: "All" }).click();
}

async filterByActive() {
  await this.page.getByRole("link", { name: "Active" }).click();
}

async filterByCompleted() {
  await this.page.getByRole("link", { name: "Completed" }).click();
}
  */

  async clearCompleted() {
    await this.page.getByRole("button", { name: "Clear completed" }).click();
  }
}
