const api = require("../clients/apiClient");
const validator = require("jsonschema");
const booksSchema = require("../schemas/booksGet.v1.json");
const { newBook, updateBook } = require("../fixtures/books.fixture");

describe("Delete entity", () => {
  let response;
  let body;

  beforeAll(async () => {
    response = await api.delete("/Books/1");
    body = await response.data;
  });

  test("[Delete] should return 200 with valid URL", async () => {
    expect(await response.status).toEqual(200);
  });
  test("[Delete] shoul check body is empty", async () => {
    expect(body).toEqual("");
  });
});
