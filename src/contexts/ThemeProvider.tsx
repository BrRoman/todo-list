import { useState, type ReactNode } from "react";
import {
  type THEME,
  ThemeContext,
  COOKIE_NAME,
  getCookie,
} from "./ThemeContext";

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Estado para almacenar el modo oscuor/claro:
  const [theme, setTheme] = useState<THEME>(() => {
    // If cookie "theme", devuélvela:
    const saved = getCookie(COOKIE_NAME);
    if (saved === "dark" || saved === "light") return saved;

    // Si no, return "light" si la preferencia del usuario no es "dark":
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
