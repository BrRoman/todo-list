import Task from "./Task.tsx";
import type { TaskType } from "../types.ts";

interface ListType {
  tasks: TaskType[];
  onToggleCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const List = ({ tasks, onToggleCompleteTask, onDeleteTask }: ListType) => {
  return (
    <>
      {tasks.map((task: TaskType) => (
        <Task
          key={task.id}
          task={task}
          onToggleComplete={onToggleCompleteTask}
          onDelete={onDeleteTask}
        />
      ))}
    </>
  );
};

export default List;
