export const TaskInput = ({task, setTask}) => {

    return (    
                <input placeholder= "Enter a Task " maxLength={30}
                value={task}    
                onChange={(event) => setTask(event.target.value)}
              />
    )

    




}