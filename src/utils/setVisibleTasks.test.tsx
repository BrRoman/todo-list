import { it, expect, describe } from "vitest";

import { type TaskType } from "../types";

import setVisibleTasks from "./setVisibleTasks";

const mockTasks: TaskType[] = [
  {
    id: "1",
    title: "Comprar leche",
    description: "Pack de 6 botellas de leche entera",
    completed: false,
    priority: 2,
    date: new Date("2026-12-20"),
  },
  {
    id: "2",
    title: "Hacer ejercicio",
    description: "Centro deportivo La Cárcel",
    completed: true,
    priority: 1,
    date: new Date("2026-12-22"),
  },
  {
    id: "3",
    title: "Aprender Vitest",
    description: "Con Escuela Musk of course",
    completed: false,
    priority: 3,
    date: new Date("2026-12-21"),
  },
  {
    id: "4",
    title: "Hacer café",
    description: "",
    completed: true,
    priority: 2,
    date: new Date("2026-12-23"),
  },
];

describe("Utils/setVisibleTasks", () => {
  it("should return all tasks unmodified if no filter applied", () => {
    const result = setVisibleTasks(mockTasks, "", "", "");
    expect(result.map((t) => t.id)).toEqual(["1", "2", "3", "4"]);
  });

  it("should order all tasks by alphabetical order (A-Z)", () => {
    const result = setVisibleTasks(mockTasks, "all", "title", "ascending");
    expect(result.map((t) => t.id)).toEqual(["3", "1", "4", "2"]);
  });

  it("should order all tasks by alphabetical order inverted (Z-A)", () => {
    const result = setVisibleTasks(mockTasks, "all", "title", "descending");
    expect(result.map((t) => t.id)).toEqual(["2", "4", "1", "3"]);
  });

  it("should order all tasks by priority order (most urgent last)", () => {
    const result = setVisibleTasks(mockTasks, "all", "priority", "ascending");
    const sorted = result.map((t) => t.id);
    expect(sorted[0]).toBe("2");
    expect(sorted.slice(1, 3)).toEqual(expect.arrayContaining(["1", "4"])); // Puede ser [1, 4] o [4, 1].
    expect(sorted[3]).toBe("3");
  });

  it("should order completed tasks by priority order inverted (most urgent first)", () => {
    const result = setVisibleTasks(
      mockTasks,
      "completed",
      "priority",
      "descending",
    );
    expect(result.map((t) => t.id)).toEqual(["4", "2"]);
  });

  it("should order pending tasks by chronological order (oldest first)", () => {
    const result = setVisibleTasks(mockTasks, "pending", "date", "ascending");
    expect(result.map((t) => t.id)).toEqual(["1", "3"]);
  });

  it("should order completed tasks by chronological order inverted (newest first)", () => {
    const result = setVisibleTasks(
      mockTasks,
      "completed",
      "date",
      "descending",
    );
    expect(result.map((t) => t.id)).toEqual(["4", "2"]);
  });
});
