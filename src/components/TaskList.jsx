import {useEffect,useState} from "react"
import TaskItem from "./TaskItem"

function TaskList(){

 const [tasks,setTasks] = useState([])

 const fetchTasks = async()=>{

  const res = await fetch("http://localhost:3000/api/tasks")
  const data = await res.json()

  setTasks(data)

 }

 useEffect(()=>{
  fetchTasks()
 },[])

 return(

  <div>

   <h2>Mis tareas</h2>

   {tasks.map(task => (

    <TaskItem
     key={task.id}
     task={task}
    />

   ))}

  </div>

 )

}

export default TaskList