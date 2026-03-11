function TaskItem({ task }) {

 const toggleComplete = async () => {

  await fetch(`http://localhost:3000/api/tasks/${task.id}`, {

   method: "PUT",

   headers: {
    "Content-Type": "application/json"
   },

   body: JSON.stringify({
    completed: !task.completed
   })

  })

  window.location.reload()

 }

 const deleteTask = async () => {

  const confirmDelete = window.confirm("¿Eliminar esta tarea?")

  if(!confirmDelete){
   return
  }

  await fetch(`http://localhost:3000/api/tasks/${task.id}`, {
   method:"DELETE"
  })

  window.location.reload()

 }

 return(

  <div className="task">

   <h3>{task.title}</h3>

   <p>{task.description}</p>

   <p>
    Estado: {task.completed ? "✅ Completada" : "⏳ Pendiente"}
   </p>

   <button onClick={toggleComplete}>
    Cambiar estado
   </button>

   <button className="delete" onClick={deleteTask}>
    Eliminar
   </button>

  </div>

 )

}

export default TaskItem