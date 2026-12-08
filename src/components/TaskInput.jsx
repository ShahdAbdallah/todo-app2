import { MAX_TASK_LENGTH } from "../constants";
export const TaskInput = ({ task, setTask }) => {
  return (
    <input
      placeholder="Enter a Task "
      maxLength={MAX_TASK_LENGTH}
      value={task}
      onChange={(event) => setTask(event.target.value)}
    />
  );
};
