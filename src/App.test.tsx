import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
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
    expect(screen.getByText("No hay tareas")).toBeInTheDocument();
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
