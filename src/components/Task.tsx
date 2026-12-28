import {
  type TaskType as TaskBase,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
  PRIORITY_COLORS_DARK,
} from "../types";
import { FaPencilAlt } from "react-icons/fa";
import { MdOutlineCheckBox } from "react-icons/md";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { FaCircle } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { startTransition } from "react";

interface TaskType {
  task: TaskBase;
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  scrollToForm: () => void;
}

const Task = ({
  task,
  setActiveTaskId,
  setDisplayForm,
  onToggleComplete,
  onDelete,
  scrollToForm,
}: TaskType) => {
  const handleClickTask = () => {
    startTransition(() => {
      setActiveTaskId(task.id);
      setDisplayForm(true);
      setTimeout(() => {
        scrollToForm();
      }, 100);
    });
  };

  return (
    <div className="mt-3 flex w-full flex-col rounded-xl border border-gray-500 bg-gray-100 p-3 dark:bg-gray-500">
      <div className="flex flex-col">
        <div className="flex items-start">
          <div className="flex w-full max-w-1/2 items-start">
            <FaCircle
              className={`font-4xl me-2 mt-1 ${PRIORITY_COLORS[task.priority]}`}
            />
            <strong className="flex-11">{task.title}</strong>
          </div>

          <div className="ms-auto flex flex-col">
            <small>
              <span className="me-1">Creada el:</span>
              <strong>
                {new Date(task.date).toLocaleDateString("es-ES")}{" "}
              </strong>
              <span className="me-1">a las:</span>
              <strong>{new Date(task.date).toLocaleTimeString("es-ES")}</strong>
            </small>

            <div className="flex items-center justify-end">
              <small
                className={`${PRIORITY_COLORS[task.priority]} dark:${PRIORITY_COLORS_DARK[task.priority]}ms-auto me-2 border-e border-gray-700 pe-2 font-bold dark:border-white`}
              >
                <span className="me-1">Prioridad:</span>
                {PRIORITY_LABELS[task.priority]}
              </small>

              <button
                onClick={() => handleClickTask()}
                className="me-2 cursor-pointer text-amber-600 dark:text-amber-500"
                title="Editar esta tarea"
              >
                <FaPencilAlt />
              </button>

              <button onClick={() => onToggleComplete(task.id)}>
                {task.completed ? (
                  <MdOutlineCheckBox
                    className="text-2xl text-green-900 dark:text-green-500"
                    title="Completada"
                  />
                ) : (
                  <MdOutlineCheckBoxOutlineBlank
                    className="text-2xl"
                    title="Pendiente"
                  />
                )}
              </button>

              <button onClick={() => onDelete(task.id)}>
                <FaTrash
                  className="ms-2 cursor-pointer text-red-800 dark:text-red-500"
                  title="Eliminar esta tarea"
                />
              </button>
            </div>
          </div>
        </div>

        <p className="my-2 border-t border-gray-500">{task.description}</p>
      </div>

      {/* <div className="flex gap-2 justify-center mt-3">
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
      </div> */}
    </div>
  );
};

export default Task;
