import Task from "./Task.tsx";
import type { TaskType } from "../types.ts";
import type React from "react";
import { ViewTransition } from "react";

interface ListType {
  tasks: TaskType[];
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  onToggleCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  scrollToForm: () => void;
}

/** Este componente contiene la lista de las tareas.
/* Recibe las tareas como un arreglo, hace un map() sobre este arreglo,
/* y devuelve un arreglo de componentes Task. */
const List = ({
  tasks,
  setActiveTaskId,
  setDisplayForm,
  onToggleCompleteTask,
  onDeleteTask,
  scrollToForm,
}: ListType) => {
  return (
    <div className="flex w-full flex-col">
      {tasks.map((task: TaskType) => (
        <ViewTransition key={task.id}>
          <Task
            task={task}
            setActiveTaskId={setActiveTaskId}
            setDisplayForm={setDisplayForm}
            onToggleComplete={onToggleCompleteTask}
            onDelete={onDeleteTask}
            scrollToForm={scrollToForm}
          />
        </ViewTransition>
      ))}
    </div>
  );
};

export default List;
