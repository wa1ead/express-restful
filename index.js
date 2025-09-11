const express = require("express");
const app = express();
app.use(express.json());

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

app.get("/", (req, res) => {
  res.send("data");
});

app.post("/users/new", (req, res) => {
  const { name, hobby } = req.body;
  res.send(`name: ${name}, hobby: ${hobby}`);
});

app.put("/user/:id", (req, res) => {
  const { id } = req.params;
  const { name, hobby } = req.body;
  res.send(`userId: ${id}, name: ${name}, hobby: ${hobby}`);
});

app.delete("/users/delete/:id", (req, res) => {
  const { id } = req.params;
  res.send(`userId: ${id} is deleted`);
});
