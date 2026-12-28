import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Routes, Route } from "react-router-dom";
import renderWithRouter from "../utils/testComponentWithRouter";

import Header from "./Header";
import About from "../pages/About";
import { ThemeProvider } from "../contexts/ThemeProvider"; // Update path if needed
import { COOKIE_NAME, getCookie } from "../contexts/ThemeContext";

describe("Header", () => {
  const mockSetDisplayForm = vi.fn();
  const mockSetActiveTaskId = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    // Limpiamos los cookies;
    document.cookie = `${COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;

    // Limpiamos el documento de su clase "dark" si tiene.
    document.documentElement.classList.remove("dark");

    // Implementamos el window.matchMedia() de nuestro <ThemeProvider /> porque Vitest no lo hace,
    // y ponemos el tema to "light" (aquí: "matches: false"):
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it("should display logo, heading and buttons", () => {
    renderWithRouter(
      <ThemeProvider>
        <Header
          setDisplayForm={mockSetDisplayForm}
          setActiveTaskId={mockSetActiveTaskId}
        />
      </ThemeProvider>,
      { initialEntries: ["/"] },
    );

    expect(screen.getByAltText("logo")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Todo List",
    );
    expect(screen.getByTitle("Acerca de Todo List")).toBeInTheDocument();
    expect(screen.getByTitle("Modo oscuro")).toBeInTheDocument();
    expect(screen.getByTitle("Añadir tarea")).toBeInTheDocument();

    expect(getCookie(COOKIE_NAME)).toBe("light");
  });

  it("should navigate to 'about' if user clicks on button", async () => {
    const user = userEvent.setup();

    renderWithRouter(
      <ThemeProvider>
        <Header
          setDisplayForm={mockSetDisplayForm}
          setActiveTaskId={mockSetActiveTaskId}
        />
        <Routes>
          <Route path="/about" element={<About />} />
        </Routes>
      </ThemeProvider>,
      { initialEntries: ["/"] },
    );

    await user.click(screen.getByTitle("Acerca de Todo List"));
    expect(screen.getByTestId("about")).toBeInTheDocument();
  });

  it("should toggle theme to dark if user clicks on button", async () => {
    const user = userEvent.setup();

    renderWithRouter(
      <ThemeProvider>
        <Header
          setDisplayForm={mockSetDisplayForm}
          setActiveTaskId={mockSetActiveTaskId}
        />
      </ThemeProvider>,
      { initialEntries: ["/"] },
    );

    await user.click(screen.getByTitle("Modo oscuro"));
    expect(screen.getByTitle("Modo claro")).toBeInTheDocument();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(getCookie(COOKIE_NAME)).toBe("dark");
  });

  it("should toggle theme to dark if cookie is initialized to 'dark' and toggle to light when clicking 'Modo claro'", async () => {
    const user = userEvent.setup();

    document.cookie = `${COOKIE_NAME}=dark; path=/;`;

    renderWithRouter(
      <ThemeProvider>
        <Header
          setDisplayForm={mockSetDisplayForm}
          setActiveTaskId={mockSetActiveTaskId}
        />
      </ThemeProvider>,
      { initialEntries: ["/"] },
    );

    expect(screen.getByTitle("Modo claro")).toBeInTheDocument();
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    await user.click(screen.getByTitle("Modo claro"));
    expect(screen.getByTitle("Modo oscuro")).toBeInTheDocument();
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(getCookie(COOKIE_NAME)).toBe("light");
  });

  it("should call setDisplayForm(true) and reset activeTaskId when clicking 'Añadir tarea'", async () => {
    const user = userEvent.setup();

    renderWithRouter(
      <ThemeProvider>
        <Header
          setDisplayForm={mockSetDisplayForm}
          setActiveTaskId={mockSetActiveTaskId}
        />
      </ThemeProvider>,
      { initialEntries: ["/"] },
    );

    await user.click(screen.getByTitle("Añadir tarea"));
    expect(mockSetActiveTaskId).toHaveBeenCalledWith("");
    expect(mockSetDisplayForm).toHaveBeenCalledWith(true);
  });
});

/** 
3 Takeaways to Keep in Your Toolkit
• Prefer real providers over mocks when possible: Wrapping tests in your real ThemeProvider makes your tests much easier to maintain and catches real integration bugs.
• Remember jsdom is a simulated browser: Standard DOM features (document.cookie, classList, localStorage) work out of the box, while newer browser APIs (matchMedia, ResizeObserver, IntersectionObserver) usually need a quick vi.fn() stub.
• Test from the user's perspective: Querying by visible text, alt text, roles, and titles ensures your app works for real users—not just internal code details.
*/
