import { useState, useEffect } from "react";
import { ShowTitle } from "./components/Title.jsx";
import { TaskInput } from "./components/TaskInput.jsx";
import { Button } from "./components/Button.jsx";
import { ShowTasks } from "./components/ShowTasks.jsx";
import { TaskCounter } from "./components/TaskCounter.jsx";
import { SearchInput } from "./components/SearchInput.jsx";
const URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";
function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  function updateAndSaveTasks(newTasks) {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  }
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved !== null) {
      const restored = JSON.parse(saved);
      setTasks(restored);
      return;
    }

    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch(URL);
        if (!response.ok) {
          throw new Error("Request failed");
        }
        const data = await response.json();
        const convertedData = data.map((task) => ({
          id: task.id,
          name: task.title,
          completed: task.completed,
        }));
        updateAndSaveTasks(convertedData);
        console.log(convertedData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }
    updateAndSaveTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        name: task,
        completed: false,
      },
    ]);

    setTask("");
  }
  function DeleteTask(TaskId) {
    const updateTasks = tasks.filter((task) => task.id !== TaskId);
    updateAndSaveTasks(updateTasks);
  }

  function handleComplete(taskId, checked) {
    const updateTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: checked } : task,
    );

    updateAndSaveTasks(updateTasks);
  }

  function EditTask(taskId, newName) {
    if (newName === null) {
      return;
    }
    if (newName.trim() === "") {
      alert("Please enter a task");
      return;
    }
    if (newName.trim().length > 30) {
      alert("Task name is too long");
      return;
    }
    const updateTask = tasks.map((task) =>
      task.id === taskId ? { ...task, name: newName } : task,
    );

    updateAndSaveTasks(updateTask);
  }

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(search.toLowerCase()),
  );

  console.log(tasks);

  return (
    <>
      <ShowTitle />
      {loading && (
        <p style={{ color: "red", fontSize: "20px", fontWeight: "bold" }}>
          Loading...
        </p>
      )}
      <>
        {error && (
          <p style={{ color: "red", fontSize: "20px", fontWeight: "bold" }}>
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <TaskInput task={task} setTask={setTask} />
            <Button Event={addTask} label="Add" />
            <SearchInput search={search} setSearch={setSearch} />
            {/* <p>{task}</p> */}
            <ShowTasks
              tasks={filteredTasks}
              handleComplete={handleComplete}
              DeleteTask={DeleteTask}
              EditTask={EditTask}
            />
            <TaskCounter tasks={tasks} />
          </>
        )}
      </>
    </>
  );
}

export default App;
