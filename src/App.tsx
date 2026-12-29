import { useState, useEffect, useRef, useMemo } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeProvider";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import setVisibleTasks from "./utils/setVisibleTasks";

import type { TaskType } from "./types";

import "./App.css";

/**
 * Este componente es el componente maestro de la aplicación.
 * Se carga de definir las variables y funciones de estado, las agrupa en un contexto y las inyecta en los sub-componentes.
 * Se carga también del routing, es decir llamar a las páginas correspondientes a la URL.
 * Finalmente abarca todo en un ThemeProvider que maneja el tema (oscuro/claro) en toda la aplicación.
 */

// Nombre del local storage for the tasks:
const LOCAL_STORAGE = "todo_list";

function App() {
  // Ref del primer input del Form.
  const inputRef = useRef<HTMLInputElement>(null);

  // Función para hacer un scroll hasta el Form desde una Task:
  const handleFocusInput = () => {
    inputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
      inline: "nearest",
    });
  };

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

  // Estado para almacenar el ID de la tarea activa
  // i.e. seleccionada por el usuario en la lista con un click:
  const [activeTaskId, setActiveTaskId] = useState<string>("");

  // Estado para almacenar el mensaje de error:
  const [error, setError] = useState<string>("");

  // Estado para almacenar el filtro de las tareas ("todas", "pendientes"…):
  const [show, setShow] = useState<string>("pending");

  // Estado para almacenar cómo ordenar las tareas ("título", "prioridad", "fecha"):
  const [sort, setSort] = useState<string>("priority");

  // Estado para almacenar el sentido de la ordenación de las tareas ("ascendiente", "descendiente"):
  const [order, setOrder] = useState<string>("descending");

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

  // Memoization of the visible tasks:
  const visibleTasks = useMemo(
    () => setVisibleTasks(tasks, show, sort, order),
    [tasks, show, sort, order],
  );

  // Context que será inyectado en las páginas de la aplicación por el Router:
  const outletContext = {
    tasks,
    setTasks,
    visibleTasks,
    displayForm,
    setDisplayForm,
    activeTaskId,
    setActiveTaskId,
    inputRef,
    error,
    setError,
    show,
    setShow,
    sort,
    setSort,
    order,
    setOrder,
    onToggleCompleteTask,
    onDeleteTask,
    handleFocusInput,
  };

  // Props que serán usadas por el Header (Nav):
  const headerProps = {
    setDisplayForm,
    setActiveTaskId,
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Layout outletContext={outletContext} headerProps={headerProps} />
            }
          >
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
