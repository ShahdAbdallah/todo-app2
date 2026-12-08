import { useState, useEffect } from "react";
import { ShowTitle } from "./components/Title.jsx";
import { TaskInput } from "./components/TaskInput.jsx";
import { Button } from "./components/Button.jsx";
import { ShowTasks } from "./components/ShowTasks.jsx";
import { TaskCounter } from "./components/TaskCounter.jsx";
import { SearchInput } from "./components/SearchInput.jsx";
import { URL, MAX_TASK_LENGTH } from "./constants.js";
function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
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
    const trimmedTask = task.trim();
    if (trimmedTask === "") {
      alert("Please enter a task");
      return;
    }
    if (trimmedTask.length > MAX_TASK_LENGTH) {
      alert(
        `Task name is too long. Please enter a name with no more than ${MAX_TASK_LENGTH} characters.`,
      );
      return;
    }
    updateAndSaveTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        name: trimmedTask,
        completed: false,
      },
    ]);

    setTask("");
  }
  function deleteTask(TaskId) {
    const updateTasks = tasks.filter((task) => task.id !== TaskId);
    updateAndSaveTasks(updateTasks);
  }

  function handleComplete(taskId, checked) {
    const updateTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: checked } : task,
    );

    updateAndSaveTasks(updateTasks);
  }

  function editTask(taskId, newName) {
    const trimmedName = newName.trim();
    if (newName === null) {
      return;
    }
    if (trimmedName === "") {
      alert("Please enter a task");
      return;
    }
    if (trimmedName.length > MAX_TASK_LENGTH) {
      alert(
        `Task name is too long. Please enter a name with no more than ${MAX_TASK_LENGTH} characters.`,
      );
      return;
    }
    const updateTask = tasks.map((task) =>
      task.id === taskId ? { ...task, name: trimmedName } : task,
    );

    updateAndSaveTasks(updateTask);
  }

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <ShowTitle />
      {loading && <p>Loading...</p>}
      <>
        {error && (
          <p style={{ color: "red", fontSize: "20px", fontWeight: "bold" }}>
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <TaskInput task={task} setTask={setTask} />
            <Button onClick={addTask} label="Add" />
            <SearchInput search={search} setSearch={setSearch} />
            <ShowTasks
              tasks={filteredTasks}
              handleComplete={handleComplete}
              deleteTask={deleteTask}
              editTask={editTask}
            />
            <TaskCounter tasks={tasks} />
          </>
        )}
      </>
    </>
  );
}

export default App;
