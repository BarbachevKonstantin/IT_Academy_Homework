const api = require("../clients/apiClient");
const validator = require("jsonschema");
const booksSchema = require("../schemas/booksGet.v1.json");
const { newBook, updateBook } = require("../fixtures/books.fixture");

describe("PUT update entity", () => {
  let response;
  let body;
  let idCheck;

  beforeAll(async () => {
    response = await api.put("/Books/1", updateBook);
    body = await response.data;
  });

  test("[PUT] should return 200 with valid URL", async () => {
    expect(await response.status).toEqual(200);
  });
  test("[PUT] should check description is updated ", async () => {
    expect(body.description).toEqual(updateBook.description);
  });
  test("[PUT] should check response id matches URL id", async () => {
    expect(body.id).toEqual(1);
  });
});
