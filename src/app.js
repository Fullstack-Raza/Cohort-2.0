const express = require("express");
const app = express();
app.use(express.json())
const notes = [
  { title: "Raza", msg: "2027" },
  { title: "Raza", msg: "2027" },
];
app.get("/notes", (req, res) => {
  res.send(notes);
});

app.post("/notes",(req,res)=>{
  notes.push(req.body)
  res.send("note created")
})
app.delete("/notes/:index",(req,res)=>{
  delete notes[req.params.index]
res.send("deleted")
})
app.patch("/notes/:index",(req,res)=>{
   notes[req.params.index].msg = req.body.msg
   res.send(notes)
})
module.exports = app;
