const express = require("express");

const app = express();

app.get("/", (req, res) => {
  console.log("get");
  res.send("Welcome to express");
});

app.listen("8080", () => {
  console.log("Listening on port 8080");
});
