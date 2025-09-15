const mongoose = require("mongoose");
const express = require("express");
const app = express();
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://wa1ead:wa1ead@cluster0.friwksd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("db connected");
  });

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const User = mongoose.model("User", UserSchema);

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

app.post("/user/new", async (req, res) => {
  const newUser = {
    ...req.body,
  };

  const user = await User.create(newUser);
  res.send(user);
});

app.put("/user/edit/:id", async (req, res) => {
  const { id } = req.params;

  const userFind = await User.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!userFind) res.send("user not found!");

  res.send(userFind);
});

app.delete("/user/delete/:id", async (req, res) => {
  const { id } = req.params;
  const userDeleted = await User.findByIdAndDelete(id);
  if (!userDeleted) res.send("user not found!");

  res.send(userDeleted);
});
