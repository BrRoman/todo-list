import "@testing-library/jest-dom/vitest";
import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Routes, Route } from "react-router-dom";
import renderWithRouter from "./utils/testComponentWithRouter";

import App from "./App";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

describe("Routing", () => {
  const MockHome = () => <div data-testid="home">Home</div>;

  it("should render NotFound when unknown route (like /blog) is given", () => {
    renderWithRouter(
      <Routes>
        <Route path="/" element={<MockHome />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>,
      { initialEntries: ["/blog"] },
    );

    expect(screen.getByTestId("not-found")).toBeInTheDocument();
  });

  it("should render Home when '/' is given", () => {
    renderWithRouter(
      <Routes>
        <Route path="/" element={<MockHome />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>,
      { initialEntries: ["/"] },
    );

    expect(screen.getByTestId("home")).toBeInTheDocument();
  });

  it("should render About when 'about' is given", () => {
    renderWithRouter(
      <Routes>
        <Route path="/" element={<MockHome />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>,
      { initialEntries: ["/about"] },
    );

    expect(screen.getByTestId("about")).toBeInTheDocument();
  });
});

describe("App", () => {
  it("should display 3 selects, no form and no task", () => {
    render(<App />);

    expect(screen.getAllByRole("combobox")).toHaveLength(3);
    expect(screen.getByTestId("select-show")).toHaveValue("pending");
    expect(screen.getByTestId("select-sort")).toHaveValue("priority");
    expect(screen.getByTestId("select-order")).toHaveValue("descending");
    expect(
      screen.queryByPlaceholderText("Título de la tarea"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Descripción de la tarea"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Guardar" }),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/No se encontraron tareas.*/)).toBeInTheDocument();
  });

  it("should display form when user clicks on 'Añadir tarea'", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByTitle(/Añadir tarea/));
    expect(
      screen.queryByPlaceholderText("Título de la tarea"),
    ).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Descripción de la tarea"),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("combobox")).toHaveLength(4);
  });
});

describe("Lifecycle of a task", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("should toggle pending state of a task", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "todo_list",
      JSON.stringify([
        {
          id: 1,
          title: "Nueva tarea",
          description: "Descripción de la nueva tarea",
          priority: 3,
          completed: false,
          date: new Date(),
        },
      ]),
    );

    render(<App />);

    expect(screen.getByText("Nueva tarea")).toBeInTheDocument();
    expect(
      screen.getByText("Descripción de la nueva tarea"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Pendiente" }));
    expect(screen.queryByText("Nueva tarea")).not.toBeInTheDocument();
    expect(screen.getByText(/No se encontraron tareas.*/)).toBeInTheDocument();

    await user.selectOptions(
      screen.getByTestId("select-show"),
      screen.getByRole("option", { name: "las tareas completadas" }),
    );
    expect(screen.getByText("Nueva tarea")).toBeInTheDocument();
    expect(
      screen.queryByText(/No se encontraron tareas.*/),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Completada" }));
    expect(screen.queryByText("Nueva tarea")).not.toBeInTheDocument();
    expect(screen.getByText(/No se encontraron tareas.*/)).toBeInTheDocument();

    await user.selectOptions(
      screen.getByTestId("select-show"),
      screen.getByRole("option", { name: "las tareas pendientes" }),
    );
    expect(screen.getByText("Nueva tarea")).toBeInTheDocument();
    expect(
      screen.queryByText(/No se encontraron tareas.*/),
    ).not.toBeInTheDocument();
  });

  it("should update a task", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "todo_list",
      JSON.stringify([
        {
          id: 1,
          title: "Nueva tarea",
          description: "Descripción de la nueva tarea",
          priority: 3,
          completed: false,
          date: new Date(),
        },
      ]),
    );

    render(<App />);

    await user.click(screen.getByRole("button", { name: "Editar esta tarea" }));
    expect(screen.getByTestId("input-title")).toHaveValue("Nueva tarea");

    await user.type(screen.getByTestId("input-title"), "Tarea modificada", {
      initialSelectionStart: 0,
      initialSelectionEnd: "Nueva tarea".length,
    });
    await user.click(screen.getByRole("button", { name: "Guardar" }));
    expect(
      screen.queryByPlaceholderText("Título de la tarea"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Descripción de la tarea"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Guardar" }),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Tarea modificada")).toBeInTheDocument();
  });

  it("should delete a task", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "todo_list",
      JSON.stringify([
        {
          id: 1,
          title: "Nueva tarea",
          description: "Descripción de la nueva tarea",
          priority: 3,
          completed: false,
          date: new Date(),
        },
      ]),
    );

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Eliminar esta tarea" }),
    );
    expect(screen.queryByText("Nueva tarea")).not.toBeInTheDocument();
    expect(screen.getByText(/No se encontraron tareas.*/)).toBeInTheDocument();
  });
});
