const api = require("../clients/apiClient");
const validator = require("jsonschema");
const booksSchema = require("../schemas/booksGet.v1.json");
const { newBook, updateBook } = require("../fixtures/books.fixture");

describe("Negative cases", () => {
  describe("Get", () => {
    test("[Get] should return expected error status code (try/catch)", async () => {
      try {
        await api.get("/wrongURL");
      } catch (error) {
        expect(error.response.status).toEqual(404);
      }
    });
    test("[Get] should not return a successful 2xx status code (try/catch)", async () => {
      try {
        await api.get("/Books/9999999");
      } catch (error) {
        expect(error.response.status).toBeGreaterThanOrEqual(300); //проверка такая, как по заданию. По факту мы получаем 404 ошибку, но должны проверить только то, что это не 200-ые ошибки
      }
    });
    test("[PUT] should return expected error with invalid body", async () => {
      const updateNegativeBook = {};
      try {
        await api.put("/Books/abc", updateNegativeBook);
        fail("Request should have failed");
      } catch (error) {
        expect(error.response.status).toEqual(400);
      }
    });
  });
});
