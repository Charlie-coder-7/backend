/*
this file has two tasks first create the server
                        second config the server

*/

const express = require("express")

const app = express()

app.use(express.json()); 


const notes = [


]

app.post("/notes",(req,res)=>{
    console.log(req.body);
    
   notes.push(req.body)
  
   res.send("notes created")
   console.log(notes);
   
   
})
app.get("/notes",(req,res)=>{
    res.send(notes)
    
})
app.delete("/notes/:index",(req,res)=>{
    // console.log(req.params.index);
    delete notes [req.params.index]

    res.send("notes deleted")
})
app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].description = req.body.description

    res.send("notes updated")
})
module.exports=app