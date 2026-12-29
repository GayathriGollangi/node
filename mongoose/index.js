const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  console.log("welcome to Home Page");
  res.send("Home Page");
});

app.listen(8080, (req, res) => {
  console.log("Listening on port 8080");
});
