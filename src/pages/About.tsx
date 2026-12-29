import styled from "styled-components";

import logoEscuelaMusk from "../assets/logo-escuela-musk.svg";
import { FaCheck } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";

// Estilizamos con styled-components los elementos repetidos:
const StyledHeader1 = styled.h1`
  margin: 20px 0;
  font-size: 1.8rem;
  font-weight: bold;
`;

const StyledHeader2 = styled.h2`
  margin: 10px 0;
  font-size: 1.5rem;
  font-weight: bold;
`;

const StyledHeader3 = styled.h3`
  margin: 8px 0;
  font-size: 1.5rem;
  font-weight: bold;
`;

const StyledParagraph = styled.p`
  text-align: justify;
  margin-bottom: 0.3rem;
`;

const About = () => {
  return (
    <div
      data-testid="about"
      className="flex min-h-96 w-full flex-col items-center rounded border border-gray-500 p-2 sm:p-8 dark:border-white"
    >
      <div className="flex w-full flex-col justify-center">
        <h1 className="font-PM my-3 flex-1 text-center text-4xl text-amber-600">
          Acerca de Todo List
        </h1>

        <div className="flex w-full flex-col items-center p-4 text-start text-gray-700 md:flex-row md:items-start dark:text-gray-300">
          <a href="https://escuelamusk.com/">
            <img
              className="mb-4 w-64 rounded-md bg-gray-800 p-4 md:mb-0 dark:bg-gray-950"
              src={logoEscuelaMusk}
              alt="logo Escuela"
            />
          </a>

          <StyledParagraph className="ms-4">
            Esta pequeña aplicación web fue desarrollada en el marco de mi
            formación web full-stack en
            <a href="https://escuelamusk.com/" className="ms-1">
              Escuela Musk
            </a>
            .<br />
            Constituye mi proyecto final para el módulo 3: «React». Aquí está el
            enunciado del ejercicio:
          </StyledParagraph>
        </div>

        <div className="mx-0 my-4 flex flex-col items-center rounded-md border border-gray-500 bg-gray-300/50 px-2 sm:mx-8 sm:px-16 sm:py-1 dark:bg-gray-700">
          <StyledHeader1 className="text-center text-2xl">
            Proyecto Final Aplicación “ToDo”
          </StyledHeader1>

          <StyledHeader2>Introducción</StyledHeader2>

          <StyledParagraph className="mb-8">
            Este proyecto consiste en la creación de una aplicación web
            interactiva para la gestión de tareas personales utilizando
            React.js. El objetivo es demostrar la comprensión de los conceptos y
            herramientas fundamentales de React, incluyendo componentes,
            estados, propiedades, manejo de eventos, y el uso de librerías
            externas.
          </StyledParagraph>

          <StyledHeader2>Objetivos del Proyecto</StyledHeader2>

          <StyledHeader3>Objetivo General:</StyledHeader3>

          <StyledParagraph>
            Desarrollar una aplicación de gestión de tareas que permita al
            usuario añadir, editar, eliminar y marcar tareas como completadas.
          </StyledParagraph>

          <StyledHeader3>Objetivos Específicos:</StyledHeader3>

          <ul className="mx-0 md:mx-8">
            <li className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>
                Crear una estructura de componentes reutilizables para la
                aplicación.
              </p>
            </li>

            <li className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>
                Implementar la gestión del estado de la aplicación utilizando
                React Hooks (useState y useEffect).
              </p>
            </li>

            <li className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>
                Utilizar el enrutamiento para manejar diferentes vistas (Lista
                de Tareas, tareas completadas…).
              </p>
            </li>

            <li className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>Incorporar validaciones y manejo de errores.</p>
            </li>

            <li className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>
                Utilizar CSS o una librería de estilos (como Styled-Components)
                para diseñar la interfaz de usuario.
              </p>
            </li>
          </ul>

          <StyledHeader3>
            <span>Descripción del Proyecto</span>
          </StyledHeader3>

          <StyledParagraph>
            La aplicación de gestión de tareas estará dividida en las siguientes
            secciones principales:
          </StyledParagraph>

          <div className="mx-0 md:mx-8">
            <StyledHeader3>Página Principal (Lista de Tareas):</StyledHeader3>

            <StyledParagraph className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>Un formulario para añadir nuevas tareas.</p>
            </StyledParagraph>

            <StyledParagraph className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>
                Una lista interactiva que muestre todas las tareas agregadas,
                con opciones para editarlas, eliminarlas o marcarlas como
                completadas.
              </p>
            </StyledParagraph>

            <StyledHeader3>Tareas Completadas:</StyledHeader3>

            <StyledParagraph className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              <p>
                Una lista que muestre todas las tareas que han sido marcadas
                como completadas. Podéis mostrarlas en una página independiente
                o usar un selector que filtre
              </p>
            </StyledParagraph>

            <StyledHeader3>Detalles de Tarea:</StyledHeader3>

            <StyledParagraph className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              Se podrán editar los elementos de la tarea. Título, descripción …
            </StyledParagraph>

            <StyledHeader3>Enrutamiento:</StyledHeader3>

            <StyledParagraph className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              Utilizar React Router para navegar entre la Lista de Tareas y las
              Tareas Completadas sin recargar la página.
            </StyledParagraph>

            <StyledHeader3>Persistencia de Datos (Opcional):</StyledHeader3>

            <StyledParagraph className="flex">
              <FaCheck className="me-2 shrink-0 text-xl text-green-800 dark:text-green-600" />
              Implementar una solución para persistir las tareas, de modo que no
              se pierdan al recargar la página (puede ser mediante Local Storage
              o una API simple).
            </StyledParagraph>

            <StyledParagraph>
              Podéis usar localStorage como vimos en el apartado de JavaScript
              pero usando react para guardar los datos de las tareas, o utilizar
              una API como puede ser:
            </StyledParagraph>

            <StyledParagraph>ToDoIst</StyledParagraph>

            <StyledParagraph>
              <a href="https://todoist.com/es">https://todoist.com/es</a>
            </StyledParagraph>
          </div>
        </div>

        <div>
          <StyledHeader1>To do:</StyledHeader1>
          <ul className="mx-8">
            <li className="mb-4 flex">
              <HiOutlineLightBulb className="me-2 shrink-0 text-4xl text-orange-400 dark:text-yellow-400" />
              <p>
                Dar al usuario la posibilidad de reagrupar tareas en carpetas.
              </p>
            </li>

            <li className="mb-4 flex">
              <HiOutlineLightBulb className="me-2 shrink-0 text-4xl text-orange-400 dark:text-yellow-400" />
              <p>
                Añadir una manija a cada tarea para que el usuario pueda
                reordenar manualmente la lista (=&gt; añadir una opción en el
                select "sort": "manualmente").
              </p>
            </li>

            <li className="mb-4 flex">
              <HiOutlineLightBulb className="me-2 shrink-0 text-4xl text-orange-400 dark:text-yellow-400" />
              <p>
                Coverage:
                <ul className="ms-4 list-disc">
                  <li>
                    App.tsx: "No se pudieron guardar las tareas en el
                    localStorage:"
                  </li>

                  <li>Error.tsx: "startTransition" (to display Error)</li>

                  <li>Form.tsx: "startTransition" (to display Form)</li>
                </ul>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
