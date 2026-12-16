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

  return (
    <div className="app">
      <Header />

      <Form tasks={tasks} setTasks={setTasks} />

      <Error />

      <List tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
