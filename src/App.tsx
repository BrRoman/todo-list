import { useState, useEffect, ViewTransition, startTransition } from "react";

import Header from "./components/Header";
import Form from "./components/Form";
import Error from "./components/Error";
import List from "./components/List";
import { GoTriangleUp } from "react-icons/go";

import type { TaskType } from "./types";

import "./App.css";

const LOCAL_STORAGE = "todo_list";

function App() {
  // Estado para almacenar las tareas:
  const [tasks, setTasks] = useState<TaskType[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Estado para almacenar el display del Form:
  const [displayForm, setDisplayForm] = useState<boolean>(false);

  // Estado para almacenar el ID de la tarea activa (seleccionada por el usuario en la lista):
  const [activeTaskId, setActiveTaskId] = useState<string>("");

  // Estado para almacenar el mensaje de error:
  const [error, setError] = useState<string>("");

  // Manejar el cambio de estado "completada":
  const onToggleCompleteTask = (id: string) => {
    const newTasks = tasks.map((task: TaskType) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    setTasks(newTasks);
  };

  // Manejar la eliminación de una tarea:
  const onDeleteTask = (id: string) => {
    const newTasks = tasks.filter((task: TaskType) => task.id !== id);
    setTasks(newTasks);
  };

  // Persistir los datos en el localStorage cada vez que 'tasks' cambia:
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE, JSON.stringify(tasks));
    } catch (error) {
      console.error(
        "No se pudieron guardar las tareas en el localStorage:",
        error,
      );
    }
  }, [tasks]);

  return (
    <div className="w-full md:w-1/2 p-4 flex flex-col items-center">
      <Header
        displayForm={displayForm}
        setDisplayForm={setDisplayForm}
        setActiveTaskId={setActiveTaskId}
      />

      {displayForm && (
        <ViewTransition enter="form-fade" exit="form-fade" update="form-resize">
          <div className="w-full flex flex-col items-center border border-gray-300 rounded my-4 pb-4">
            <button
              onClick={() =>
                startTransition(() => {
                  setDisplayForm((prev) => !prev);
                })
              }
              className="w-full flex justify-center bg-gray-100"
            >
              <GoTriangleUp />
            </button>

            <Form
              key={activeTaskId}
              tasks={tasks}
              setTasks={setTasks}
              activeTask={tasks.find((t) => t.id === activeTaskId) ?? null}
              setActiveTask={setActiveTaskId}
              error={error}
              setError={setError}
            />

            <ViewTransition exit="error-fade">
              {error && <Error error={error} setError={setError} />}
            </ViewTransition>
          </div>
        </ViewTransition>
      )}

      <ViewTransition update="list-slide">
        {tasks.length > 0 ? (
          <List
            tasks={tasks}
            setActiveTaskId={setActiveTaskId}
            setDisplayForm={setDisplayForm}
            onToggleCompleteTask={onToggleCompleteTask}
            onDeleteTask={onDeleteTask}
          />
        ) : (
          <p style={{ color: "#015700" }}>No hay tareas</p>
        )}
      </ViewTransition>
    </div>
  );
}

export default App;
