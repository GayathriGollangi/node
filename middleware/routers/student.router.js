const express = require("express");
const app = express();

const studentRouter = express.Router();

//get route
studentRouter.get("/", (req, res) => {
  console.log("student routes");
  res.send("Welcome to students router");
});

//post route
studentRouter.post("/addstudent", (req, res) => {
  console.log(req.body);
  res.send("student details added");
});
module.exports = {
  studentRouter,
};
