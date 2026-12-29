const express = require("express");
const { connection } = require("./database");
const { userModel } = require("./user/userSchema");
const app = express();

app.use(express.json());

// GET
app.get("/", (req, res) => {
  console.log("welcome to Home Page");
  res.send("Home Page");
});

// POST
app.post("/createuser", async (req, res) => {
  try {
    const data = req.body;
    //   console.log(data);
    const user = new userModel(req.body);
    await user.save();

    res.send("User Created");
  } catch (error) {
    console.log(error);
  }
});

app.get("/users", async (req, res) => {
  const users = await userModel.find();
  res.send(users);
});

// patch
app.patch("/edituser/:userID", async (req, res) => {
  const userID = req.params.userID;
  const payload = req.body;
  try {
    const query = await userModel.findByIdAndUpdate({ _id: userID }, payload);
    res.send("user updated");
  } catch (error) {
    console.log(error);
  }
});

// Delete
app.delete("/removeuser/:userID", async (req, res) => {
  const userID = req.params.userID;
  try {
    const query = await userModel.findByIdAndDelete({ _id: userID });
    res.send(`user id has ${userID} been deleted`);
  } catch (error) {
    console.log("error", error);
  }
});

// connection
app.listen(8080, async () => {
  try {
    await connection;
    console.log("Connected to db");
  } catch (error) {
    console.log("error: ", error);
  }

  console.log("Listening on port 8080");
});
