import { type ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter, type InitialEntry } from "react-router-dom";

interface RouterRenderOptions extends Omit<RenderOptions, "wrapper"> {
  initialEntries?: InitialEntry[];
}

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
