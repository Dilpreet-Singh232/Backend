const express = require('express')
const app = express()

app.use(express.json())

const notes = []
app.post("/submit",(req,res)=>{
      console.log(req.body)
      notes.push(req.body)
      res.send("Form Submitted")
})
app.get("/submit",(req,res)=>{
      res.send(notes)
})
app.listen(3000,()=>{
      console.log("server is running ")
})