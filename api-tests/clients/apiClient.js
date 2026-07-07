const axios = require("axios");
const api = axios.create({
  baseURL: "https://fakerestapi.azurewebsites.net/api/v1",
});
module.exports = api;
