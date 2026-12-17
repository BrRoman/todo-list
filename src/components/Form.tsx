import { useState, startTransition } from "react";
import { v4 as uuidv4 } from "uuid";
import styled, { css } from "styled-components";

import type { TaskType } from "../types";

interface FormType {
  tasks: TaskType[];
  setTasks: (tasks: TaskType[]) => void;
  error: string;
  setError: (error: string) => void;
}

const InputStyle = css`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #b3b3b3;
  border-radius: 4px;
  font-family: inherit;
  font-size: 1rem;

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
  color: #4b4b4b;
`;

const Form = ({ tasks, setTasks, error, setError }: FormType) => {
  // Estado para gestionar el añadir nuevas tareas con su formato:
  const [newTask, setNewTask] = useState<TaskType>({
    id: "",
    title: "",
    description: "",
    priority: "high",
    completed: false,
    date: new Date(),
  });

  // Manejar el cambio del input:
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  // Manejar el añadir una nueva tarea:
  const handleSubmit = () => {
    // Verificar que los datos de la tarea no están vacios:
    if (!newTask.title.trim()) {
      startTransition(() => {
        setError("Falta el título de la tarea.");
      });
      return;
    }

    // Generar un id único:
    const newId = uuidv4();

    // Desestructurar los datos de "tasks" y de la "newTask" en un solo array:
    setTasks([...tasks, { ...newTask, id: newId }]);
    // Limpiar el estado:
    setNewTask({
      id: "",
      title: "",
      description: "",
      priority: "high",
      completed: false,
      date: new Date(),
    });
  };

  return (
    <div className="w-full md:w-3/4 flex flex-col items-center px-4">
      <div className="w-full flex flex-col mt-4 mb-2">
        <StyledLabel>Título:</StyledLabel>
        <StyledInput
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

      <div className="w-full flex flex-col mt-4 mb-2">
        <StyledLabel>Descripción:</StyledLabel>
        <StyledTextArea
          rows={4}
          name="description"
          value={newTask.description}
          onChange={handleChange}
          placeholder="Descripción de la tarea"
        />
      </div>

      <div className="w-full flex flex-col mt-4 mb-2">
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
        className="w-3/4 md:w-1/2 cursor-pointer rounded-md bg-blue-500 p-2 mt-4 text-white hover:bg-blue-600"
        onClick={handleSubmit}
      >
        Guardar
      </button>
    </div>
  );
};

export default Form;
