const express = require("express");
const app = express();
app.use(express.json());

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

const users = [
  {
    id: 0,
    name: "abmoula",
    herfa: "nejjar",
  },
  {
    id: 1,
    name: "tarik",
    herfa: "halla9",
  },
  {
    id: 2,
    name: "khalid",
    herfa: "m9addem",
  },
];

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/user/new", (req, res) => {
  const { name, herfa } = req.body;
  const newUser = {
    id: users.length,
    name: name,
    herfa: herfa,
  };

  users.push(newUser);
  res.send("new user added");
});

app.put("/user/edit/:id", (req, res) => {
  const { id } = req.params;
  const { name, herfa } = req.body;
  const userFind = users.find((u) => u.id === parseInt(id));
  if (!userFind) res.send("user not found!");

  userFind.name = name;
  userFind.herfa = herfa;
  res.send(userFind);
});

app.delete("/user/delete/:id", (req, res) => {
  const { id } = req.params;
  const userDeleted = users.filter((u) => u.id !== parseInt(id));
  if (!userDeleted) res.send("user not found!");

  res.send(userDeleted);
});
