import express from "express"
import cors from "cors"

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

let tasks = []

app.get("/api/tasks", (req, res) => {
 res.json(tasks)
})

app.post("/api/tasks", (req, res) => {

 const { title, description } = req.body

 if(!title){
  return res.status(400).json({error:"Title required"})
 }

 const newTask = {
  id: Date.now().toString(),
  title,
  description,
  completed:false
 }

 tasks.push(newTask)

 res.status(201).json(newTask)

})

app.put("/api/tasks/:id", (req,res)=>{

 const {id} = req.params

 const task = tasks.find(t => t.id === id)

 if(!task){
  return res.status(404).json({error:"Task not found"})
 }

 task.completed = req.body.completed ?? task.completed

 res.json(task)

})

app.delete("/api/tasks/:id", (req,res)=>{

 const {id} = req.params

 tasks = tasks.filter(t => t.id !== id)

 res.json({message:"Task deleted"})

})

app.listen(PORT, ()=>{
 console.log("Server running on port", PORT)
})