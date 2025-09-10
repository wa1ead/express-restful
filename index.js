const express = require("express");
const app = express();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/data", (req, res) => {
  res.send("Data received");
});

app.put("/data/:id", (req, res) => {
  res.send(`Data with ID ${req.params.id} updated`);
});

app.delete("/data/:id", (req, res) => {
  res.send(`Data with ID ${req.params.id} deleted`);
});
