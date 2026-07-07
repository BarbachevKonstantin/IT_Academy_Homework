const api = require("../clients/apiClient");
const validator = require("jsonschema");
const booksSchema = require("../schemas/booksGet.v1.json");
const { newBook, updateBook } = require("../fixtures/books.fixture");

describe("Get list", () => {
  let response;
  let body;
  beforeAll(async () => {
    response = await api.get("/Books");
    body = await response.data;
  });
  test("[Get] should return 200 with valid URL", async () => {
    expect(await response.status).toEqual(200);
  });

  test("[Get] should check response body is Array", async () => {
    expect(Array.isArray(body)).toEqual(true);
  });

  test("[Get] should check response body is not empty", async () => {
    expect(body.length).toBeGreaterThan(0);
  });

  test("[Get] should check first obj schema match expected JSON schema", async () => {
    const valid = validator.validate(body[0], booksSchema);
    expect(valid.valid).toEqual(true);
  });
});
describe("GET by valid id", () => {
  let response;
  let body;
  beforeAll(async () => {
    response = await api.get("/Books/1");
    body = await response.data;
  });
  test("[Get] by id should return 200 with valid URL", async () => {
    expect(await response.status).toEqual(200);
  });

  test("[Get] by id should include id field", async () => {
    expect(body.id).toBeDefined();
  });
  // параметризированный тест
  test.each([[1], [2], [3]])(
    "[Get] by id=%i should match requested data",
    async (id) => {
      const response = await api.get(`/Books/${id}`);
      expect(response.data.id).toEqual(id);
    },
  );

  test("[Get] by id should check obj schema match expected JSON schema", async () => {
    const valid = validator.validate(body, booksSchema);
    expect(valid.valid).toEqual(true);
  });
});
