import { useEffect, startTransition } from "react";
import { useTheme, COOKIE_NAME } from "../contexts/ThemeContext";

import logo from "../assets/logo.png";
import { CiCirclePlus } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";

interface HeaderType {
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
}

const Header = ({ setDisplayForm, setActiveTaskId }: HeaderType) => {
  const { theme, setTheme } = useTheme();

  // Manejar el cambio de estado "tema" (oscuro/claro):
  function setCookie(name: string, value: string, days = 365) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
  }

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    setCookie(COOKIE_NAME, theme);
  }, [theme]);

  const handleClickAdd = () => {
    setActiveTaskId("");
    startTransition(() => {
      setDisplayForm(true);
    });
  };

  const handleClickTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <nav className="flex w-full items-center rounded-md p-4">
      <img src={logo} alt="logo" className="me-4 w-8" />

      <h1 className="font-PM text-2xl text-amber-600">Todo List</h1>

      <div
        className="ml-auto cursor-pointer text-4xl"
        onClick={() => handleClickTheme()}
      >
        {theme === "dark" && <CiLight title="Modo claro" />}
        {theme === "light" && (
          <MdDarkMode className="text-gray-800" title="Modo oscuro" />
        )}
      </div>

      <button className="ms-2 cursor-pointer" onClick={() => handleClickAdd()}>
        <CiCirclePlus className="text-4xl" title="Añadir tarea" />
      </button>
    </nav>
  );
};

export default Header;
