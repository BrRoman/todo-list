import { type TaskType as TaskBase, PRIORITY_LABELS } from "../types";
import { FaPencilAlt } from "react-icons/fa";
import { MdOutlineCheckBox } from "react-icons/md";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { FaTrash } from "react-icons/fa";

interface TaskType {
  task: TaskBase;
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const Task = ({
  task,
  setActiveTaskId,
  setDisplayForm,
  onToggleComplete,
  onDelete,
}: TaskType) => {
  const handleClickTask = () => {
    setActiveTaskId(task.id);
    setDisplayForm(true);
  };

  return (
    <div className="w-full flex flex-col border border-gray-200 bg-white rounded-xl mt-3 p-3">
      <div className="flex flex-col">
        <div className="flex items-start">
          <strong className="max-w-1/2">{task.title}</strong>

          <div className="flex flex-col ms-auto">
            <small>
              <span className="me-1">Creada el:</span>
              <strong>
                {new Date(task.date).toLocaleDateString("es-ES")}{" "}
              </strong>
              <span className="me-1">a las:</span>
              <strong>{new Date(task.date).toLocaleTimeString("es-ES")}</strong>
            </small>

            <div className="flex items-center">
              <small className="ms-auto font-bold">
                <span className="me-1">Prioridad:</span>
                {PRIORITY_LABELS[task.priority]}
              </small>

              <FaPencilAlt
                className="cursor-pointer text-amber-600 ms-2"
                title="Editar esta tarea"
                onClick={() => handleClickTask()}
              />
            </div>
          </div>
        </div>

        <p>{task.description}</p>
      </div>

      <div className="flex gap-2 justify-center mt-3">
        <button
          className="flex items-center bg-green-900 text-white px-4 rounded-xl w-32 h-8"
          onClick={() => onToggleComplete(task.id)}
        >
          {task.completed ? (
            <MdOutlineCheckBox className="text-4xl" />
          ) : (
            <MdOutlineCheckBoxOutlineBlank className="text-4xl" />
          )}
          <span className="ms-1 text-sm">Terminada</span>
        </button>

        <button
          className="flex items-center bg-red-800 text-white px-4 rounded-xl w-32 h-8"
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
