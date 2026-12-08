import { Button } from "./Button.jsx";
export const ShowTasks = ({ tasks, handleComplete, deleteTask, editTask }) => {
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>
          {t.name}
          <input
            type="checkbox"
            checked={t.completed}
            onChange={(event) => handleComplete(t.id, event.target.checked)}
          />

          <Button onClick={() => deleteTask(t.id)} label="Delete" />
          <Button
            onClick={() => editTask(t.id, prompt("Enter new task name:"))}
            label="Edit"
          />
        </li>
      ))}
    </ul>
  );
};
