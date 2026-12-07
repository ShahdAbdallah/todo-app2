import { Button } from "./Button.jsx";
export const ShowTasks = ({ tasks, handleComplete, DeleteTask, EditTask }) => {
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

          <Button Event={() => DeleteTask(t.id)} label="Delete" />
          <Button
            Event={() => EditTask(t.id, prompt("Enter new task name:"))}
            label="Edit"
          />
        </li>
      ))}
    </ul>
  );
};
