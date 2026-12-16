import { useState } from "react";

import Header from "./components/Header";
import Form from "./components/Form";
import Error from "./components/Error";
import List from "./components/List";

import type { Task } from "./types";

import "./App.css";

function App() {
  // Estado para almacenar las tareas:
  const [tasks, setTasks] = useState<Task[]>([]);
  // Estado para almacenar el mensaje de error:
  const [error, setError] = useState("");

  return (
    <div className="app">
      <Header />

      <Form
        tasks={tasks}
        setTasks={setTasks}
        error={error}
        setError={setError}
      />

      {error && <Error error={error} setError={setError} />}

      {tasks.length > 0 ? (
        <List tasks={tasks} setTasks={setTasks} />
      ) : (
        <p style={{ color: "#015700" }}>No hay tareas</p>
      )}
    </div>
  );
}

export default App;
