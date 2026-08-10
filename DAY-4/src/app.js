const express = require("express"
)

const app = express()

app.use(express.json())

const notes =[]
app.post("/submit",(req,res)=>{
      notes.push(req.body)
      res.send("form submitted ")
})

app.get("/submit",(req,res)=>{
      res.send(notes)
})

app.delete("/submit/:index",(req,res)=>{
     delete notes[req.params.index]
     res.send("notes deleted")
})

app.patch("/submit/:index",(req,res)=>{
      
      notes[req.params.index].description = req.body.description
      res.send("Note updated ")
})
module.exports = app