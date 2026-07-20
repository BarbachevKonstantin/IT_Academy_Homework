import { expect } from "@playwright/test";
import { TodoHeader } from "../components/TodoHeader.js";
import { TodoList } from "../components/TodoList.js";
import { TodoFooter } from "../components/TodoFooter.js";

export class TodoPage {
  constructor(page) {
    this.page = page;

    this.header = new TodoHeader(page);
    this.list = new TodoList(page);
    this.footer = new TodoFooter(page);
  }

  async open() {
    await this.page.goto("./");
  }
}
