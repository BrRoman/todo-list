import Task from "./Task.tsx";
import type { TaskType } from "../types.ts";

interface ListType {
  tasks: TaskType[];
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  onToggleCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  scrollToForm: () => void;
}

const List = ({
  tasks,
  setActiveTaskId,
  setDisplayForm,
  onToggleCompleteTask,
  onDeleteTask,
  scrollToForm,
}: ListType) => {
  return (
    <>
      {tasks.map((task: TaskType) => (
        <Task
          key={task.id}
          task={task}
          setActiveTaskId={setActiveTaskId}
          setDisplayForm={setDisplayForm}
          onToggleComplete={onToggleCompleteTask}
          onDelete={onDeleteTask}
          scrollToForm={scrollToForm}
        />
      ))}
    </>
  );
};

export default List;
