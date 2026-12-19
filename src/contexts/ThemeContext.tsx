import { createContext, useContext } from "react";

export type THEME = "light" | "dark";

interface ThemeContextType {
  theme: THEME;
  setTheme: React.Dispatch<React.SetStateAction<THEME>>;
}

// Cookie "oscuro/claro)":
export const COOKIE_NAME = "theme";

// Función para recuperar la cookie "theme":
export function getCookie(name: string) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

// Context "theme":
export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
);

// Hook para consumir el context 'tema':
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
