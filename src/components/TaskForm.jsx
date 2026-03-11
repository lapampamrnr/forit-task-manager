import {useState} from "react"

function TaskForm(){

 const [title,setTitle] = useState("")
 const [description,setDescription] = useState("")

 const handleSubmit = async (e)=>{

  e.preventDefault()

  await fetch("http://localhost:3000/api/tasks",{

   method:"POST",

   headers:{
    "Content-Type":"application/json"
   },

   body: JSON.stringify({
    title,
    description
   })

  })

  setTitle("")
  setDescription("")

  window.location.reload()

 }

 return(

  <form onSubmit={handleSubmit} className="form">

   <input
    placeholder="Título de la tarea"
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
   />

   <input
    placeholder="Descripción"
    value={description}
    onChange={(e)=>setDescription(e.target.value)}
   />

   <button>
    Agregar
   </button>

  </form>

 )

}

export default TaskForm