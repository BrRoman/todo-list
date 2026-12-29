import { type ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter, type InitialEntry } from "react-router-dom";

interface RouterRenderOptions extends Omit<RenderOptions, "wrapper"> {
  initialEntries?: InitialEntry[];
}

/**
 * Esta función es una ayuda para probar componentes que dependen de React Router.
 * Renderiza un componente dentro de un MemoryRouter.
 * Esto permite simular navegación sin usar la dirección real del navegador.
 * @param {React.Component} ui - El componente que se quiere renderizar en el test.
 * @param {string}initialEntries - La página inicial de la aplicación simulada dentro del MemoryRouter.
 * @param options - Opciones adicionales admitidas por render() de Testing Library.
 * @returns El resultado de render(): el Router con su componente.
 */
const renderWithRouter = (
  ui: ReactElement,
  { initialEntries = ["/"], ...options }: RouterRenderOptions = {},
) => {
  return {
    ...render(ui, {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
      ),
      ...options,
    }),
  };
};

export default renderWithRouter;
