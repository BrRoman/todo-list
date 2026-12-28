import { NavLink } from "react-router-dom";

import { IoIosCloseCircleOutline } from "react-icons/io";

const About = () => {
  return (
    <div
      data-testid="about"
      className="flex min-h-96 w-full flex-col items-center rounded border border-gray-500 dark:border-white"
    >
      <div className="flex w-full justify-center">
        <div className="flex-1"></div>

        <h1 className="my-3 flex-1 text-center text-2xl">
          Acerca de Todo List
        </h1>

        <NavLink to="/" className="flex-1">
          <IoIosCloseCircleOutline className="ms-auto text-end text-2xl" />
        </NavLink>
      </div>

      <div className="w-full p-4 text-start">Content</div>
    </div>
  );
};

export default About;
