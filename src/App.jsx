
import { useState } from "react"
function App() {
    const [task,setTask]=useState("")
    const [tasks,setTasks]=useState([])


    function addTask(){

      setTasks( [...tasks,task]);
      setTask("")

    }
  return (

    <>
    <h1>My Todo List</h1>
    <input placeholder= "Enter a Task " value={task} onChange={(event) => setTask(event.target.value)}/>
    <p>{task}</p>
    <button onClick={addTask} >Add </button>
    <ul>
    {tasks.map((t)=><li>{t}</li>)}
    </ul>
    </>
  )
}

export default App
