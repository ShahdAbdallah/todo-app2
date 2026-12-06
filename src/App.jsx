
import { useState } from "react"
import { ShowTitle } from "./components/Title.jsx"
import { TaskInput } from "./components/TaskInput.jsx"
import { Button } from "./components/Button.jsx"
import { ShowTasks } from "./components/ShowTasks.jsx"
import {TaskCounter} from "./components/TaskCounter.jsx"

function App() {
    // const [task,setTask]=useState("")
    const [task,setTask]=useState("")

    const [tasks,setTasks]=useState([])
    const [id, setId] = useState(1)


    function addTask(){

    if(task.trim()===""){
      alert("Please enter a task")
      return
    }
    setTasks( [...tasks,{
    id: id,
    name: task,
    completed: false
    }]);

    setId(id + 1)
    setTask("")
    }
        function DeleteTask(TaskId){
          const updateTasks=tasks.filter((task)=> task.id !== TaskId)
          setTasks(updateTasks)


        }

    function handleComplete(taskId, checked) {

     const updateTasks= tasks.map((task)=> task.id === taskId ?
   {...task, completed: checked} : task)


   setTasks(updateTasks);
   
  }
  
  function EditTask(taskId, newName) {
    if(newName === null) {
      return; // User canceled the prompt
    }
    if(newName.trim()===""){
      alert("Please enter a task")
      return
    }
    if(newName.trim().length > 30) {
      alert("Task name is too long")
      return
    }
    const updateTask= tasks.map((task)=> task.id === taskId ?
    {...task, name: newName} : task)
    
    setTasks(updateTask);
    
  }
  
  console.log(tasks)
  
  return (
    
    <>
    <ShowTitle />
    <TaskInput task={task} setTask={setTask} />
    <Button Event={addTask} label="Add" />
    {/* <p>{task}</p> */}
   <ShowTasks tasks={tasks} handleComplete={handleComplete} DeleteTask={DeleteTask} EditTask={EditTask} />
    <TaskCounter tasks={tasks} />

    </>
  )
}

export default App
