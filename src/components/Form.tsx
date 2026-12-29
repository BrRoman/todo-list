import { useState, type Ref, startTransition } from "react";
import { v4 as uuidv4 } from "uuid";
import styled from "styled-components";
import { GoTriangleUp } from "react-icons/go";

import type { TaskType } from "../types";

interface FormType {
  key: string;
  inputRef: Ref<HTMLInputElement>;
  displayForm: boolean;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  tasks: TaskType[];
  setTasks: (tasks: TaskType[]) => void;
  activeTask: TaskType | null;
  setActiveTask: React.Dispatch<React.SetStateAction<string>>;
  error: string;
  setError: (error: string) => void;
}

// Estilizamos los componentes que aparecen varias veces en el Form:
const StyledInput = styled.input<{ $error?: string }>`
  border-color: ${(props) => props.$error && "#ff2b2b"};
`;

const StyledLabel = styled.label`
  margin-bottom: 5px;
  font-weight: bold;
`;

const Form = ({
  inputRef,
  displayForm,
  setDisplayForm,
  tasks,
  setTasks,
  activeTask,
  setActiveTask,
  error,
  setError,
}: FormType) => {
  // Estado para gestionar el añadir/modificar tareas:
  const [newTask, setNewTask] = useState<TaskType>(
    activeTask
      ? {
          /** Si hay una tarea activa, significa que el usuario ha hecho un click sobre una en la lista.
           * Rellenamos el Form con los datos de esta tarea: */
          id: activeTask.id,
          title: activeTask.title,
          description: activeTask.description,
          priority: activeTask.priority,
          completed: activeTask.completed,
          date: activeTask.date,
        }
      : {
          /** Si no hay tarea activa, es una nueva tarea.
           * Ponemos los valores por defecto:
           */
          id: "",
          title: "",
          description: "",
          priority: 3,
          completed: false,
          date: new Date(),
        },
  );

  // Manejar el cambio del input, es decir
  // modificar newTask según los nuevos contenidos de los campos:
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  // Manejar la creación de una nueva tarea:
  const addTask = (newTask: TaskType) => {
    // Generar un id único:
    const newId = uuidv4();
    // Añadir la nueva tarea, es decir
    // desestructurar los datos de "tasks" y de la "newTask" en un solo array:
    setTasks([...tasks, { ...newTask, id: newId }]);
  };

  // Manejar la actualización de una tarea existente:
  const updateTask = (newTask: TaskType) => {
    // Recorrimos todas las tareas. Al encontrar la tarea identificado por su ID, la modificamos:
    const newTasks = tasks.map((task: TaskType) =>
      task.id === newTask.id ? newTask : task,
    );
    // Y reemplazamos tasks por newTasks:
    setTasks(newTasks);
    // Finalmente reinitializamos la variable de estado activeTask:
    setActiveTask("");
  };

  // Manejar el añadir/modificar una nueva tarea:
  const handleSubmit = () => {
    // Verificar que los datos de la tarea no estén vacios:
    if (!newTask.title.trim()) {
      startTransition(() => {
        setError("Falta el título de la tarea.");
      });
      return;
    }

    if (activeTask) {
      updateTask(newTask);
    } else {
      addTask(newTask);
    }

    // Limpiar el estado:
    setNewTask({
      id: "",
      title: "",
      description: "",
      priority: 1,
      completed: false,
      date: new Date(),
    });

    // Cerrar form:
    startTransition(() => {
      setDisplayForm(false);
    });
  };

  return (
    <div className="flex w-full flex-col items-center rounded-md border border-gray-700 bg-gray-100 dark:border-gray-300 dark:bg-gray-700">
      {displayForm && (
        <button
          onClick={() =>
            // Abrimos el Form con una transition para una mejor experiencia de usuario:
            startTransition(() => {
              setDisplayForm((prev) => !prev);
            })
          }
          className="flex w-full justify-center rounded-t-md bg-gray-300 dark:bg-gray-600"
        >
          <GoTriangleUp />
        </button>
      )}

      <div className="flex w-full flex-col items-center px-4">
        <div className="my-4 flex w-full flex-col">
          <StyledLabel htmlFor="input-title">Título:</StyledLabel>
          <StyledInput
            ref={inputRef}
            data-testid="input-title"
            id="input-title"
            type="text"
            name="title"
            value={newTask.title}
            onChange={handleChange}
            onClick={() =>
              startTransition(() => {
                setError("");
              })
            }
            placeholder="Título de la tarea"
            $error={error}
          />
        </div>

        <div className="mt-4 mb-2 flex w-full flex-col">
          <StyledLabel htmlFor="input-description">Descripción:</StyledLabel>
          <textarea
            data-testid="input-description"
            id="input-description"
            rows={4}
            name="description"
            value={newTask.description}
            onChange={handleChange}
            placeholder="Descripción de la tarea"
          />
        </div>

        <div className="mt-4 mb-2 flex w-full flex-col">
          <StyledLabel htmlFor="priority">Prioridad:</StyledLabel>
          <select
            data-testid="select-priority"
            id="priority"
            name="priority"
            value={newTask.priority}
            onChange={handleChange}
          >
            <option value="1">Baja</option>
            <option value="2">Media</option>
            <option value="3">Alta</option>
          </select>
        </div>

        <button
          className="my-4 w-1/2 cursor-pointer rounded-md bg-blue-500 p-2 text-white md:w-1/3"
          onClick={handleSubmit}
        >
          Guardar
        </button>
      </div>
    </div>
  );
};

export default Form;
