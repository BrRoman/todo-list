import { GoTriangleDown } from "react-icons/go";
import logo from "../assets/logo.png";

interface HeaderType {
  displayForm: boolean;
  toggleForm: () => void;
}

const Header = ({ displayForm, toggleForm }: HeaderType) => {
  return (
    <nav className="w-full md:w-3/4 flex items-center p-4 bg-gray-200 rounded-md">
      <img src={logo} alt="logo" className="w-8 me-4" />

      <h1 className="font-PM text-2xl text-gray-800">Todo List</h1>

      {!displayForm && (
        <button
          className="flex items-center gap-2 ml-auto border border-gray-500 bg-white px-2 rounded-sm"
          onClick={toggleForm}
        >
          Añadir tarea <GoTriangleDown />
        </button>
      )}
    </nav>
  );
};
export default Header;
