const express = require("express")
const app = express()
app.get("/",(req,res)=>{
    res.send("Hello")
})

app.get("/a",(req,res)=>{
    res.send("aaa")
})
app.listen(8080)
