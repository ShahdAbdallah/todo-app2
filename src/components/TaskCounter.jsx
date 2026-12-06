export const TaskCounter = ({ tasks }) => {

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const uncompletedTasks = totalTasks - completedTasks;

    return (
        <p>
            Total tasks: {totalTasks} | Completed tasks: {completedTasks} | Uncompleted tasks: {uncompletedTasks}
        </p>
    );

}