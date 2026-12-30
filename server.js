const express = require("express");
const app = express();
app.use(express.json());
const notes = [];
app.post("/", (req, res) => {
  notes.push(req.body);
  res.send("create ho gia");
});
app.get("/", (req, res) => {
  res.send(notes);
});
app.listen(8080, () => {
  console.log("8080");
});
