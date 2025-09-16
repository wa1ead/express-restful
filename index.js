const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://wa1ead:wa1ead@cluster0.xbmykbq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("connected to mongoDB");
  })
  .catch((err) => {
    console.log("failed to connect to mongoDB", err);
  });

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

const UserSchema = mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  password: String,
});

const User = mongoose.model("User", UserSchema);

app.post("/user/add", (req, res) => {
  const newUser = { ...req.body };
  User.create(newUser);
  res.send(newUser);
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

app.put("/user/update/:id", async (req, res) => {
  const { id } = req.params;
  const updatedUser = { ...req.body };
  const result = await User.findByIdAndUpdate(id, updatedUser);
  res.send(result);
});

app.delete("/user/delete/:id", async (req, res) => {
  const { id } = req.params;
  const result = await User.findByIdAndDelete(id);
  res.send(result);
});
