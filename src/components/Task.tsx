import { type TaskType as TaskBase, PRIORITY_LABELS } from "../types";
import { MdOutlineCheckBox } from "react-icons/md";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { FaTrash } from "react-icons/fa";

interface TaskType {
  task: TaskBase;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const Task = ({ task, onToggleComplete, onDelete }: TaskType) => {
  return (
    <div className="w-100 flex flex-col border border-gray-200 bg-white rounded-xl my-3 p-3">
      <div className="flex flex-col">
        <div className="flex">
          <strong>{task.title}</strong>
          <small className="ms-auto font-bold">
            <span className="me-2">Prioridad:</span>
            {PRIORITY_LABELS[task.priority]}
          </small>
        </div>
        <p>{task.description}</p>
      </div>

      <div className="flex gap-2 justify-center mt-3">
        <button
          className="flex items-center border bg-green-900 text-white px-4 rounded-xl w-32"
          onClick={() => onToggleComplete(task.id)}
        >
          {task.completed ? (
            <MdOutlineCheckBoxOutlineBlank className="text-4xl" />
          ) : (
            <MdOutlineCheckBox className="text-4xl" />
          )}
          <span className="ms-1 text-sm">Terminada</span>
        </button>

        <button
          className="flex items-center border bg-red-800 text-white px-4 rounded-xl w-32"
          onClick={() => onDelete(task.id)}
        >
          <FaTrash />
          <span className="ms-1 text-sm">Eliminar</span>
        </button>
      </div>
    </div>
  );
};

export default Task;
