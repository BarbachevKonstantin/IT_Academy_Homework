const axios = require("axios");
const validator = require("jsonschema");
const booksSchema = require("./schemas/booksGet.v1.json");

const api = axios.create({
  baseURL: "https://fakerestapi.azurewebsites.net/api/v1",
});

describe("Books API tests", () => {
  describe("Positive cases", () => {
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
    describe("POST create entity", () => {
      let response;
      let body;
      const newBook = {
        title: "API testing book",
        description: "learning API testing",
        pageCount: 123,
        excerpt: "test",
        publishDate: "2026-01-01T00:00:00Z",
      };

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
    describe("PUT update entity", () => {
      let response;
      let body;
      let idCheck;
      const updateBook = {
        id: 1,
        title: "string",
        description: "string",
        pageCount: 0,
        excerpt: "string",
        publishDate: "2026-06-26T12:13:19.883Z",
      };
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
  });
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
});
