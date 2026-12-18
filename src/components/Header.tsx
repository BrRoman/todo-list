import { startTransition } from "react";

import logo from "../assets/logo.png";
import { CiCirclePlus } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
import { CiLight } from "react-icons/ci";

interface HeaderType {
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
}

const Header = ({ setDisplayForm, setActiveTaskId }: HeaderType) => {
  const handleClick = () => {
    setActiveTaskId("");
    startTransition(() => {
      setDisplayForm((prev) => !prev);
    });
  };

  return (
    <nav className="w-full flex items-center p-4 bg-gray-200 rounded-md">
      <img src={logo} alt="logo" className="w-8 me-4" />

      <h1 className="font-PM text-2xl text-gray-800">Todo List</h1>

      <CiLight className="ml-auto text-4xl" title="Modo claro" />
      <CiDark className="text-4xl" title="Modo oscuro" />

      <button onClick={() => handleClick()}>
        <CiCirclePlus className="text-4xl" title="Añadir tarea" />
      </button>
    </nav>
  );
};
export default Header;
