import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import type { Ref } from "react";

import type { TaskType } from "../types";

export type OutletContextType = {
  tasks: TaskType[];
  setTasks: React.Dispatch<React.SetStateAction<TaskType[]>>;
  visibleTasks: TaskType[];
  displayForm: boolean;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  activeTaskId: string;
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
  inputRef: Ref<HTMLInputElement>;
  error: string;
  setError: React.Dispatch<React.SetStateAction<string>>;
  show: string;
  setShow: React.Dispatch<React.SetStateAction<string>>;
  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;
  order: string;
  setOrder: React.Dispatch<React.SetStateAction<string>>;
  onToggleCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  handleFocusInput: () => void;
};

export type HeaderPropsType = {
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
};

export type LayoutType = {
  outletContext: OutletContextType;
  headerProps: HeaderPropsType;
};

// Este componente corresponde a la Ruta "madre" ("/") y contiene dentro de Outlet todas las Rutas "hijas", devolviéndoles su contexto y sus props:
const Layout = ({ outletContext, headerProps }: LayoutType) => {
  return (
    <>
      <Header {...headerProps} />
      <main className="flex w-full flex-col items-center p-4 md:w-3/4">
        <Outlet context={outletContext} />
      </main>
    </>
  );
};

export default Layout;
