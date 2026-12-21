import { useState, useEffect, useRef, useMemo, ViewTransition } from "react";
import { ThemeProvider } from "./contexts/ThemeProvider";

import Header from "./components/Header";
import Form from "./components/Form";
import Error from "./components/Error";
import Filters from "./components/Filters";
import List from "./components/List";

import type { TaskType } from "./types";

import "./App.css";

// Local storage for the tasks:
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
  const [sort, setSort] = useState<string>("fecha");

  // Estado para almacenar el sentido de la ordenación de las tareas ("ascendiente", "descendiente"):
  const [order, setOrder] = useState<string>("");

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
  const visibleTasks = useMemo<TaskType[]>(() => {
    return tasks
      .filter((task) => {
        if (show === "pending") return !task.completed;
        if (show === "completed") return task.completed;
        return true;
      })
      .sort((a, b) => {
        if (sort === "title") {
          if (order === "oldest") {
            return a.title.localeCompare(b.title);
          } else {
            return b.title.localeCompare(a.title);
          }
        }
        if (sort === "priority") {
          if (order === "oldest") {
            return b.priority - a.priority;
          } else {
            return a.priority - b.priority;
          }
        }
        if (sort === "date") {
          if (order === "oldest") {
            return new Date(a.date).getTime() - new Date(b.date).getTime();
          } else {
            return new Date(b.date).getTime() - new Date(a.date).getTime();
          }
        }
        return 0;
      });
  }, [tasks, show, sort, order]);

  return (
    <ThemeProvider>
      <div className="flex w-full flex-col items-center p-4 md:w-1/2">
        <Header
          setDisplayForm={setDisplayForm}
          setActiveTaskId={setActiveTaskId}
        />

        {displayForm && (
          <ViewTransition
            enter="form-fade"
            exit="form-fade"
            update="form-resize"
          >
            <div className="my-4 flex w-full flex-col items-center rounded-md pb-4">
              <Form
                key={activeTaskId}
                inputRef={inputRef}
                displayForm={displayForm}
                setDisplayForm={setDisplayForm}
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
          <Filters
            show={show}
            setShow={setShow}
            sort={sort}
            setSort={setSort}
            order={order}
            setOrder={setOrder}
          />
        </ViewTransition>

        <ViewTransition update="list-slide">
          {visibleTasks.length > 0 ? (
            <List
              tasks={visibleTasks}
              setActiveTaskId={setActiveTaskId}
              setDisplayForm={setDisplayForm}
              onToggleCompleteTask={onToggleCompleteTask}
              onDeleteTask={onDeleteTask}
              scrollToForm={handleFocusInput}
            />
          ) : (
            <p style={{ color: "#015700" }}>No hay tareas</p>
          )}
        </ViewTransition>
      </div>
    </ThemeProvider>
  );
}

export default App;
