const express = require("express");
const { studentRouter } = require("./routers/student.router.js");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to home page");
});

app.use("/students", studentRouter);
app.use((req, res) => {
  console.log("404:", req.method, req.url);
  res.status(404).send("Route not found");
});
app.listen(8080, () => {
  console.log("listening on port 8080");
});
