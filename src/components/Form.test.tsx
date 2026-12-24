import { it, expect, describe } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "../App";

describe("Form", () => {
  it("should display error message if user validates an empty title", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByTitle(/Añadir tarea/));

    await user.click(screen.getByRole("button", { name: "Guardar" }));

    expect(
      screen.getByText("Falta el título de la tarea."),
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Título:")).toHaveStyle({
      borderColor: "#ff2b2b",
    });
  });

  it("should send correct data on submit", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByTitle(/Añadir tarea/));
    await user.type(screen.getByLabelText("Título:"), "Nueva tarea");
    await user.type(
      screen.getByLabelText("Descripción:"),
      "Descripción de la nueva tarea",
    );
    await user.selectOptions(screen.getByTestId("select-priority"), "Baja");
    await user.click(screen.getByRole("button", { name: "Guardar" }));

    expect(screen.queryByLabelText("Título")).not.toBeInTheDocument();
    expect(screen.getByText("Nueva tarea")).toBeInTheDocument();
    expect(
      screen.getByText("Descripción de la nueva tarea"),
    ).toBeInTheDocument();
    expect(screen.getByText("Baja")).toBeInTheDocument();
  });
});
