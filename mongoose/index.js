const express = require("express");
const { connection } = require("./database");
const app = express();

app.use(express.json());

// GET
app.get("/", (req, res) => {
  console.log("welcome to Home Page");
  res.send("Home Page");
});

// POST
app.post("/createuser", (req, res) => {
  console.log(req.body);
  res.send("User Created");
});
app.listen(8080, async () => {
  try {
    await connection;
    console.log("Connected to db");
  } catch (error) {
    console.log("error: ", error);
  }

  console.log("Listening on port 8080");
});
