import { useState, type Ref, startTransition } from "react";
import { v4 as uuidv4 } from "uuid";
import styled, { css } from "styled-components";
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

const InputStyle = css`
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const StyledInput = styled.input<{ $error?: string }>`
  ${InputStyle}
  border-color: ${(props) => props.$error && "#ff2b2b"};
`;

const StyledTextArea = styled.textarea`
  ${InputStyle}
`;

const StyledSelect = styled.select`
  border: 1px solid #b3b3b3;
  border-radius: 4px;
  font-family: inherit;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #007bff;
  }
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
          id: activeTask.id,
          title: activeTask.title,
          description: activeTask.description,
          priority: activeTask.priority,
          completed: activeTask.completed,
          date: activeTask.date,
        }
      : {
          id: "",
          title: "",
          description: "",
          priority: "high",
          completed: false,
          date: new Date(),
        },
  );

  // Manejar el cambio del input:
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  const addTask = (newTask: TaskType) => {
    // Generar un id único:
    const newId = uuidv4();

    // Desestructurar los datos de "tasks" y de la "newTask" en un solo array:
    setTasks([...tasks, { ...newTask, id: newId }]);
  };

  const updateTask = (newTask: TaskType) => {
    const newTasks = tasks.map((task: TaskType) =>
      task.id === newTask.id ? newTask : task,
    );
    setTasks(newTasks);
    setActiveTask("");
  };

  // Manejar el añadir/modificar una nueva tarea:
  const handleSubmit = () => {
    // Verificar que los datos de la tarea no están vacios:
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
      priority: "high",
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
          <StyledLabel>Título:</StyledLabel>
          <StyledInput
            ref={inputRef}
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
          <StyledLabel>Descripción:</StyledLabel>
          <StyledTextArea
            rows={4}
            name="description"
            value={newTask.description}
            onChange={handleChange}
            placeholder="Descripción de la tarea"
          />
        </div>

        <div className="mt-4 mb-2 flex w-full flex-col">
          <StyledLabel>Prioridad:</StyledLabel>
          <StyledSelect
            name="priority"
            value={newTask.priority}
            onChange={handleChange}
          >
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </StyledSelect>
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
