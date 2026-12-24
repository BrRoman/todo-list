import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Task from "./Task";
import type { TaskType } from "../types";

const mockTask: TaskType = {
  id: "1",
  title: "Nueva tarea",
  description: "Esta es una nueva tarea",
  priority: 2,
  completed: false,
  date: new Date(),
};

describe("Task", () => {
  const mockSetActiveTaskId = vi.fn();
  const mockSetDisplayForm = vi.fn();
  const mockOnToggleComplete = vi.fn();
  const mockOnDelete = vi.fn();
  const mockScrollToForm = vi.fn();

  const renderTask = () => {
    render(
      <Task
        task={mockTask}
        setActiveTaskId={mockSetActiveTaskId}
        setDisplayForm={mockSetDisplayForm}
        onToggleComplete={mockOnToggleComplete}
        onDelete={mockOnDelete}
        scrollToForm={mockScrollToForm}
      />,
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should display task component", () => {
    renderTask();

    expect(screen.getByText("Nueva tarea")).toBeInTheDocument();
    expect(screen.getByText("Esta es una nueva tarea")).toBeInTheDocument();
    expect(screen.getByText("Media")).toBeInTheDocument();
  });

  it("should display form after a delay", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    renderTask();

    await user.click(screen.getByTitle("Editar esta tarea"));

    expect(mockSetActiveTaskId).toHaveBeenCalledWith(mockTask.id);
    expect(mockSetDisplayForm).toHaveBeenCalledOnce();
    expect(mockScrollToForm).not.toHaveBeenCalled();

    vi.advanceTimersByTime(100);
    expect(mockScrollToForm).toHaveBeenCalledTimes(1);
  });

  it("should toggle completed but not trigger form (prevent bubbling)", async () => {
    const user = userEvent.setup();

    renderTask();

    await user.click(screen.getByRole("button", { name: "Pendiente" }));

    expect(mockOnToggleComplete).toHaveBeenCalledWith(mockTask.id);
    expect(mockSetActiveTaskId).not.toHaveBeenCalled();
  });

  it("should delete task but not trigger form (prevent bubbling)", async () => {
    const user = userEvent.setup();

    renderTask();

    await user.click(
      screen.getByRole("button", { name: "Eliminar esta tarea" }),
    );

    expect(mockOnDelete).toHaveBeenCalledWith(mockTask.id);
    expect(mockSetActiveTaskId).not.toHaveBeenCalled();
  });
});
