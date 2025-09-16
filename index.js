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

let users = [
  { id: 1, name: "Alice", hobby: "Reading" },
  { id: 2, name: "Bob", hobby: "Cycling" },
  { id: 3, name: "Charlie", hobby: "Hiking" },
];

app.post("/users/add", (req, res) => {
  const { name, hobby } = req.body;
  const newUser = { id: users.length + 1, name: name, hobby: hobby };
  users.push(newUser);
  res.send(newUser);
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.put("/users/update/:id", (req, res) => {
  const { id } = req.params;
  const { name, hobby } = req.body;
  const user = users.find((u) => u.id === parseInt(id));
  !user ? res.send("user not found") : (user.name = name), (user.hobby = hobby);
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
  users = users.filter((u) => u.id !== parseInt(id));
  res.send(`userId: ${id} is deleted`);
});
