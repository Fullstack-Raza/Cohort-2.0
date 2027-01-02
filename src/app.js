const express = require("express");
const notemodel = require("./models/notes.model");
const app = express();
app.use(express.json());

app.post("/notes", async (req, res) => {
  const { title, msg } = req.body;
  const note = await notemodel.create({
    title,
    msg,
  });
  res.status(201).json({ msg: "created", note });
});

module.exports = app;
