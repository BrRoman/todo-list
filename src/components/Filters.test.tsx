import { it, describe, expect, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Filters from "./Filters";

describe("List", () => {
  const mockSetShow = vi.fn();
  const mockSetSort = vi.fn();
  const mockSetOrder = vi.fn();

  it("should call filtering functions when user clicks on filters", async () => {
    const user = userEvent.setup();

    render(
      <Filters
        show=""
        setShow={mockSetShow}
        sort=""
        setSort={mockSetSort}
        order=""
        setOrder={mockSetOrder}
      />,
    );

    // Select "mostrar" (todas / pendientes / completadas):
    await user.selectOptions(
      screen.getByTestId("select-show"),
      screen.getByRole("option", { name: "todas las tareas" }),
    );

    expect(mockSetShow).toHaveBeenCalledWith("all");

    await user.selectOptions(
      screen.getByTestId("select-show"),
      screen.getByRole("option", { name: "las tareas pendientes" }),
    );

    expect(mockSetShow).toHaveBeenCalledWith("pending");

    await user.selectOptions(
      screen.getByTestId("select-show"),
      screen.getByRole("option", { name: "las tareas completadas" }),
    );

    expect(mockSetShow).toHaveBeenCalledWith("completed");

    // Select "ordenar" (por título / prioridad / fecha):
    await user.selectOptions(
      screen.getByTestId("select-sort"),
      screen.getByRole("option", { name: "título" }),
    );

    expect(mockSetSort).toHaveBeenCalledWith("title");

    await user.selectOptions(
      screen.getByTestId("select-sort"),
      screen.getByRole("option", { name: "prioridad" }),
    );

    expect(mockSetSort).toHaveBeenCalledWith("priority");

    await user.selectOptions(
      screen.getByTestId("select-sort"),
      screen.getByRole("option", { name: "fecha" }),
    );

    expect(mockSetSort).toHaveBeenCalledWith("date");

    // Select "sentido" (ascendiente / descendiente):
    await user.selectOptions(
      screen.getByTestId("select-order"),
      screen.getByRole("option", { name: "ascendiente" }),
    );

    expect(mockSetOrder).toHaveBeenCalledWith("ascending");

    await user.selectOptions(
      screen.getByTestId("select-order"),
      screen.getByRole("option", { name: "descendiente" }),
    );

    expect(mockSetOrder).toHaveBeenCalledWith("descending");
  });
});
