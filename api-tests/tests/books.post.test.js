const api = require("../clients/apiClient");
const validator = require("jsonschema");
const booksSchema = require("../schemas/booksGet.v1.json");
const { newBook, updateBook } = require("../fixtures/books.fixture");

describe("POST create entity", () => {
  let response;
  let body;

  beforeAll(async () => {
    response = await api.post("/Books", newBook);
    body = await response.data;
  });

  test("[POST] should return 200 with valid URL", async () => {
    expect(await response.status).toEqual(200);
  });

  test("[POST] return created object ", async () => {
    expect(body.title).toEqual(newBook.title);
    expect(body.id).toBeDefined();
  });

  test("[POST] should check obj schema match expected JSON schema", async () => {
    const valid = validator.validate(body, booksSchema);
    expect(valid.valid).toEqual(true);
  });
});
