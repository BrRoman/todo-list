import { it, expect } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "../App";

it("should display error message if user validates an empty title", async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByTitle(/Añadir tarea/));

  await user.click(screen.getByRole("button", { name: "Guardar" }));

  expect(screen.getByText("Falta el título de la tarea.")).toBeInTheDocument();

  expect(screen.getByLabelText("Título:")).toHaveStyle({
    borderColor: "#ff2b2b",
  });
});
