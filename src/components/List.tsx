import Task from "./Task.tsx";
import type { TaskType } from "../types.ts";

interface ListType {
  tasks: TaskType[];
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const List = ({ tasks, onCompleteTask, onDeleteTask }: ListType) => {
  return (
    <>
      {tasks.map((task: TaskType) => (
        <Task task={task} onComplete={onCompleteTask} onDelete={onDeleteTask} />
      ))}
    </>
  );
};

export default List;
