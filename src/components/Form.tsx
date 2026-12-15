import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import type { Task, Tasks } from "../types";

const Form = ({ tasks, setTasks }: Tasks) => {
  // Estado para gestionar el añadir nuevas tareas con su formato
  const [newTask, setNewTask] = useState<Task>({
    id: "",
    title: "",
    description: "",
    priority: "",
    completed: false,
  });

  // Manejar el cambio del input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  // Manejar el añadir una nueva tarea
  const handleAdd = () => {
    // Verificamos que los datos de la tarea no están vacios
    if (!newTask.title.trim()) {
      console.log("Error al añadir la tarea");
      return;
    }

    // Generar un id único
    const newId = uuidv4();

    // Desestructuramos los datos de "tasks" y de la "newTask" en un solo array
    setTasks([...tasks, { ...newTask, id: newId }]);
    // Limpiar el estado
    setNewTask({
      id: "",
      title: "",
      description: "",
      priority: "",
      completed: false,
    });
  };

  return (
    <>
      <input
        type="text"
        name="title"
        value={newTask.title}
        onChange={handleChange}
        placeholder="Título de la tarea"
      />

      <input
        type="text"
        name="description"
        value={newTask.description}
        onChange={handleChange}
        placeholder="Descripción de la tarea"
      />

      <select name="priority" value={newTask.priority} onChange={handleChange}>
        <option value="">Seleccione prioridad</option>
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>

      <button onClick={handleAdd}>Añadir tarea</button>
    </>
  );
};

export default Form;
